# Inspect and audit CCEC Atlas

Only original project code and documentation are licensed under [Apache-2.0](LICENSE).

This guide reproduces the static dashboard and its summary statistics using Python 3 and PowerShell. The public bundle contains measurements and excerpts. A new device run requires the original fixtures, validation logic, complete kernels, toolchain and profiler.

## 1. Serve the dashboard

From the repository root, run

```powershell
python -m http.server 8000 --bind 127.0.0.1 --directory docs
```

Open [the local dashboard](http://127.0.0.1:8000/) in a browser. Use HTTP so the browser can load the JSON. Switch to EN or 中文, choose 910B, expand a passing API and compare the five samples for A and C. Select the error filter and inspect `mad_tf322f32`. Both 950DT and 950PR should show Coming Soon. Stop the server with Ctrl+C.

## 2. Identify the input

The 2026-12-27 09:24:28 UTC export of `data.json` contains **2,262,478 bytes**. Its SHA-256 is `ca8a258d60c09a640710bac0d9ef4109d60eca1ff08f0df0bc09c90d4b7acaf1`. A changed digest identifies a different byte stream. Recompute its statistics before comparing versions.

This snapshot combines runs across driver environments. Verified driver receipts establish 26.1.0 for 38 rows. The other 1,665 legacy rows lack a per-row driver field. The project cites 25.5.1 only as historical context. It is unverified per row and was never used to fill missing values. This limits comparisons across runs. Use a single verified configuration for future rebuilds.

| Field | How to read it |
| --- | --- |
| `schema`, `mode`, `generated_at` | Expect `ccec-atlas-site-v2`, `snapshot` and a UTC generation time |
| `catalog[]` | One entry per API with domain, category, source, probe status and per-device `soc_status`. Optional `alias_of` and `replace_with` point to catalog names. The latter lives inside the device status |
| `runs[]` | Target, CANN, protocol, warmups, measured iterations, sweep size, verification flags and results |
| `runs[].results[]` | API, operation, shape, case, model tags, seed, workload counters and optional tolerance fields. Match excerpts via `code.A` and `code.C` on this row |
| `implementations.A`, `implementations.C` | Check outcome and, when valid, `task_us`, `mean_us`, `median_us`, `stdev_us`, `cv` and extrema. A missing branch has no usable time |
| `error_kind`, `parse_error` | Read the branch's error category first. The legacy text field can describe check mismatches and timeouts as well as timing errors |
| `speedup` | A mean divided by C mean. A null value excludes the row from ratios. Keep it in the error count |

## 3. Recompute the snapshot

Run this read-only check from the same repository root. It uses the Python standard library and reads the data once.

```powershell
@'
from collections import Counter, defaultdict
from hashlib import sha256
from json import loads
from math import isclose, isfinite
from pathlib import Path
from statistics import mean, median, stdev

raw = Path("docs/data.json").read_bytes()
assert len(raw) == 2262478 and sha256(raw).hexdigest() == "ca8a258d60c09a640710bac0d9ef4109d60eca1ff08f0df0bc09c90d4b7acaf1"
print(len(raw), sha256(raw).hexdigest())
d = loads(raw)
assert (d["schema"], d["mode"]) == ("ccec-atlas-site-v2", "snapshot")
run, = d["runs"]
assert (run["soc"], run["cann"], run["target"]) == ("Ascend 910B2", "9.2.5", "dav-2201")
assert (run["warmups"], run["measured"], run["eviction_mib"]) == (3, 5, 256)
assert run["l2_effect"] == run["peaks"] == "unverified"
catalog = {v["api"]: v for v in d["catalog"]}
assert len(catalog) == len(d["catalog"]) == 1141
rows = run["results"]
keys = {(x["api"], tuple(x["shape"])) for x in rows}
assert len(keys) == len(rows) == 1703
checks = defaultdict(list)
ratios = defaultdict(list)
paired = 0
for x in rows:
    api = x["api"]
    assert api in catalog and x["protocol"] == run["protocol"] == "msprof_l2_clear_v2"
    paired += all(x.get("code", {}).get(k, "").strip() for k in "AC")
    times = []
    for side in "AC":
        y = x["implementations"].get(side, {})
        if y.get("correct") is not True or y.get("parse_error") or y.get("error_kind") or y.get("error"):
            continue
        assert type(y["mean_us"]) in (float, int) and isfinite(y["mean_us"]) and y["mean_us"] > 0
        t = y["task_us"]
        assert len(t) == 5 and all(type(z) in (int, float) and isfinite(z) and z > 0 for z in t)
        m = mean(t)
        values = dict(mean_us=m, median_us=median(t), stdev_us=stdev(t),
                      cv=stdev(t)/m, min_us=min(t), max_us=max(t))
        assert all(isclose(y[k], v, rel_tol=1e-12, abs_tol=1e-12) for k, v in values.items())
        times.append(m)
    valid = len(times) == 2 and not x.get("error")
    checks[api].append(valid)
    if valid:
        ratio = times[0] / times[1]
        assert isclose(x["speedup"], ratio, rel_tol=1e-12)
        ratios[api].append(ratio)
    else:
        assert x["speedup"] is None
states = Counter()
for api, entry in catalog.items():
    info = entry["soc_status"][run["soc"]]
    states[info["state"]] += 1
    for target in (entry.get("alias_of"), info.get("replace_with")):
        assert not target or target in catalog
    if api in checks:
        n, good = len(checks[api]), sum(checks[api])
        assert (info["total"], info["ok"], info["error"]) == (n, good, n-good)
        assert info["state"] == ("bench_ok" if good == n else "bench_partial" if good else "bench_error")
    else:
        assert not info["state"].startswith("bench_")
medians = [median(v) for v in ratios.values()]
assert states == dict(bench_ok=228, bench_error=1, available=8, unsupported=311, removed=1, internal=592)
assert (len(checks), len(medians), sum(map(len, ratios.values())), paired) == (229, 228, 1693, 1703)
assert {k: v for k, v in checks.items() if not all(v)} == {"mad_tf322f32": [False] * 10}
assert (sum(v < 0.95 for v in medians), sum(0.95 <= v <= 1.05 for v in medians), sum(v > 1.05 for v in medians)) == (4, 213, 11)
print(states)
print(len(checks), len(medians), sum(map(len, ratios.values())), paired)
print(sum(v < 0.95 for v in medians), sum(0.95 <= v <= 1.05 for v in medians),
      sum(v > 1.05 for v in medians), median(medians))
'@ | python -B -
```

Expect 229 APIs with results, 228 with valid ratios, 1,693 passing rows and 10 failures. All 1,703 rows contain both excerpts (`with_AC = 1703`). The three median bands contain 4, 213 and 11 APIs respectively. Compare the six status counts to [the catalog table](METHODOLOGY.md#catalog-and-failures). Keep `bench_error = 1` visible. The median of API medians rounds to 1.000×. Small differences near 1.0× are inconclusive.

## 4. Rebuild a static copy

1. Start with an empty destination. Copy `index.html`, `style.css`, `app.js`, `LICENSE` and the matching `data.json` into its `docs/` directory. No bundler or backend is needed. Preserve the original bytes for an identical copy.
2. For a fresh export, isolate one hardware and software configuration. From approved measurements, group by (API, shape), rank passing above pending above failed, then use the newest run date within a status. Verify tied records against the source evidence and preserve their ordering. Retain failed-only groups and preserve the full source evidence separately.
3. Build per-device counts from the selected rows. Retain the unmeasured catalog. Include only approved public fields, generic workload tags, sanitized excerpts and evidence-backed error categories. Omit raw logs. Keep missing data explicit. See [Methodology](METHODOLOGY.md) for scoring and limitations.
4. Record the generation time, byte size and SHA-256. Recompute all summaries, update the expected values for that snapshot and repeat the local inspection. A static copy cannot recover omitted source records or prove how the original selection was made.

## 5. Check the publication boundary

1. Inventory every candidate file, including hidden files. In PowerShell, use `Get-ChildItem -Force -Recurse docs` to inspect the dashboard bundle. Expect just the five files listed above. Check the four root documents separately.
2. Scan file names, UTF-8 text, decoded JSON keys and values, HTML comments, inactive translations, examples and code excerpts. Apply the release denylist locally. Cover network addresses, absolute machine paths, account names, credentials, private identifiers, run names and unapproved device and model names. Allow only the documented loopback preview address where needed.
3. Run a credential scanner with redaction enabled. Review unusual long strings and header references manually. Validate all trace digests as 64 hexadecimal digits. Check relative links and confirm the browser requests only local assets.
4. Repeat for the entire candidate diff and every outgoing commit. Keep findings outside the publication bundle. A clean pattern scan alone cannot guarantee confidentiality.
