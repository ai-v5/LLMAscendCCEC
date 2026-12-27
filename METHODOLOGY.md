# Benchmark methodology

Only original project code and documentation are licensed under [Apache-2.0](LICENSE).

[Overview](README.md) · [Inspect the snapshot](REPRODUCE.md)

## What a pair measures

The 27 December 2026 snapshot covers Ascend 910B2 (UI label 910B), CANN 9.2.5 and target `dav-2201`. The benchmark build uses **bisheng clang 15.0.5** with `--npu-arch=dav-2201 -O2 -std=c++17`. The 950DT and 950PR tabs are Coming Soon. There are no cross-device rankings.

The 2026-12-27 09:24:28 UTC export of `data.json` contains **2,262,478 bytes**. Its SHA-256 is `ca8a258d60c09a640710bac0d9ef4109d60eca1ff08f0df0bc09c90d4b7acaf1`.

Branch A uses Ascend C or a scalar shift and mask reference for `insert_imm` and `insert_reg`. Branch C uses CCEC intrinsics, sometimes in combination. Both branches use the same shape, input fixture, intended output and timing protocol. Shared transfers, synchronization and writeback count toward task time. A comparison may include multiple instructions, such as compare followed by select. A row measures the complete kernel. It cannot isolate instruction latency, cache hit rate or model throughput.

Use `case`, `operation`, `kernel` and `shape` together. One API can occur in different workloads. For example, `vadd` includes addition and an attention normalization workload. The public snapshot keeps one record per (API, shape). When combining runs for the same device, the dashboard prefers passing over pending over failed records. Within a status it takes the newest run date, keeping the last encountered row for equal dates. The aggregates describe the retained mix and frequency of shapes.

This snapshot combines runs across driver environments. Verified driver receipts establish 26.1.0 for 38 rows. The other 1,665 legacy rows lack a per-row driver field. The project cites 25.5.1 only as historical context. It is unverified per row and was never used to fill missing values. This limits comparisons across runs. Use a single verified configuration for future rebuilds.

## Reading code excerpts

All 1,703 rows contain both excerpts (`with_AC = 1703`, 100%). Of these, 1,693 have paired timings. Presence alone cannot verify that a specific instruction ran. For example, the `vxor` excerpt combines AND, OR and NOT. The four `load_nd2nz` rows are cataloged under `copy_gm_to_cbuf_multi_nd2nz_b16`, while their C excerpts show `copy_gm_to_ubuf_align_b16`. Treat these as workload comparisons only. The excerpts do not establish direct timings for the named intrinsics.

## Inputs and dimensions

All 1,703 rows record seed 925. The LLM-like vector input recipe uses a standard normal base with 1% outliers and operation-specific domains. Exponential inputs use [−20, 0]. Log, reciprocal, reciprocal square root and square root inputs use [0.01, 100]. Other fixtures include quantized, exactly representable matrix values, scalar casts, masks and synthetic dependencies. The `case` field describes the shape suite. It does not establish the distribution of every operand. The snapshot omits raw operands and the full generators. Seed and dimensions alone cannot reconstruct the inputs.

| Case | Rows | Dimensions and work |
| --- | ---: | --- |
| `vector_3x3_llm` | 1,467 | Rows [1, 8, 64] × widths [4096, 5120, 7168], including transpose cases |
| `vector_3x3` | 62 | Same grid of possible shapes, with coverage varying by API |
| `cube_mkn_fixpipe` | 57 | M × K × 16, M in {1, 16, 64, 128, 256} and K in {64, 256} for multiply cases. Additional 16 × 16 × 16 and 16 × 64 × 16 fixtures exercise setup and loading |
| `gm_ub_roundtrip_bytes` | 31 | MTE round trip between global memory and unified buffer. Shape gives block count × bytes per block |
| `scalar_cast` | 10 | 1 × 128 and 32 × 1024 |
| `scalar_reference` | 4 | 1 × 128 and 32 × 1024 for immediate and register insertion |
| `exchange` | 2 | 2 × 128 and 8 × 1024 for cross-core exchange |
| `rgb_projection` | 2 | 1 × 2 × 16 × 3 and 16 × 2 × 16 × 3 |
| `system_tile` | 30 | 1 × 128, 32 × 1024, 1 × 32 or 8 × 128, depending on the test |
| `primary` | 38 | Mixed workloads including row reductions, stride, dependencies, softmax and attention. Read the two- or four-dimensional shape directly |

Cube tests compute a single output slice of width 16 with up to 16 rows per tile. Fill and load cases include downstream work. **`mad_sp` uses a fixed 2:4 sparsity pattern and row-constant activations.** The ten shapes do not establish performance on arbitrary sparse layouts.

MTE aligned sizes are 1 × 4096, 64 × 16384 and 4096 × 32768. The largest one-way payload is 128 MiB. Unaligned cases use 8 blocks of 4095, 4094 or 4092 bytes and 4096 blocks of 32767, 32766 or 32764 bytes for 8-, 16- or 32-bit elements respectively. The opposite transfer direction stays fixed. Check the individual row for direction and coverage.

`LLM hidden=5120` and `LLM hidden=5120, inter=2304` are generic workload tags. The nine `vcadd` rows cover widths 4096, 5120 and 7168. Only the three width-5120 rows carry `LLM hidden=5120`. The six width-4096 and width-7168 rows carry no tag. The `inter=2304` label supplies background context and cannot be inferred from the shape. Always use `shape` for dimensions. Synthetic synchronization and mask cases have separate labels.

## Validation and tolerances

Check outputs against the case reference before accepting a timing. For the exact scalar, transfer, transpose and Cube validation suite, checks include a separate correctness run, profiled output, unchanged inputs and 128-byte guards on either side. A failed check or missing result yields no paired ratio. The public fields establish which checks passed. They cannot diagnose a particular compiler, instruction or hardware defect.

| Recorded tier | Absolute and relative tolerances (each) | Rows |
| --- | ---: | ---: |
| `exact` | 0 | 1,432 |
| `fp32_trans` | 0.00001 | 63 |
| `fp32_trans` | 0.0001 | 27 |
| `round_mode` | 0.001 | 63 |
| `approx_est` | 0.005 | 18 |
| Unspecified | absent | 100 |

Read `tol_abs` and `tol_rel` per row. Exact checks allow no difference in the checked representation. Approximate checks allow numerical differences, including estimation or rounding effects. Their success does not imply bit equality. The 62 `vector_3x3` and 38 `primary` rows omit these fields. Do not infer a tier or a universal comparison formula from the pass flag.

**Historical validation limit for `vmrgsort4`.** For the six multi-row shapes (8 or 64 rows × widths 4096, 5120 or 7168), the validator checked scores at every position and the multiset of complete 8-byte records across the entire output. Equal-score records could cross rows undetected. Raw device outputs for A and C checks and profiles were not archived locally, so we could not recheck row membership offline. We retain the original results and scores as recorded. Future checks compare the records separately within each row (`width × 2` bytes) and keep exact score checks at every position. Only within-row ties may change order.

For `insert_imm`, the reference replaces bits 8 through 15 with 123. The direct call uses `ext=true` to write all eight bits, including the leading zero. Both shapes passed the original exact comparison.

For `ffts_cross_core_sync`, both `SyncAll<true>` and the direct synchronization sequence produced `MIX_AIV` targets. FFTS has 2 shapes × 2 branches = 4 historical profiles. Together with the 2 new `insert_imm` shapes, these provide 4 A/C timing pairs in total. The four historical FFTS profiles were reprocessed after validating both outputs, task identities, order and block counts. Only this comparison accepts that target type. All eight sweeps per profile remain 32-block `AI_VECTOR_CORE` tasks. The two recorded shapes used 2 and 8 target blocks respectively.

## Timing and scoring

1. Apply `msprof_l2_clear_v2` for **8 iterations in the selected profile per branch**, with a 256 MiB sweep before each iteration. Discard the first 3 warmups. Average the remaining 5 device task durations in microseconds. The sweep's `l2_effect` is `unverified`. Cold-cache operation is unproven.
   The historical v11 family runner allowed a second profiling attempt after an empty `msprof` summary. No `attempt` field was recorded, so the data establish neither a retry nor a single attempt. Future single-run execution records an empty summary as a failure and stops that shape without resubmitting it.
2. Report the five samples, arithmetic mean, median, extrema, sample standard deviation (divisor 4) and coefficient of variation (standard deviation divided by mean). Hardware `peaks` are `unverified`. MFU and MBU remain null.
3. For a valid pair, compute `speedup = mean_us(A) / mean_us(C)`. Above 1 means a lower measured time for C. The API summary takes the median of valid shape ratios. The dashboard then takes the median across APIs with ratios. It uses <0.95×, 0.95×–1.05× inclusive and >1.05× as display bands. These are descriptive thresholds. Five samples and small differences near 1.0× cannot establish a definitive speedup.
4. For **CANNJudge-style 100-point scoring**, let N include every retained shape for the API, including failures. Give each shape weight `100 / N`. Each valid branch earns `weight × fastest_valid_mean / branch_mean`. A valid branch requires boolean true for `correct`, no error and a finite, positive numeric mean. A failed or absent branch earns zero. A sole valid branch earns the full `100/N`. If neither is valid, both earn zero. Sum independently for A and C, capped at 100 each. Scores are computed in the UI. They are local to the tested shape set.

## Catalog and failures

The catalog contains 1,141 entries across vector (368), Cube (71), MTE (127) and system (575). For the selected hardware, use `soc_status` for the outcome. Header references and compile probes provide context.

| State | Count | Meaning |
| --- | ---: | --- |
| `bench_ok` | 228 | All retained shapes passed with paired timings |
| `bench_error` | 1 | No valid pair and at least one failed shape |
| `available` | 8 | Compiled for the target, no benchmark result. Runtime suitability is unconfirmed |
| `unsupported` | 311 | Tested target feature, overload or architecture guard excludes this case |
| `removed` | 1 | `vreduce` points to `vreducev2` via `replace_with` |
| `internal` | 592 | Low-level entries excluded from the public view, visible in All Signatures |

The public view has 549 entries. The UI groups removed with unsupported (312). The 135 `alias_of` links are relationships within the catalog, so they add no entries. No API has a mixture of passing and failing shapes here. Debug, trace, fake and control-only primitives without comparable work have no meaningful performance ranking.

**Only `mad_tf322f32` has failed shapes.** All ten C checks failed exact comparison at byte 0. No paired timing was collected. Each retained row has a null speedup and omits A timing data. The published rows cannot establish the cause of the mismatch.
