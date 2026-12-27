(() => {
  const SOC_TABS = [
    { id: "Ascend 910B2", label: "Ascend 910B", short: "910B", comingSoon: false },
    { id: "Ascend 950DT", label: "Ascend 950DT", short: "950DT", comingSoon: true },
    { id: "Ascend 950PR", label: "Ascend 950PR", short: "950PR", comingSoon: true },
  ];

  const DOMAIN_ORDER = ["all", "vector", "cube", "mte", "system"];
  const DOMAIN_CATS = {
    vector: ["fused", "cmpsel", "cast", "deq", "binscl", "unary", "reduce", "bitshift", "data", "other"],
    cube: ["matmul", "mad", "create", "fix", "img2col", "conv", "other"],
    mte: ["scatter", "gather", "copy", "load", "mvf", "nddma", "other"],
    system: ["scalar", "reg", "flag_mask", "alloc", "alias", "other"],
  };
  const STATUS_ORDER = ["all", "bench_ok", "bench_partial", "bench_error", "available", "unsupported", "unmeasured", "internal"];
  const PAGE_SIZES = [25, 50, 100, 200];

  const I18N = {
    zh: {
      title: "CCEC Atlas — Ascend C vs CCEC",
      subtitle: "Ascend C vs CCEC · 全量签名目录与分硬件实测对比",
      modeLive: "实时采集",
      modeSnap: "静态快照",
      modeLoading: "载入中",
      refresh: "刷新数据",
      autoRefresh: "自动刷新",
      disclaimerStrong: "声明：",
      disclaimerBody: "本项目由 AI Agent 辅助生成与验证，独立维护，与硬件及软件厂商无隶属或背书关系。不同硬件独立分 Tab 展示，不做跨卡混排或全局推荐；数据仅反映指定设备、软件、输入分布与计时协议。Apache-2.0 许可仅适用于本项目的原创代码与文档。",
      soonBadge: "敬请期待",
      soonDesc: (soc) => `${soc} 实测数据正在筹备中，敬请期待。上线后将复用同一份接口目录，并沿用同源同工况协议、LLM 数据分布与分级精度容差。`,
      soonCard1K: "计划架构",
      soonCard2K: "对比维度",
      soonCard2V: "Ascend C vs CCEC · 100 分制评分",
      soonCard3K: "测试矩阵",
      soonCard3V: "Multi-shape · 逐轮扫描 L2 · 5 次采样",
      labelEnv: "目标硬件与环境",
      labelProgress: "接口目录覆盖进度",
      labelH2h: "A/C 分档（各接口中位比值）",
      labelProtocol: "计时协议与核验",
      searchPlaceholder: "搜索接口、头文件、替代名或模型",
      scopes: {
        measured: "已实测",
        public: "公开接口",
        all: "全部签名",
      },
      sorts: {
        default: "默认（实测优先 + A/C 降序）",
        ratio_desc: "A/C 比值降序",
        ratio_asc: "A/C 比值升序",
        score_desc: "C 得分降序",
        api_asc: "接口名 A–Z",
        status: "状态分组",
      },
      statuses: {
        all: "全部",
        bench_ok: "通过",
        bench_partial: "部分通过",
        bench_error: "异常",
        available: "仅编译通过",
        unsupported: "不支持/移除",
        unmeasured: "待确认",
        internal: "内部/系统",
      },
      domains: {
        all: "全部域",
        vector: "Vector",
        cube: "Cube",
        mte: "MTE/DMA",
        system: "控制与系统",
      },
      cats: {
        all: "全部子类",
        fused: "融合算子",
        cmpsel: "比较与选择",
        cast: "类型转换",
        deq: "反量化",
        binscl: "二元与标量",
        unary: "一元数学",
        reduce: "归约/排序",
        bitshift: "位与移位",
        data: "数据流与布局",
        matmul: "matmul",
        mad: "mad",
        create: "create",
        fix: "fix",
        img2col: "img2col",
        conv: "conv",
        scatter: "scatter",
        gather: "gather",
        copy: "copy",
        load: "load",
        mvf: "mvf",
        nddma: "nddma",
        scalar: "标量运算",
        reg: "set/get 寄存器",
        flag_mask: "flag/mask/同步",
        alloc: "片上分配器",
        alias: "内部别名",
        other: "其他",
      },
      sources: {
        dav_c220: "dav_c220 实现有示例",
        vector_candidate: "未引用 Vector 候选",
        dav2201_header_available: "dav-2201 头文件可用",
        other_arch_only: "仅其他架构宏定义",
        internal_or_system: "内部/系统签名",
        measured_extra: "实测扩展标签",
        unknown: "未知",
      },
      probeLabels: {
        dav_c220_ref: "dav_c220 有调用示例",
        dav2201_builtin_requires_args: "已确认为编译器 builtin（独立 -c）",
        declared_or_builtin_unargchecked: "批量声明/内置可见（未逐个参数级探测）",
        skipped: "内部或非目标架构，跳过编译探测",
        typed_supported: "带参编译通过（dav-2201，待建用例）",
        typed_unsupported: "带参编译确认 910B2 不支持（dav-2201）",
        typed_unresolved: "带参签名待确认（未报目标特性错误）",
      },
      resultCount: (shown, total, pts) => `显示 ${shown} / ${total} 个接口（${pts} 个实测 Shape 点）`,
      thOp: "CCEC 接口 / 分类",
      thDomain: "执行域",
      thA: "Ascend C",
      thRatio: "A/C 比值",
      thMeanPair: "A / C 均值中位数 μs",
      thScore: "评分 (A / C)",
      thStatus: "状态",
      ok: "通过",
      partial: "部分通过",
      err: "异常",
      pending: "待测",
      unsupported: "不支持",
      removed: "已移除",
      available: "仅编译通过",
      unmeasured: "待确认",
      internal: "内部",
      okRatio: (ok, total) => `${ok}/${total} 通过`,
      partRatio: (ok, total) => `${ok}/${total} 部分`,
      errRatio: (ok, total, errors) => `${ok}/${total} 通过，${errors} 异常`,
      shapesLabel: (n) => `${n} Shape`,
      aliasPrefix: (target) => `↳ ${target}`,
      noteUnsupported: (reason) => `910B2 不可用：${reason || "目标特性或架构宏不支持"}`,
      noteRemoved: (rep) => (rep ? `CANN 9.2.5 已移除，建议改用 ${rep}` : "CANN 9.2.5 已移除"),
      noteAvailable: "仅通过 dav-2201 编译（尚未上板实测）",
      noteUnmeasured: (src, dom) => `${src} · 待进一步确认签名（${dom}）`,
      noteInternal: (alias) => (alias ? `内部别名 · 对应公开接口 ${alias}` : "内部寄存器 / 分配器 / 系统原语"),
      shapeMatrixTitle: (n, w) => `全部工况（${n} 个 Shape · 单点满分 ${w} · 选择形状切换下方样本图）`,
      thShape: "Shape",
      thBlocks: "核数",
      thScoreShort: "得分 A/C",
      thCv: "CV",
      chartTitle: "原始计时样本（Task Time）",
      chartEmpty: "暂无计时样本",
      chartUnit: "μs（越低越快，观察首样本波动）",
      sampleTip: (i, v) => `样本 #${i}: ${v} μs`,
      statsTitle: "统计摘要",
      thMetric: "指标",
      mMean: "均值 (μs)",
      mMedian: "中位数 (μs)",
      mStdev: "标准差 (μs)",
      mCv: "变异系数 CV",
      mMinMax: "最小 / 最大",
      mRaw: "原始样本 (μs)",
      mMfu: "MFU / MBU",
      metaTitle: "工况与校验元数据",
      metaShape: "Shape",
      metaSeed: "种子",
      metaBlocks: "启动核数",
      metaFlops: "逻辑 FLOPs",
      metaLogBytes: "算法最小字节",
      metaSrcBytes: "源码搬运字节",
      metaProto: "协议 / 清 L2",
      metaTol: "容差层级",
      metaModels: "适用模型",
      metaShaA: "A 轨迹 SHA-256",
      metaShaC: "C 轨迹 SHA-256",
      metaErr: "异常原因",
      failures: {
        mismatch: "输出不一致", exact: "精确校验不一致", timeout: "超时", check: "校验超时",
        parse_error: "计时解析失败", missing_result: "缺少结果", benchmark_error: "基准测试失败",
        incorrect: "正确性校验失败", byte: "字节偏移"
      },
      ubLoad: "实际使用 copy_gm_to_ubuf_align_b16",
      xorOps: "实际使用 vand、vor、vnot 组合",
      metaRepro: "复现命令",
      metaHeaderRef: "头文件出处",
      metaSource: "目录来源",
      metaProbe: "CPU 探测结论",
      metaArchGuard: "架构守卫",
      codeA: (api) => `A 片段（${api}）`,
      codeC: (api) => `C 片段（${api}）`,
      exampleTitle: "dav_c220 参考调用示例",
      copyLink: "复制链接",
      copied: "已复制",
      copyFailed: "复制失败",
      copyCode: "复制示例",
      jumpTo: (name) => `跳转到 ${name}`,
      errBoxTitle: "实测异常摘要",
      errBoxDesc: (ok, err, total) => `共 ${total} 个 Shape：通过 ${ok}，异常/缺失 ${err}。`,
      unsupBoxTitle: "硬件/版本支持结论",
      unsupBoxOther: "其他硬件（950DT / 950PR）：敬请期待",
      unmeasBoxTitle: "签名与待测说明",
      notRecorded: "未记录",
      absTol: "绝对容差",
      relTol: "相对容差",
      alternate: "替代实现",
      composite: "组合实现",
      sparse: "固定 2:4 稀疏模式",
      workload: "测量整个工作负载，不能推断同名指令耗时。",
      availDesc: (mode) => `使用 bisheng --cce-aicore-only --npu-arch=dav-2201 -c 编译${mode ? `（核类型 ${mode}）` : ""}。`,
      unmeasSugVector: "建议在相同输入和形状下补充向量运算基准。",
      unmeasSugCube: "建议：属于 Cube 域，需单独建立矩阵乘/GEMM 基准套件（不与 Vector 混用 Shape）。",
      unmeasSugMte: "建议：属于 MTE/DMA 域，需单独建立搬运带宽基准套件。",
      unmeasSugSystem: "建议：属于控制/同步原语，通常作为核内辅助指令随算子组合验证。",
      internalBoxTitle: "内部 / 系统签名说明",
      internalDesc: "该签名属于内部双下划线别名、SPR 寄存器读写或片上内存分配原语，默认不计入公开性能对比榜单。",
      notesTitle: "说明与口径",
      notesDefault: (soc) => [
        `${soc} 支持在「已实测 / 公开接口 / 全部签名」三种范围间切换，合并同接口多 Shape 展示，点击行展开自适应详情。`,
        "通过表示所有实测形状均通过校验。部分通过和异常项仍可见。公开接口和全部签名视图保留仅编译、不支持、已移除及其他不可比项。",
        "仅通过 dav-2201 编译（尚未上板实测）的接口没有实测得分。",
        "msprof_l2_clear_v2 执行 3+5 轮（3 轮预热，5 轮计时）。256 MiB L2 扫描的驱逐效果和硬件峰值均未核实（unverified）。",
        "每个形状占 100/N 分。有效分支得分为 (100/N) × 最快有效均值 / 本分支均值。失败或缺失的分支得 0 分，唯一有效的分支得满份 100/N 分，双侧无效均得 0 分。",
        "A/C > 1.05× 标绿，< 0.95× 标蓝，其余为中性。分档仅描述差异，接近 1.0× 的差异不足以证明加速。",
        "mad_sp 仅测试固定 2:4 稀疏模式。替代和组合实现按完整工作负载计时，不能据此推断目录中同名指令的耗时。",
      ],
      emptyText: "当前筛选条件下没有匹配的接口记录。",
      footerLeft: "CCEC Atlas · 脱敏数据与代码片段",
      footerMeta: "支持作为 GitHub Pages 静态站点复用",
      loadErr: (msg) => `数据加载失败：${msg}`,
      missingRuns: "data.json 缺少 runs 数据",
      envBuildMeta: (canns) => `CANN ${canns}`,
      covText: (m, avail, pub) => `${m} 实测 · ${avail} 仅编译 / ${pub} 公开`,
      covMeta: (ok, avail, issue, unsup, unmeas) => `通过 ${ok} · 仅编译通过 ${avail} · 异常/部分 ${issue} · 不支持 ${unsup} · 待确认 ${unmeas}`,
      h2hText: (c, eq, a) => `C快 ${c} · 持平 ${eq} · A快 ${a}`,
      h2hMeta: (med) => `实测中位 A/C：${med}`,
      l2Meta: (l2, peaks, gen) => `L2: ${l2} · 峰值: ${peaks} · ${gen}`,
      peaksUnverified: "未核实 (unverified)",
      scoreTip: (n) => `满分100 = Σ(100/${n} × 最快有效均值/本分支均值)`,
      tabCount: (measured, total) => `${measured}/${total} 接口`,
      pagerRange: (from, to, total) => `第 ${from}–${to} 条 / 共 ${total} 条`,
      pagerNames: { "«": "首页", "‹": "上一页", "›": "下一页", "»": "末页" },
      pagerZero: "0 条结果",
      pagerSize: "每页",
      pagerJump: "跳至",
      pagerPageUnit: "页",
    },
    en: {
      title: "CCEC Atlas — Ascend C vs CCEC",
      subtitle: "Ascend C vs CCEC · Full signature catalog & per-hardware benchmarks",
      modeLive: "Live",
      modeSnap: "Snapshot",
      modeLoading: "Loading",
      refresh: "Refresh",
      autoRefresh: "Auto refresh",
      disclaimerStrong: "Notice: ",
      disclaimerBody: "Generated and verified with AI Agent assistance, independently maintained, with no affiliation or endorsement from hardware or software vendors. Hardware targets are separated by tab with no cross-SoC mixing or global rankings; results reflect only the specified device, software, input distribution, and timing protocol. Apache-2.0 applies only to original project code and documentation.",
      soonBadge: "Coming Soon",
      soonDesc: (soc) => `Benchmark data for ${soc} is coming soon. It will reuse the same signature catalog, apples-to-apples protocol, LLM-like input distributions, and tiered precision tolerances.`,
      soonCard1K: "Target Hardware",
      soonCard2K: "Comparison",
      soonCard2V: "Ascend C vs CCEC · 100-pt Scoring",
      soonCard3K: "Protocol",
      soonCard3V: "Multi-shape · L2 sweep · 5 Samples",
      labelEnv: "Target Hardware & Env",
      labelProgress: "Catalog Coverage",
      labelH2h: "A/C bands (median per API)",
      labelProtocol: "Timing Protocol & Status",
      searchPlaceholder: "Search APIs, headers, aliases or models",
      scopes: {
        measured: "Measured",
        public: "Public",
        all: "All Signatures",
      },
      sorts: {
        default: "Default (Measured first + A/C desc)",
        ratio_desc: "A/C ratio desc",
        ratio_asc: "A/C ratio asc",
        score_desc: "C score desc",
        api_asc: "API name A–Z",
        status: "Group by status",
      },
      statuses: {
        all: "All",
        bench_ok: "Pass",
        bench_partial: "Partial",
        bench_error: "Error",
        available: "Compile-only",
        unsupported: "Unsupported",
        unmeasured: "Unresolved",
        internal: "Internal",
      },
      domains: {
        all: "All Domains",
        vector: "Vector",
        cube: "Cube",
        mte: "MTE/DMA",
        system: "Control & System",
      },
      cats: {
        all: "All Categories",
        fused: "Fused",
        cmpsel: "Cmp & Sel",
        cast: "Cast",
        deq: "Dequant",
        binscl: "Binary & Scalar",
        unary: "Unary Math",
        reduce: "Reduce / Sort",
        bitshift: "Bit & Shift",
        data: "Data & Layout",
        matmul: "matmul",
        mad: "mad",
        create: "create",
        fix: "fix",
        img2col: "img2col",
        conv: "conv",
        scatter: "scatter",
        gather: "gather",
        copy: "copy",
        load: "load",
        mvf: "mvf",
        nddma: "nddma",
        scalar: "Scalar",
        reg: "set/get reg",
        flag_mask: "flag/mask/sync",
        alloc: "Allocators",
        alias: "Aliases",
        other: "Other",
      },
      sources: {
        dav_c220: "dav_c220 example",
        vector_candidate: "Unref vector candidate",
        dav2201_header_available: "dav-2201 header available",
        other_arch_only: "Other arch only",
        internal_or_system: "Internal / system",
        measured_extra: "Measured extra",
        unknown: "Unknown",
      },
      probeLabels: {
        dav_c220_ref: "Referenced in dav_c220 impl",
        dav2201_builtin_requires_args: "Confirmed compiler builtin (-c)",
        declared_or_builtin_unargchecked: "Header/builtin visible (not arg-checked)",
        skipped: "Internal or non-target arch (skipped)",
        typed_supported: "Typed compile passed (dav-2201, unmeasured)",
        typed_unsupported: "Typed compile unsupported on 910B2 (dav-2201)",
        typed_unresolved: "Typed signature unresolved (not target-feature err)",
      },
      resultCount: (shown, total, pts) => `Showing ${shown} / ${total} APIs (${pts} shape points)`,
      thOp: "CCEC API / Category",
      thDomain: "Domain",
      thA: "Ascend C",
      thRatio: "A/C Ratio",
      thMeanPair: "A / C median of means μs",
      thScore: "Score (A / C)",
      thStatus: "Status",
      ok: "Pass",
      partial: "Partial",
      err: "Error",
      pending: "Pending",
      unsupported: "Unsupported",
      removed: "Removed",
      available: "Compile-only",
      unmeasured: "Unresolved",
      internal: "Internal",
      okRatio: (ok, total) => `${ok}/${total} pass`,
      partRatio: (ok, total) => `${ok}/${total} partial`,
      errRatio: (ok, total, errors) => `${ok}/${total} pass, ${errors} error${errors === 1 ? "" : "s"}`,
      shapesLabel: (n) => `${n} shape${n === 1 ? "" : "s"}`,
      aliasPrefix: (target) => `↳ ${target}`,
      noteUnsupported: (reason) => `Unavailable on 910B2: ${reason || "target feature or arch guard"}`,
      noteRemoved: (rep) => (rep ? `Removed in CANN 9.2.5; use ${rep}` : "Removed in CANN 9.2.5"),
      noteAvailable: "Compile-only on dav-2201 (not yet silicon-verified)",
      noteUnmeasured: (src, dom) => `${src} · Signature unresolved (${dom})`,
      noteInternal: (alias) => (alias ? `Internal alias · see ${alias}` : "Internal register / allocator / system primitive"),
      shapeMatrixTitle: (n, w) => `All Shapes (${n} shapes · ${w} pts max each · select a shape to update the chart)`,
      thShape: "Shape",
      thBlocks: "Blocks",
      thScoreShort: "Score A/C",
      thCv: "CV",
      chartTitle: "Raw Timing Samples (Task Time)",
      chartEmpty: "No timing samples",
      chartUnit: "μs (lower is faster; inspect sample #1 variance)",
      sampleTip: (i, v) => `Sample #${i}: ${v} μs`,
      statsTitle: "Statistics Summary",
      thMetric: "Metric",
      mMean: "Mean (μs)",
      mMedian: "Median (μs)",
      mStdev: "Stdev (μs)",
      mCv: "CV",
      mMinMax: "Min / Max",
      mRaw: "Raw samples (μs)",
      mMfu: "MFU / MBU",
      metaTitle: "Case & Verification Metadata",
      metaShape: "Shape",
      metaSeed: "Seed",
      metaBlocks: "Blocks",
      metaFlops: "Logical FLOPs",
      metaLogBytes: "Logical bytes",
      metaSrcBytes: "Source copy bytes",
      metaProto: "Protocol / L2",
      metaTol: "Tolerance tier",
      metaModels: "Models",
      metaShaA: "A trace SHA-256",
      metaShaC: "C trace SHA-256",
      metaErr: "Error",
      failures: {
        mismatch: "Output mismatch", exact: "Exact check mismatch", timeout: "Timeout", check: "Check timeout",
        parse_error: "Timing parse failed", missing_result: "Missing result", benchmark_error: "Benchmark failed",
        incorrect: "Correctness check failed", byte: "byte"
      },
      ubLoad: "Uses copy_gm_to_ubuf_align_b16",
      xorOps: "Uses vand, vor and vnot",
      metaRepro: "Repro",
      metaHeaderRef: "Header ref",
      metaSource: "Catalog source",
      metaProbe: "CPU probe",
      metaArchGuard: "Arch guard",
      codeA: (api) => `A excerpt (${api})`,
      codeC: (api) => `C excerpt (${api})`,
      exampleTitle: "dav_c220 Call Example",
      copyLink: "Copy link",
      copied: "Copied",
      copyFailed: "Copy failed",
      copyCode: "Copy example",
      jumpTo: (name) => `Jump to ${name}`,
      errBoxTitle: "Failure Summary",
      errBoxDesc: (ok, err, total) => `${total} shapes total: ${ok} pass, ${err} error/missing.`,
      unsupBoxTitle: "Hardware / Version Support",
      unsupBoxOther: "Other targets (950DT / 950PR): Coming soon",
      unmeasBoxTitle: "Signature & Readiness",
      notRecorded: "Not recorded",
      absTol: "Absolute tolerance",
      relTol: "Relative tolerance",
      alternate: "Alternate implementation",
      composite: "Composite implementation",
      sparse: "Fixed 2:4 sparsity pattern",
      workload: "Workload timing only. No direct timing of the named instruction.",
      availDesc: (mode) => `Compiled with bisheng --cce-aicore-only --npu-arch=dav-2201 -c${mode ? ` (${mode})` : ""}.`,
      unmeasSugVector: "Benchmark the vector operation with matching inputs and shapes.",
      unmeasSugCube: "Suggestion: Cube domain — requires a dedicated matmul/GEMM suite.",
      unmeasSugMte: "Suggestion: MTE/DMA domain — requires a dedicated transfer bandwidth suite.",
      unmeasSugSystem: "Suggestion: Control/sync primitive — typically validated inside operator kernels.",
      internalBoxTitle: "Internal / System Signature",
      internalDesc: "Internal double-underscore alias, SPR register accessor, or on-chip allocator primitive; excluded from public rankings by default.",
      notesTitle: "Notes & Methodology",
      notesDefault: (soc) => [
        `${soc} supports switching between Measured, Public, and All Signatures. Rows group shapes per API and expand adaptively by status.`,
        "Pass requires every measured shape to pass. Partial and failed results stay visible. Public and All Signatures also show compile-only, unsupported, removed and other non-comparable entries.",
        "Entries marked compile-only on dav-2201 (not yet silicon-verified) have no measured score.",
        "msprof_l2_clear_v2 uses 3+5 iterations (3 warmups and 5 timed samples). The effect of the 256 MiB L2 sweep and the hardware peaks are both unverified.",
        "Each valid branch earns (100/N) × fastest valid mean / branch mean. Failed or missing branches score zero. A sole valid branch earns the full 100/N. If neither is valid, both score zero.",
        "A/C above 1.05× is green and below 0.95× is blue. These bands do not establish significance. Differences near 1.0× cannot prove a speedup.",
        "mad_sp uses a fixed 2:4 sparsity pattern. Alternate and composite results time whole workloads. They cannot establish the latency of the named instruction.",
      ],
      emptyText: "No API records match the current filters.",
      footerLeft: "CCEC Atlas · Sanitized data and code excerpts",
      footerMeta: "Reusable as a static GitHub Pages site",
      loadErr: (msg) => `Failed to load data: ${msg}`,
      missingRuns: "data.json is missing runs",
      envBuildMeta: (canns) => `CANN ${canns}`,
      covText: (m, avail, pub) => `${m} measured · ${avail} compile-only / ${pub} public`,
      covMeta: (ok, avail, issue, unsup, unmeas) => `Pass ${ok} · Compile-only ${avail} · Partial/Err ${issue} · Unsup ${unsup} · Unres ${unmeas}`,
      h2hText: (c, eq, a) => `C ${c} · Parity ${eq} · A ${a}`,
      h2hMeta: (med) => `Measured median A/C: ${med}`,
      l2Meta: (l2, peaks, gen) => `L2: ${l2} · Peaks: ${peaks} · ${gen}`,
      peaksUnverified: "unverified",
      scoreTip: (n) => `Max 100 = Σ(100/${n} × fastest valid mean/branch mean)`,
      tabCount: (measured, total) => `${measured}/${total} APIs`,
      pagerRange: (from, to, total) => `${from}–${to} of ${total}`,
      pagerNames: { "«": "First page", "‹": "Previous page", "›": "Next page", "»": "Last page" },
      pagerZero: "0 results",
      pagerSize: "Per page",
      pagerJump: "Go to",
      pagerPageUnit: "",
    },
  };

  const readStorage = (k, fallback) => {
    try {
      const v = localStorage.getItem(k);
      return v === null ? fallback : v;
    } catch {
      return fallback;
    }
  };

  const writeStorage = (k, v) => {
    try {
      localStorage.setItem(k, String(v));
    } catch {
    }
  };

  const savedLang = (() => {
    const v = readStorage("ccec_atlas_lang", "zh");
    return v === "en" || v === "zh" ? v : "zh";
  })();

  const savedSize = (() => {
    const n = Number(readStorage("ccec_atlas_page_size", "50"));
    return PAGE_SIZES.includes(n) ? n : 50;
  })();

  const state = {
    lang: savedLang,
    soc: "Ascend 910B2",
    data: null,
    scope: "measured",
    domain: "all",
    category: "all",
    status: "all",
    sort: "default",
    query: "",
    page: 1,
    pageSize: savedSize,
    expanded: new Set(),
    activeShape: Object.create(null),
    timer: null,
    pendingFocusApi: null,
  };

  const parseHash = () => {
    const raw = (location.hash || "").replace(/^#/, "");
    if (!raw) return;
    const p = new URLSearchParams(raw);
    if (p.get("soc") === "950DT") state.soc = "Ascend 950DT";
    else if (p.get("soc") === "950PR") state.soc = "Ascend 950PR";
    else if (p.get("soc") === "910B") state.soc = "Ascend 910B2";
    const sc = p.get("view");
    if (sc === "measured" || sc === "public" || sc === "all") state.scope = sc;
    const dom = p.get("domain");
    if (dom && DOMAIN_ORDER.includes(dom)) state.domain = dom;
    const cat = p.get("cat");
    if (DOMAIN_CATS[state.domain]?.includes(cat)) state.category = cat;
    const st = p.get("status");
    if (st && STATUS_ORDER.includes(st)) state.status = st;
    const srt = p.get("sort");
    if (srt && ["default", "ratio_desc", "ratio_asc", "score_desc", "api_asc", "status"].includes(srt)) state.sort = srt;
    const q = p.get("q");
    if (q !== null) state.query = q;
    const pg = Number(p.get("page"));
    if (Number.isInteger(pg) && pg >= 1) state.page = pg;
    const sz = Number(p.get("size"));
    if (PAGE_SIZES.includes(sz)) state.pageSize = sz;
    const api = p.get("api");
    if (api) {
      const shape = Number(p.get("shape"));
      state.activeShape[api] = Number.isSafeInteger(shape) && shape > 0 ? shape - 1 : 0;
      state.expanded.add(api);
      state.pendingFocusApi = api;
    }
  };

  const syncHash = () => {
    const tab = SOC_TABS.find((x) => x.id === state.soc) || SOC_TABS[0];
    const p = new URLSearchParams();
    p.set("soc", tab.short);
    if (state.scope !== "measured") p.set("view", state.scope);
    if (state.domain !== "all") p.set("domain", state.domain);
    if (state.category !== "all") p.set("cat", state.category);
    if (state.status !== "all") p.set("status", state.status);
    if (state.sort !== "default") p.set("sort", state.sort);
    if (state.query.trim()) p.set("q", state.query.trim());
    if (state.page > 1) p.set("page", String(state.page));
    if (state.pageSize !== 50 || state.page > 1) p.set("size", String(state.pageSize));
    const open = document.querySelectorAll(".op-row-expanded");
    if (!tab.comingSoon && open.length === 1) {
      const api = open[0].dataset.api;
      p.set("api", api);
      if (state.activeShape[api]) p.set("shape", String(state.activeShape[api] + 1));
    }
    const next = `#${p.toString()}`;
    if (location.hash !== next) {
      try {
        history.replaceState(null, "", next);
      } catch {
      }
    }
  };

  const tr = () => I18N[state.lang];

  const el = (tag, props = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (value === undefined || value === null || value === false) continue;
      if (key === "className") node.className = value;
      else if (key === "textContent") node.textContent = value;
      else if (key.startsWith("on")) node.addEventListener(key.slice(2).toLowerCase(), value);
      else node.setAttribute(key, String(value));
    }
    for (const child of children) {
      if (child === undefined || child === null || child === false) continue;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    }
    return node;
  };

  const svgEl = (tag, attrs = {}) => {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) {
      node.setAttribute(key, String(value));
    }
    return node;
  };

  const fmt = (value, digits = 3) =>
    typeof value === "number" && Number.isFinite(value) ? value.toFixed(digits) : "—";

  const pct = (value, digits = 1) =>
    typeof value === "number" && Number.isFinite(value) ? `${(value * 100).toFixed(digits)}%` : "N/A";

  const median = (vals) => {
    if (!vals.length) return null;
    const s = [...vals].sort((a, b) => a - b);
    const mid = Math.floor(s.length / 2);
    return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  };

  const copyText = async (text, btn) => {
    const t = tr();
    const orig = btn.textContent;
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      const field = el("textarea", { style: "position:fixed;top:0;opacity:0" });
      field.value = text;
      document.body.appendChild(field);
      field.select();
      try {
        copied = document.execCommand("copy");
      } catch {
      }
      field.remove();
      btn.focus({ preventScroll: true });
    }
    btn.textContent = copied ? t.copied : t.copyFailed;
    setTimeout(() => { btn.textContent = orig; }, 1200);
  };

  const classifyFallback = (api, ascApi, op) => {
    const name = `${api || ""}`.toLowerCase();
    const combined = `${name} ${(ascApi || "").toLowerCase()} ${(op || "").toLowerCase()}`;
    if (name.startsWith("copy_gm_to_cbuf") || name.startsWith("copy_")) return ["mte", "copy"];
    if (re_test(/vaddrelu|vsubrelu|vmulconv|vmadd|vmla|vaxpy|reluconv|mulcast|attn_/, combined)) return ["vector", "fused"];
    if (re_test(/vcmp|vsel|compare|select/, combined)) return ["vector", "cmpsel"];
    if (re_test(/deq|vdeq/, name)) return ["vector", "deq"];
    if (re_test(/vconv|vcbd|\bcast\b/, combined)) return ["vector", "cast"];
    if (re_test(/vcpadd|vcg|vcadd|vcmax|vcmin|vreduce|vmrgsort|reduce|row_sum/, combined)) return ["vector", "reduce"];
    if (re_test(/vand|vor|vnot|vxor|vshl|vshr|shift/, combined)) return ["vector", "bitshift"];
    if (re_test(/vcopy|vbrcb|vgather|vscatter|vtranspose|vld_va|vextract|vpadding|stride/, combined)) return ["vector", "data"];
    if (re_test(/vexp|vln|vrec|vrsqrt|vsqrt|vabs|vrelu|vlrelu|vtanh/, combined)) return ["vector", "unary"];
    if (re_test(/vadd|vsub|vmul|vdiv|vmax|vmin|vector_dup|residual|masked_add/, combined)) return ["vector", "binscl"];
    return ["vector", "other"];
  };

  const re_test = (re, s) => re.test(s);

  const branchError = (impl) => impl.parse_error || impl.error || impl.error_kind;
  const validSamples = (value) => Array.isArray(value) && value.length > 0 &&
    value.every((v) => typeof v === "number" && Number.isFinite(v) && v > 0);
  const validSampleFields = (impl) => ["task_us", "samples_us"].every((key) =>
    !(key in impl) || validSamples(impl[key]));
  const validBranch = (impl) =>
    impl.correct === true && !branchError(impl) && Number.isFinite(impl.mean_us) && impl.mean_us > 0 &&
    validSampleFields(impl);

  const rowStatus = (row) => {
    const a = row.implementations?.A || {};
    const c = row.implementations?.C || {};
    if (branchError(a) || branchError(c) || row.error) return "error";
    if (validBranch(a) && validBranch(c)) return "ok";
    if (a.correct === false || c.correct === false) return "error";
    return "pending";
  };

  const pairSpeedup = (row) =>
    rowStatus(row) === "ok" ? row.implementations.A.mean_us / row.implementations.C.mean_us : null;

  const failureText = (impl, labels) => {
    if (!impl) return labels.missing_result;
    const reason = impl.parse_error;
    if (!reason) return impl.correct === false ? labels.incorrect : "";
    if (impl.error_kind === "mismatch" && reason.startsWith("Exact check mismatch")) {
      const detail = reason.match(/byte (\d+: \d+ vs \d+)/);
      return detail ? labels.exact + " (" + labels.byte + " " + detail[1] + ")" : labels.exact;
    }
    if (impl.error_kind === "timeout" && reason.startsWith("Check timeout")) {
      return labels.check + (reason.endsWith("(120s)") ? " (120s)" : "");
    }
    return labels[impl.error_kind] || labels.benchmark_error;
  };

  const errorSummary = (row) => {
    const labels = tr().failures;
    const messages = [];
    if (row.error) messages.push(labels.benchmark_error);
    for (const side of ["A", "C"]) {
      const issue = failureText(row.implementations?.[side], labels);
      if (issue) messages.push(side + " " + issue);
    }
    return messages.join(" · ");
  };

  const shapeScores = (entry) => {
    const a = entry.row.implementations?.A || {};
    const c = entry.row.implementations?.C || {};
    const okA = validBranch(a);
    const okC = validBranch(c);
    if (!okA && !okC) return { a: 0, c: 0 };
    if (okA && !okC) return { a: 1, c: 0 };
    if (!okA && okC) return { a: 0, c: 1 };
    const best = Math.min(a.mean_us, c.mean_us);
    return { a: best / a.mean_us, c: best / c.mean_us };
  };

  const groupScore = (items) => {
    if (!items.length) return { a: 0, c: 0, weight: 0 };
    const weight = 100 / items.length;
    let totalA = 0;
    let totalC = 0;
    items.forEach((e) => {
      const s = shapeScores(e);
      totalA += weight * s.a;
      totalC += weight * s.c;
    });
    return { a: Math.min(100, totalA), c: Math.min(100, totalC), weight };
  };

  const statusFilterKey = (st) => (st === "removed" ? "unsupported" : st === "pending" ? "unmeasured" : st);
  const isMeasuredState = (st) => st === "bench_ok" || st === "bench_partial" || st === "bench_error";

  const runsForSoc = (socId) => (state.data?.runs || []).filter((r) => (r.soc || "") === socId);

  const buildRecordsForSoc = (socId) => {
    const runs = runsForSoc(socId);
    const byDedup = new Map();
    const statusRank = (st) => (st === "ok" ? 2 : st === "pending" ? 1 : 0);
    runs.forEach((run) => {
      (run.results || []).forEach((row) => {
        row.speedup = pairSpeedup(row);
        const shapeKey = Array.isArray(row.shape) ? row.shape.join("x") : "";
        const api = row.api || row.operation || "unknown";
        const asc = row.ascendc_api || "";
        const key = `${api}|${shapeKey}`;
        const prev = byDedup.get(key);
        if (!prev) {
          byDedup.set(key, { row, run });
          return;
        }
        const curRank = statusRank(rowStatus(row));
        const prevRank = statusRank(rowStatus(prev.row));
        if (curRank > prevRank || (curRank === prevRank && String(run.date || "") >= String(prev.run.date || ""))) {
          byDedup.set(key, { row, run });
        }
      });
    });

    const entries = [...byDedup.values()];
    const measuredByApi = new Map();
    entries.forEach((e) => {
      const api = e.row.api || e.row.operation || "unknown";
      if (!measuredByApi.has(api)) measuredByApi.set(api, []);
      measuredByApi.get(api).push(e);
    });

    const catalog = Array.isArray(state.data?.catalog) ? state.data.catalog : [];
    const seen = new Set();
    const records = [];

    const makeRecord = (api, catMeta, items) => {
      const ascSet = [...new Set(items.map((e) => e.row.ascendc_api).filter((v) => v && v !== "Ascend C"))];
      const ascApi = ascSet[0] || catMeta?.ascendc_api || "";
      const opHint = items[0]?.row?.operation || "";
      let domain = catMeta?.domain;
      let category = catMeta?.category;
      if (!domain || !category) {
        const fb = classifyFallback(api, ascApi, opHint);
        domain = domain || fb[0];
        category = category || fb[1];
      }
      const socInfo = catMeta?.soc_status?.[socId] || {};
      let stateName = socInfo.state || "";
      let okCnt = 0;
      let errCnt = 0;
      if (items.length) {
        okCnt = items.filter((e) => rowStatus(e.row) === "ok").length;
        errCnt = items.filter((e) => rowStatus(e.row) === "error").length;
        if (okCnt === items.length) stateName = "bench_ok";
        else if (okCnt > 0) stateName = "bench_partial";
        else if (errCnt > 0) stateName = "bench_error";
        else stateName = "pending";
      } else if (!stateName) {
        stateName = catMeta?.source === "internal_or_system" ? "internal" : "unmeasured";
      }
      const valid = items.filter((e) => rowStatus(e.row) === "ok");
      const sps = valid.map((e) => e.row.speedup).filter((v) => typeof v === "number" && Number.isFinite(v));
      const meansA = valid.map((e) => e.row.implementations?.A?.mean_us).filter((v) => typeof v === "number");
      const meansC = valid.map((e) => e.row.implementations?.C?.mean_us).filter((v) => typeof v === "number");
      const cvsA = items.map((e) => e.row.implementations?.A?.cv).filter((v) => typeof v === "number");
      const cvsC = items.map((e) => e.row.implementations?.C?.cv).filter((v) => typeof v === "number");
      const models = [...new Set(items.flatMap((e) => e.row.models || []))];
      const sc = items.length ? groupScore(items) : null;
      return {
        api,
        ascendc_api: ascApi,
        ascendc_is_measured: ascSet.length > 0,
        domain,
        category,
        state: stateName,
        filterState: statusFilterKey(stateName),
        source: catMeta?.source || (items.length ? "measured_extra" : "unknown"),
        probe_status: catMeta?.probe_status || "",
        header_ref: catMeta?.header_ref || "",
        example: catMeta?.example || "",
        alias_of: catMeta?.alias_of || "",
        arch_guards: catMeta?.arch_guards || [],
        reason: socInfo.reason || "",
        mode: socInfo.mode || "",
        replace_with: socInfo.replace_with || "",
        items,
        okCnt,
        errCnt,
        sps,
        meansA,
        meansC,
        cvsA,
        cvsC,
        ratioMed: median(sps),
        medA: median(meansA),
        medC: median(meansC),
        sc,
        models,
        searchHay: [
          api,
          ascApi,
          catMeta?.header_ref || "",
          catMeta?.alias_of || "",
          socInfo.replace_with || "",
          socInfo.reason || "",
          ...models,
          ...models.map(modelLabel),
          ...items.map((e) => `${e.row.operation || ""} ${e.row.kernel || ""} ${Array.isArray(e.row.shape) ? e.row.shape.join("x") : ""}`),
        ].join(" ").toLowerCase(),
      };
    };

    catalog.forEach((catMeta) => {
      seen.add(catMeta.api);
      records.push(makeRecord(catMeta.api, catMeta, measuredByApi.get(catMeta.api) || []));
    });
    measuredByApi.forEach((items, api) => {
      if (!seen.has(api)) records.push(makeRecord(api, null, items));
    });

    return { runs, entries, records };
  };

  const implementationKind = (row) => {
    if (row.kernel === "atlas_g02_load") return "alternate";
    if (row.kernel === "atlas_vxor") return "composite";
    return null;
  };

  const statusBadge = (rec) => {
    const t = tr();
    if (rec.state === "bench_ok") {
      return el("span", { className: "badge badge-ok", textContent: rec.items.length > 1 ? t.okRatio(rec.okCnt, rec.items.length) : t.ok });
    }
    if (rec.state === "bench_partial") {
      return el("span", { className: "badge badge-warn", textContent: t.partRatio(rec.okCnt, rec.items.length) });
    }
    if (rec.state === "bench_error") {
      return el("span", { className: "badge badge-err", textContent: rec.items.length > 1 ? t.errRatio(rec.okCnt, rec.items.length, rec.errCnt) : t.err });
    }
    if (rec.state === "removed") return el("span", { className: "badge badge-unsup", textContent: t.removed });
    if (rec.state === "unsupported") return el("span", { className: "badge badge-unsup", textContent: t.unsupported });
    if (rec.state === "available") return el("span", { className: "badge badge-avail", textContent: t.available });
    if (rec.state === "internal") return el("span", { className: "badge badge-internal", textContent: t.internal });
    return el("span", { className: "badge badge-unmeas", textContent: t.unmeasured });
  };

  const shapeBadge = (st) => {
    const t = tr();
    if (st === "ok") return el("span", { className: "badge badge-ok", textContent: t.ok });
    if (st === "error") return el("span", { className: "badge badge-err", textContent: t.err });
    return el("span", { className: "badge badge-warn", textContent: t.pending });
  };

  const domainTag = (domain) => {
    const t = tr();
    const cls = domain === "vector" ? "domain-vector" : domain === "cube" ? "domain-cube" : domain === "mte" ? "domain-mte" : "domain-system";
    return el("span", { className: `domain-tag ${cls}`, textContent: t.domains[domain] || domain });
  };

  const jumpToApi = (apiName) => {
    if (!apiName) return;
    state.scope = "all";
    state.domain = "all";
    state.category = "all";
    state.status = "all";
    state.query = apiName;
    state.page = 1;
    state.expanded.clear();
    state.expanded.add(apiName);
    state.pendingFocusApi = apiName;
    document.getElementById("search-input").value = apiName;
    render();
  };

  const makeApiLink = (apiName) => {
    const t = tr();
    return el("button", {
      type: "button",
      className: "inline-link",
      title: t.jumpTo(apiName),
      textContent: apiName,
      onClick: (ev) => {
        ev.stopPropagation();
        jumpToApi(apiName);
      },
    });
  };

  const makeCopyLinkBtn = (apiName) => {
    const t = tr();
    return el("button", {
      type: "button",
      className: "btn btn-sm",
      textContent: t.copyLink,
      onClick: (ev) => {
        ev.stopPropagation();
        const tab = SOC_TABS.find((x) => x.id === state.soc) || SOC_TABS[0];
        const p = new URLSearchParams(location.hash.slice(1));
        p.set("soc", tab.short);
        p.set("size", String(state.pageSize));
        p.set("api", apiName);
        if (state.activeShape[apiName]) p.set("shape", String(state.activeShape[apiName] + 1));
        const url = `${location.origin}${location.pathname}#${p.toString()}`;
        copyText(url, ev.currentTarget);
      },
    });
  };

  const renderSampleChart = (samplesA, samplesC) => {
    const t = tr();
    const clean = (samples) => Array.isArray(samples) ? samples.filter((v) =>
      typeof v === "number" && Number.isFinite(v) && v > 0) : [];
    samplesA = clean(samplesA);
    samplesC = clean(samplesC);
    const all = [...samplesA, ...samplesC];
    const width = matchMedia("(max-width: 520px)").matches ? 316 : 460;
    const summary = all.length
      ? `${t.chartTitle} (μs) · A: ${samplesA?.join(", ") || t.chartEmpty} · C: ${samplesC?.join(", ") || t.chartEmpty}`
      : t.chartEmpty;
    const svg = svgEl("svg", { viewBox: "0 0 " + width + " 148", class: "sample-svg", role: "img", "aria-label": summary });
    if (!all.length) {
      const txt = svgEl("text", { x: width / 2, y: 76, "text-anchor": "middle", fill: "var(--text-subtle)", "font-size": 12 });
      txt.textContent = t.chartEmpty;
      svg.appendChild(txt);
      return svg;
    }
    const minRaw = Math.min(...all);
    const maxRaw = Math.max(...all);
    const span = Math.max(maxRaw - minRaw, maxRaw * 0.1, 0.2);
    const yMin = Math.max(0, minRaw - span * 0.25);
    const yMax = maxRaw + span * 0.2;
    const left = Math.max(48, yMax.toFixed(2).length * 7 + 10);
    const right = width - 16;
    const top = 16;
    const bottom = 118;
    const plotH = bottom - top;
    const count = Math.max(samplesA?.length || 0, samplesC?.length || 0, 5);
    const xPos = (i) => left + ((i + 0.5) / count) * (right - left);
    const yPos = (v) => bottom - ((v - yMin) / (yMax - yMin)) * plotH;

    for (let g = 0; g <= 3; g++) {
      const val = yMin + (g / 3) * (yMax - yMin);
      const y = yPos(val);
      svg.appendChild(svgEl("line", { x1: left, y1: y, x2: right, y2: y, stroke: "var(--border)", "stroke-width": 1 }));
      const label = svgEl("text", { x: left - 6, y: y + 4, "text-anchor": "end", fill: "var(--text-subtle)", "font-size": 10, "font-family": "var(--mono)" });
      label.textContent = val.toFixed(2);
      svg.appendChild(label);
    }

    const drawSeries = (samples, color, offsetX) => {
      if (!Array.isArray(samples) || !samples.length) return;
      const pts = samples.map((v, i) => `${(xPos(i) + offsetX).toFixed(1)},${yPos(v).toFixed(1)}`).join(" ");
      svg.appendChild(svgEl("polyline", { points: pts, fill: "none", stroke: color, "stroke-width": 2, opacity: 0.9 }));
      samples.forEach((v, i) => {
        const dot = svgEl("circle", { cx: xPos(i) + offsetX, cy: yPos(v), r: 4, fill: color, stroke: "var(--surface)", "stroke-width": 1.5 });
        const title = svgEl("title");
        title.textContent = t.sampleTip(i + 1, typeof v === "number" && Number.isFinite(v) ? v.toFixed(3) : "—");
        dot.appendChild(title);
        svg.appendChild(dot);
      });
    };

    for (let i = 0; i < count; i++) {
      const tick = svgEl("text", { x: xPos(i), y: bottom + 18, "text-anchor": "middle", fill: "var(--text-subtle)", "font-size": 10, "font-family": "var(--mono)" });
      tick.textContent = `#${i + 1}`;
      svg.appendChild(tick);
    }
    const unit = svgEl("text", { x: left, y: 10, fill: "var(--text-subtle)", "font-size": 10 });
    unit.textContent = t.chartUnit;
    svg.appendChild(unit);

    drawSeries(samplesA, "var(--accent-a)", -6);
    drawSeries(samplesC, "var(--accent-c)", 6);
    return svg;
  };

  const renderDetailHead = (rec) => {
    const t = tr();
    const meta = [
      statusBadge(rec),
      domainTag(rec.domain),
      el("span", { className: "cat-tag", textContent: t.cats[rec.category] || rec.category }),
    ];
    if (rec.header_ref) meta.push(el("span", { className: "meta-v", textContent: rec.header_ref }));
    return el("div", { className: "detail-head" }, el("div", { className: "detail-head-meta" }, ...meta), makeCopyLinkBtn(rec.api));
  };

  const supportReason = (rec) => {
    if (state.lang === "en") return rec.reason;
    return rec.source === "other_arch_only" ? "架构条件不匹配" : "编译器不支持该目标特性";
  };

  const modelLabel = (name) => {
    if (state.lang === "zh") return name;
    return ({ "合成掩码语义用例": "Synthetic mask case", "合成依赖同步用例": "Synthetic synchronization case" })[name] || name;
  };

  const renderSignatureBox = (rec) => {
    const t = tr();
    const kv = [
      [t.metaSource, t.sources[rec.source] || rec.source || "—"],
      [t.metaProbe, t.probeLabels[rec.probe_status] || rec.probe_status || "—"],
      [t.metaHeaderRef, rec.header_ref || "—"],
    ];
    if (rec.arch_guards.length) kv.push([t.metaArchGuard, rec.arch_guards.join(" | ")]);
    const body = [
      el("h3", { textContent: t.unmeasBoxTitle }),
      el("div", { className: "meta-kv" }, ...kv.map(([k, v]) => el("div", { className: "meta-item" }, el("span", { className: "meta-k", textContent: k }), el("span", { className: "meta-v", textContent: String(v) })))),
    ];
    if (rec.example) {
      const btn = el("button", {
        type: "button",
        className: "btn btn-sm",
        textContent: t.copyCode,
        onClick: (ev) => {
          ev.stopPropagation();
          copyText(rec.example, ev.currentTarget);
        },
      });
      body.push(el("div", { style: "margin-top:10px" }, el("h3", {}, el("span", { textContent: t.exampleTitle }), btn), el("pre", { className: "code-pre", textContent: rec.example })));
    }
    return el("div", { className: "card-box" }, ...body);
  };

  const renderDetailPanel = (rec) => {
    const t = tr();
    const head = renderDetailHead(rec);

    if (rec.state === "unsupported" || rec.state === "removed") {
      const msgChildren = [el("p", { className: "card-msg", textContent: rec.state === "removed" ? t.noteRemoved(rec.replace_with) : t.noteUnsupported(supportReason(rec)) })];
      if (rec.replace_with) {
        msgChildren.push(el("p", { className: "card-msg", style: "margin-top:6px" }, document.createTextNode(state.lang === "zh" ? "替代接口：" : "Replacement: "), makeApiLink(rec.replace_with)));
      }
      msgChildren.push(el("p", { className: "card-msg", style: "margin-top:6px;color:var(--text-subtle)", textContent: t.unsupBoxOther }));
      return el("div", { className: "detail-panel" }, head, el("div", { className: "card-box card-box-unsup" }, el("h3", { textContent: t.unsupBoxTitle }), ...msgChildren), renderSignatureBox(rec));
    }

    if (rec.state === "internal") {
      const children = [el("h3", { textContent: t.internalBoxTitle }), el("p", { className: "card-msg", textContent: t.internalDesc })];
      if (rec.alias_of) {
        children.push(el("p", { className: "card-msg", style: "margin-top:6px" }, document.createTextNode(state.lang === "zh" ? "关联公开接口：" : "Related public API: "), makeApiLink(rec.alias_of)));
      }
      return el("div", { className: "detail-panel" }, head, el("div", { className: "card-box card-box-info" }, ...children), renderSignatureBox(rec));
    }

    if (rec.state === "available") {
      const sug = rec.domain === "vector" ? t.unmeasSugVector : rec.domain === "cube" ? t.unmeasSugCube : rec.domain === "mte" ? t.unmeasSugMte : t.unmeasSugSystem;
      return el(
        "div",
        { className: "detail-panel" },
        head,
        el("div", { className: "card-box card-box-avail" }, el("h3", { textContent: t.noteAvailable }), el("p", { className: "card-msg", textContent: t.availDesc(rec.mode) }), el("p", { className: "card-msg", style: "margin-top:6px;color:var(--text-subtle)", textContent: sug })),
        renderSignatureBox(rec)
      );
    }

    if (!rec.items.length) {
      const sug = rec.domain === "vector" ? t.unmeasSugVector : rec.domain === "cube" ? t.unmeasSugCube : rec.domain === "mte" ? t.unmeasSugMte : t.unmeasSugSystem;
      return el("div", { className: "detail-panel" }, head, el("div", { className: "card-box card-box-info" }, el("h3", { textContent: t.unmeasBoxTitle }), el("p", { className: "card-msg", textContent: sug })), renderSignatureBox(rec));
    }

    const items = [...rec.items].sort((x, y) => {
      const sa = Array.isArray(x.row.shape) ? x.row.shape : [];
      const sb = Array.isArray(y.row.shape) ? y.row.shape : [];
      const wA = sa.length >= 2 ? sa[sa.length - 1] : 0;
      const wB = sb.length >= 2 ? sb[sb.length - 1] : 0;
      if (wA !== wB) return wA - wB;
      return (sa[0] || 0) - (sb[0] || 0);
    });
    let idx = state.activeShape[rec.api] || 0;
    if (idx >= items.length) idx = 0;
    const selected = items[idx];
    const row = selected.row;
    const run = selected.run;
    const a = row.implementations?.A || {};
    const c = row.implementations?.C || {};

    const children = [head];
    const variant = implementationKind(row);
    const directTitle = variant === "alternate" ? t.ubLoad : variant === "composite" ? t.xorOps : row.api;
    if (variant) {
      children.push(el("div", { className: "implementation-note" },
        el("strong", { textContent: t[variant] + " · " + directTitle }), " ", t.workload));
    }
    if (row.api === "mad_sp") children.push(el("strong", { className: "implementation-note", textContent: t.sparse }));

    if (rec.state === "bench_error" || rec.state === "bench_partial") {
      const failed = rowStatus(row) === "error" ? row : items.find((e) => rowStatus(e.row) === "error")?.row;
      const firstErr = failed && errorSummary(failed);
      const errChildren = [
        el("h3", { textContent: t.errBoxTitle }),
        el("p", { className: "card-msg", textContent: t.errBoxDesc(rec.okCnt, items.length - rec.okCnt, items.length) }),
      ];
      if (firstErr) errChildren.push(el("p", { className: "card-msg", style: "margin-top:4px;font-family:var(--mono);font-size:12px", textContent: firstErr }));
      children.push(el("div", { className: "card-box card-box-err" }, ...errChildren));
    }

    if (items.length > 1) {
      const weight = 100 / items.length;
      const shapeLabels = [t.thShape, t.thBlocks, "A μs", "C μs", "A/C", t.thScoreShort, t.thCv, t.thStatus];
      const shapeRows = items.map((entry, i) => {
        const er = entry.row;
        const ea = er.implementations?.A || {};
        const ec = er.implementations?.C || {};
        const st = rowStatus(er);
        const shapeLabel = Array.isArray(er.shape) && er.shape.length ? `[${er.shape.join("×")}]` : "—";
        const sp = st === "ok" && typeof er.speedup === "number" ? `${er.speedup.toFixed(3)}×` : "—";
        const sc = shapeScores(entry);
        return el(
          "tr",
          {
            className: i === idx ? "shape-row shape-row-active" : "shape-row",
            onClick: (ev) => {
              ev.stopPropagation();
              state.activeShape[rec.api] = i;
              render();
            },
          },
          el("td", {}, el("button", {
            type: "button", className: "shape-choice", id: `shape-${rec.api}-${i}`,
            "aria-pressed": String(i === idx), textContent: shapeLabel,
          })),
          el("td", { textContent: String(er.blocks ?? "—") }),
          el("td", { textContent: fmt(ea.mean_us) }),
          el("td", { textContent: fmt(ec.mean_us) }),
          el("td", { textContent: sp }),
          el("td", { textContent: `${(weight * sc.a).toFixed(1)} / ${(weight * sc.c).toFixed(1)}` }),
          el("td", { textContent: `${pct(ea.cv)} / ${pct(ec.cv)}` }),
          el("td", {}, shapeBadge(st))
        );
      });
      shapeRows.forEach((row) => [...row.cells].forEach((cell, i) => cell.dataset.label = shapeLabels[i]));
      children.push(
        el(
          "div",
          { className: "card-box" },
          el("h3", { textContent: t.shapeMatrixTitle(items.length, weight.toFixed(2)) }),
          el(
            "table",
            { className: "stats-mini shape-table" },
            el("thead", {}, el("tr", {}, ...shapeLabels.map((textContent) => el("th", { textContent })))),
            el("tbody", {}, ...shapeRows)
          )
        )
      );
    }

    const chartBox = el(
      "div",
      { className: "card-box" },
      el(
        "h3",
        {},
        el("span", { textContent: t.chartTitle }),
        el(
          "span",
          { className: "legend" },
          el("span", {}, el("span", { className: "legend-dot", style: "background: var(--accent-a)" }), "A Ascend C"),
          el("span", {}, el("span", { className: "legend-dot", style: "background: var(--accent-c)" }), "C CCEC")
        )
      ),
      renderSampleChart(a.task_us, c.task_us)
    );

    const statsTable = el(
      "table",
      { className: "stats-mini" },
      el("thead", {}, el("tr", {}, el("th", { textContent: t.thMetric }), el("th", { textContent: "A" }), el("th", { textContent: "C" }))),
      el(
        "tbody",
        {},
        el("tr", {}, el("td", { textContent: t.mMean }), el("td", { textContent: fmt(a.mean_us) }), el("td", { textContent: fmt(c.mean_us) })),
        el("tr", {}, el("td", { textContent: t.mMedian }), el("td", { textContent: fmt(a.median_us) }), el("td", { textContent: fmt(c.median_us) })),
        el("tr", {}, el("td", { textContent: t.mStdev }), el("td", { textContent: fmt(a.stdev_us) }), el("td", { textContent: fmt(c.stdev_us) })),
        el("tr", {}, el("td", { textContent: t.mCv }), el("td", { textContent: pct(a.cv) }), el("td", { textContent: pct(c.cv) })),
        el("tr", {}, el("td", { textContent: t.mMinMax }), el("td", { textContent: `${fmt(a.min_us, 2)} / ${fmt(a.max_us, 2)}` }), el("td", { textContent: `${fmt(c.min_us, 2)} / ${fmt(c.max_us, 2)}` })),
        el("tr", {}, el("td", { textContent: t.mRaw }), el("td", { textContent: (a.task_us || []).map((v) => typeof v === "number" && Number.isFinite(v) ? v.toFixed(2) : "—").join(", ") || "—" }), el("td", { textContent: (c.task_us || []).map((v) => typeof v === "number" && Number.isFinite(v) ? v.toFixed(2) : "—").join(", ") || "—" })),
        el("tr", {}, el("td", { textContent: t.mMfu }), el("td", { textContent: `${pct(a.mfu)} / ${pct(a.mbu)}` }), el("td", { textContent: `${pct(c.mfu)} / ${pct(c.mbu)}` }))
      )
    );

    children.push(el("div", { className: "detail-grid" }, chartBox, el("div", { className: "card-box" }, el("h3", { textContent: t.statsTitle }), statsTable)));

    const metaItems = [
      [t.metaShape, Array.isArray(row.shape) ? `[${row.shape.join(", ")}]` : "—"],
      [t.metaSeed, row.seed ?? "—"],
      [t.metaBlocks, row.blocks ?? "—"],
      [t.metaFlops, row.flops ?? "—"],
      [t.metaLogBytes, row.logical_bytes ?? "—"],
      [t.metaSrcBytes, row.source_copy_bytes ?? row.logical_bytes ?? "—"],
      [t.metaProto, `${row.protocol || run.protocol || "—"} (${run.l2_effect || "unverified"})`],
      [t.metaTol, row.tolerance_tier || t.notRecorded],
      [t.absTol, row.tol_abs ?? t.notRecorded],
      [t.relTol, row.tol_rel ?? t.notRecorded],
      [t.metaModels, (row.models || []).map(modelLabel).join(" · ") || "—"],
      [t.metaHeaderRef, rec.header_ref || "—"],
      [t.metaShaA, a.trace_sha256 ? `${a.trace_sha256.slice(0, 16)}…` : "—"],
      [t.metaShaC, c.trace_sha256 ? `${c.trace_sha256.slice(0, 16)}…` : "—"],
    ];
    if (rowStatus(row) === "error") metaItems.push([t.metaErr, errorSummary(row)]);
    if (row.repro) metaItems.push([t.metaRepro, row.repro]);

    children.push(el("div", { className: "card-box" }, el("h3", { textContent: t.metaTitle }), el("div", { className: "meta-kv" }, ...metaItems.map(([k, v]) => el("div", { className: "meta-item" }, el("span", { className: "meta-k", textContent: k }), el("span", { className: "meta-v", textContent: String(v) }))))));

    if (row.code && (row.code.A || row.code.C)) {
      children.push(
        el(
          "div",
          { className: "code-grid" },
          el("div", { className: "card-box" }, el("h3", { textContent: t.codeA(row.ascendc_api || "Ascend C") }), el("pre", { className: "code-pre", textContent: row.code.A || "—" })),
          el("div", { className: "card-box" }, el("h3", { textContent: t.codeC(directTitle || "CCEC") }), el("pre", { className: "code-pre", textContent: row.code.C || "—" }))
        )
      );
    }

    if (rec.example) {
      const btn = el("button", {
        type: "button",
        className: "btn btn-sm",
        textContent: t.copyCode,
        onClick: (ev) => {
          ev.stopPropagation();
          copyText(rec.example, ev.currentTarget);
        },
      });
      children.push(el("div", { className: "card-box" }, el("h3", {}, el("span", { textContent: t.exampleTitle }), btn), el("pre", { className: "code-pre", textContent: rec.example })));
    }

    return el("div", { className: "detail-panel" }, ...children);
  };

  const renderStaticText = () => {
    const t = tr();
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    const modeBadge = document.getElementById("mode-badge");
    const mode = state.data?.mode || "snapshot";
    const isLive = mode === "live";
    modeBadge.className = isLive ? "badge badge-ok" : "badge badge-neutral";
    modeBadge.textContent = !state.data ? t.modeLoading : isLive ? t.modeLive : t.modeSnap;
    const refreshBtn = document.getElementById("refresh-btn");
    if (refreshBtn) refreshBtn.hidden = !isLive;
    const autoWrap = document.getElementById("auto-refresh")?.closest(".auto-toggle");
    if (autoWrap) autoWrap.hidden = !isLive;

    document.title = t.title;
    const zh = state.lang === "zh";
    const names = { "soc-tabs": zh ? "硬件" : "Hardware", "sort-select": zh ? "排序" : "Sort",
      "scope-switch": zh ? "范围" : "Scope", "status-bar": t.thStatus, "domain-bar": t.thDomain,
      "category-bar": t.cats.all, "search-input": t.searchPlaceholder };
    for (const [id, label] of Object.entries(names)) document.getElementById(id).setAttribute("aria-label", label);
    document.querySelector(".lang-switch").setAttribute("aria-label", zh ? "语言" : "Language");
    document.getElementById("brand-subtitle").textContent = t.subtitle;
    document.getElementById("refresh-btn").textContent = t.refresh;
    document.getElementById("auto-refresh-label").textContent = t.autoRefresh;
    document.getElementById("label-env").textContent = t.labelEnv;
    document.getElementById("label-progress").textContent = t.labelProgress;
    document.getElementById("label-h2h").textContent = t.labelH2h;
    document.getElementById("label-protocol").textContent = t.labelProtocol;
    const search = document.getElementById("search-input");
    search.placeholder = t.searchPlaceholder;
    if (search.value !== state.query) search.value = state.query;
    document.getElementById("notes-title").textContent = t.notesTitle;
    document.getElementById("empty-state-text").textContent = t.emptyText;
    document.getElementById("footer-left").textContent = t.footerLeft;
    document.getElementById("footer-meta").textContent = t.footerMeta;

    const disc = document.getElementById("disclaimer");
    disc.replaceChildren(el("strong", { textContent: t.disclaimerStrong }), t.disclaimerBody);

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === state.lang));
      btn.classList.toggle("lang-btn-active", btn.dataset.lang === state.lang);
    });

    const sel = document.getElementById("sort-select");
    sel.replaceChildren();
    Object.entries(t.sorts).forEach(([k, label]) => {
      const opt = el("option", { value: k, textContent: label });
      if (state.sort === k) opt.selected = true;
      sel.appendChild(opt);
    });
  };

  const renderSocTabs = () => {
    const t = tr();
    const nav = document.getElementById("soc-tabs");
    nav.replaceChildren();
    SOC_TABS.forEach((tab, index) => {
      const active = state.soc === tab.id;
      let pill;
      if (tab.comingSoon) {
        pill = el("span", { className: "soc-tab-pill soc-tab-pill-soon", textContent: t.soonBadge });
      } else {
        const { records } = buildRecordsForSoc(tab.id);
        const measuredCnt = records.filter((r) => isMeasuredState(r.state)).length;
        pill = el("span", { className: "soc-tab-pill", textContent: t.tabCount(measuredCnt, records.length) });
      }
      const cls = ["soc-tab"];
      if (active) cls.push("soc-tab-active");
      if (tab.comingSoon) cls.push("soc-tab-soon");
      nav.appendChild(
        el(
          "button",
          {
            type: "button",
            role: "tab",
            id: "tab-" + tab.short,
            tabindex: active ? 0 : -1,
            "aria-controls": tab.comingSoon ? "panel-" + tab.short : "soc-content",
            onKeydown: (ev) => {
              const count = SOC_TABS.length;
              const target = { ArrowLeft: (index + count - 1) % count, ArrowRight: (index + 1) % count,
                Home: 0, End: count - 1 }[ev.key];
              if (!Number.isInteger(target)) return;
              ev.preventDefault();
              const button = nav.children[target];
              button.focus();
              button.click();
            },
            "aria-selected": active ? "true" : "false",
            className: cls.join(" "),
            onClick: () => {
              state.soc = tab.id;
              state.page = 1;
              state.expanded.clear();
              render();
            },
          },
          el("span", { textContent: tab.short }),
          pill
        )
      );
    });
  };

  const renderComingSoon = (tab) => {
    const t = tr();
    const box = document.getElementById("panel-" + tab.short);
    for (const panel of document.querySelectorAll("#coming-soon > section")) panel.hidden = panel !== box;
    box.replaceChildren(
      el("div", { className: "coming-soon-badge", textContent: t.soonBadge }),
      el("h2", { textContent: tab.label }),
      el("p", { textContent: t.soonDesc(tab.label) }),
      el(
        "div",
        { className: "coming-soon-grid" },
        el("div", { className: "coming-soon-card" }, el("span", { textContent: t.soonCard1K }), el("strong", { textContent: tab.label })),
        el("div", { className: "coming-soon-card" }, el("span", { textContent: t.soonCard2K }), el("strong", { textContent: t.soonCard2V })),
        el("div", { className: "coming-soon-card" }, el("span", { textContent: t.soonCard3K }), el("strong", { textContent: t.soonCard3V }))
      )
    );
  };

  const renderSummary = (runs, records) => {
    const t = tr();
    const okApis = records.filter((r) => r.state === "bench_ok").length;
    const partApis = records.filter((r) => r.state === "bench_partial").length;
    const errApis = records.filter((r) => r.state === "bench_error").length;
    const availApis = records.filter((r) => r.state === "available").length;
    const unsupApis = records.filter((r) => r.state === "unsupported" || r.state === "removed").length;
    const unmeasApis = records.filter((r) => r.state === "unmeasured" || r.state === "pending").length;
    const measuredCnt = okApis + partApis + errApis;
    const pubCnt = measuredCnt + availApis + unsupApis + unmeasApis;
    const covDen = Math.max(1, pubCnt);

    const canns = [...new Set(runs.map((r) => r.cann).filter(Boolean))];
    const protos = [...new Set(runs.map((r) => r.protocol).filter(Boolean))];
    const l2s = [...new Set(runs.map((r) => r.l2_effect || "unverified"))];
    const peaks = [...new Set(runs.map((r) => r.peaks === "unverified" ? t.peaksUnverified : r.peaks || "—"))].join(" / ");
    const variantRows = records.flatMap((r) => r.items).filter(({ row }) => implementationKind(row));

    let cWin = 0;
    let eqCnt = 0;
    let aWin = 0;
    const meds = [];
    records.forEach((r) => {
      if (!isMeasuredState(r.state) || typeof r.ratioMed !== "number") return;
      meds.push(r.ratioMed);
      if (r.ratioMed > 1.05) cWin++;
      else if (r.ratioMed < 0.95) aWin++;
      else eqCnt++;
    });
    const h2hDen = Math.max(1, cWin + eqCnt + aWin);
    const medAll = median(meds);

    document.getElementById("stat-env").textContent = (SOC_TABS.find((x) => x.id === state.soc) || {}).label || state.soc;
    document.getElementById("stat-build").textContent = t.envBuildMeta(canns.join(" / ") || "—");
    document.getElementById("stat-progress").textContent = t.covText(measuredCnt, availApis, pubCnt);
    document.getElementById("stat-samples").textContent = t.covMeta(okApis, availApis, partApis + errApis, unsupApis, unmeasApis);
    document.getElementById("stat-h2h").textContent = t.h2hText(cWin, eqCnt, aWin);
    document.getElementById("stat-h2h-meta").textContent = t.h2hMeta(medAll ? `${medAll.toFixed(3)}×` : "—");
    document.getElementById("stat-protocol").textContent = protos.join(" / ") || "—";
    document.getElementById("stat-l2").textContent = t.l2Meta(l2s.join(" / "), peaks, state.data?.generated_at || "—");

    document.getElementById("cov-bar").replaceChildren(
      el("div", { className: "cov-seg-ok", style: `width:${(okApis / covDen) * 100}%` }),
      el("div", { className: "cov-seg-avail", style: `width:${(availApis / covDen) * 100}%` }),
      el("div", { className: "cov-seg-issue", style: `width:${((partApis + errApis) / covDen) * 100}%` }),
      el("div", { className: "cov-seg-unsup", style: `width:${(unsupApis / covDen) * 100}%` }),
      el("div", { className: "cov-seg-unmeas", style: `width:${(unmeasApis / covDen) * 100}%` })
    );

    document.getElementById("h2h-bar").replaceChildren(
      el("div", { className: "h2h-seg-c", style: `width:${(cWin / h2hDen) * 100}%` }),
      el("div", { className: "h2h-seg-eq", style: `width:${(eqCnt / h2hDen) * 100}%` }),
      el("div", { className: "h2h-seg-a", style: `width:${(aWin / h2hDen) * 100}%` })
    );

    const notesPanel = document.getElementById("run-notes");
    const notesList = document.getElementById("notes-list");
    notesList.replaceChildren();
    const socLabel = (SOC_TABS.find((x) => x.id === state.soc) || {}).label || state.soc;
    t.notesDefault(socLabel).forEach((n) => notesList.appendChild(el("li", { textContent: n })));
    if (variantRows.length) {
      const counts = ["alternate", "composite"].map((key) =>
        t[key] + " × " + variantRows.filter(({ row }) => implementationKind(row) === key).length);
      const label = state.lang === "zh" ? "上述统计包含的特殊实现形状数" : "Workload shapes included in the totals";
      notesList.appendChild(el("li", { textContent: [label, ...counts].join(" · ") }));
    }
    notesPanel.hidden = false;
  };

  const renderThead = () => {
    const t = tr();
    const thead = document.getElementById("results-thead");
    thead.replaceChildren();
    const cols = [
      { label: t.thOp, cls: "", sort: "api_asc" },
      { label: t.thDomain, cls: "", sort: null },
      { label: t.thA, cls: "", sort: null },
      { label: t.thRatio, cls: "num", sort: "ratio_desc" },
      { label: t.thMeanPair, cls: "num", sort: null },
      { label: t.thScore, cls: "num", sort: "score_desc" },
      { label: t.thStatus, cls: "", sort: "status" },
    ];
    const rowEl = el("tr");
    cols.forEach((col) => {
      const th = el("th", { className: col.sort ? `${col.cls} sortable`.trim() : col.cls });
      th.scope = "col";
      if (!col.sort) th.textContent = col.label;
      else {
        const sort = state.sort === "default" ? "ratio_desc" : state.sort;
        const active = sort === col.sort || (col.sort === "ratio_desc" && sort === "ratio_asc");
        const direction = sort === "status" ? "other" : sort.endsWith("_asc") ? "ascending" : "descending";
        if (active) th.setAttribute("aria-sort", direction);
        const ind = !active ? "⇅" : direction === "ascending" ? "▲" : direction === "descending" ? "▼" : "●";
        th.appendChild(el("button", { type: "button", className: "sort-btn", id: "sort-" + col.sort },
          col.label, el("span", { className: "sort-ind", "aria-hidden": "true", textContent: ind })));
        th.addEventListener("click", () => {
          if (col.sort === "ratio_desc") {
            state.sort = sort === "ratio_desc" ? "ratio_asc" : "ratio_desc";
          } else {
            state.sort = col.sort;
          }
          state.page = 1;
          render();
        });
      }
      rowEl.appendChild(th);
    });
    thead.appendChild(rowEl);
  };

  const inScope = (rec) => {
    if (state.scope === "measured") return isMeasuredState(rec.state);
    if (state.scope === "public") return rec.state !== "internal";
    return true;
  };

  const matchesQuery = (rec, q) => !q || rec.searchHay.includes(q);

  const renderScopeBar = (records) => {
    const t = tr();
    const wrap = document.getElementById("scope-switch");
    wrap.replaceChildren();
    const cMeasured = records.filter((r) => isMeasuredState(r.state)).length;
    const cPublic = records.filter((r) => r.state !== "internal").length;
    const items = [
      ["measured", `${t.scopes.measured} (${cMeasured})`],
      ["public", `${t.scopes.public} (${cPublic})`],
      ["all", `${t.scopes.all} (${records.length})`],
    ];
    items.forEach(([key, label]) => {
      wrap.appendChild(
        el("button", {
          type: "button",
          id: "filter-scope-" + key,
          "aria-pressed": String(state.scope === key),
          className: state.scope === key ? "scope-btn scope-btn-active" : "scope-btn",
          textContent: label,
          onClick: () => {
            state.scope = key;
            state.status = "all";
            state.page = 1;
            render();
          },
        })
      );
    });
  };

  const renderStatusAndCategoryBars = (scopedRecords) => {
    const t = tr();
    const q = state.query.trim().toLowerCase();
    const qFiltered = scopedRecords.filter((r) => matchesQuery(r, q));

    const stCounts = { all: 0 };
    qFiltered.forEach((r) => {
      if (state.domain !== "all" && r.domain !== state.domain) return;
      if (state.category !== "all" && r.category !== state.category) return;
      stCounts.all++;
      stCounts[r.filterState] = (stCounts[r.filterState] || 0) + 1;
    });

    const statusBar = document.getElementById("status-bar");
    statusBar.replaceChildren();
    STATUS_ORDER.forEach((st) => {
      if (st !== "all" && !stCounts[st] && state.status !== st) return;
      if (state.scope === "measured" && (st === "available" || st === "unsupported" || st === "unmeasured" || st === "internal")) return;
      if (state.scope === "public" && st === "internal") return;
      statusBar.appendChild(
        el("button", {
          type: "button",
          id: "filter-status-" + st,
          "aria-pressed": String(state.status === st),
          className: state.status === st ? "chip chip-active" : "chip",
          textContent: `${t.statuses[st]} (${stCounts[st] || 0})`,
          onClick: () => {
            state.status = st;
            state.page = 1;
            render();
          },
        })
      );
    });

    const domCounts = { all: 0 };
    qFiltered.forEach((r) => {
      if (state.status !== "all" && r.filterState !== state.status) return;
      domCounts.all++;
      domCounts[r.domain] = (domCounts[r.domain] || 0) + 1;
    });

    const domBar = document.getElementById("domain-bar");
    domBar.replaceChildren();
    DOMAIN_ORDER.forEach((dom) => {
      if (dom !== "all" && !domCounts[dom] && state.domain !== dom) return;
      domBar.appendChild(
        el("button", {
          type: "button",
          id: "filter-domain-" + dom,
          "aria-pressed": String(state.domain === dom),
          className: state.domain === dom ? "chip domain-chip-active" : "chip",
          textContent: `${t.domains[dom]} (${domCounts[dom] || 0})`,
          onClick: () => {
            state.domain = dom;
            state.category = "all";
            state.page = 1;
            render();
          },
        })
      );
    });

    const catBar = document.getElementById("category-bar");
    catBar.replaceChildren();
    if (state.domain !== "all") {
      const catCounts = { all: 0 };
      qFiltered.forEach((r) => {
        if (state.status !== "all" && r.filterState !== state.status) return;
        if (r.domain !== state.domain) return;
        catCounts.all++;
        catCounts[r.category] = (catCounts[r.category] || 0) + 1;
      });
      const order = ["all", ...(DOMAIN_CATS[state.domain] || [])];
      order.forEach((cat) => {
        if (cat !== "all" && !catCounts[cat] && state.category !== cat) return;
        catBar.appendChild(
          el("button", {
            type: "button",
            id: "filter-category-" + cat,
            "aria-pressed": String(state.category === cat),
            className: state.category === cat ? "chip cat-chip-active" : "chip",
            textContent: `${t.cats[cat] || cat} (${catCounts[cat] || 0})`,
            onClick: () => {
              state.category = cat;
              state.page = 1;
              render();
            },
          })
        );
      });
    }
  };

  const stateRank = (st) => {
    if (st === "bench_ok") return 0;
    if (st === "bench_partial") return 1;
    if (st === "bench_error") return 2;
    if (st === "available") return 3;
    if (st === "unsupported" || st === "removed") return 4;
    if (st === "unmeasured" || st === "pending") return 5;
    return 6;
  };

  const sortRecords = (recs) => {
    const out = [...recs];
    const cmpRatio = (x, y, dir) => {
      const xm = isMeasuredState(x.state) && typeof x.ratioMed === "number";
      const ym = isMeasuredState(y.state) && typeof y.ratioMed === "number";
      if (xm && !ym) return -1;
      if (!xm && ym) return 1;
      if (!xm && !ym) {
        const sr = stateRank(x.state) - stateRank(y.state);
        return sr !== 0 ? sr : x.api.localeCompare(y.api);
      }
      return (x.ratioMed - y.ratioMed) * dir;
    };
    out.sort((x, y) => {
      if (state.sort === "api_asc") return x.api.localeCompare(y.api);
      if (state.sort === "status") {
        const sr = stateRank(x.state) - stateRank(y.state);
        return sr !== 0 ? sr : x.api.localeCompare(y.api);
      }
      if (state.sort === "ratio_asc") return cmpRatio(x, y, 1);
      if (state.sort === "score_desc") {
        const xs = x.sc ? x.sc.c : -1;
        const ys = y.sc ? y.sc.c : -1;
        if (xs !== ys) return ys - xs;
        return x.api.localeCompare(y.api);
      }
      return cmpRatio(x, y, -1);
    });
    return out;
  };

  const renderPager = (containerId, total, totalPages, startIdx, endIdx) => {
    const t = tr();
    const wrap = document.getElementById(containerId);
    wrap.replaceChildren();
    if (total === 0) {
      wrap.appendChild(el("span", { className: "pager-info", textContent: t.pagerZero }));
      return;
    }

    const info = el("span", { className: "pager-info", textContent: t.pagerRange(startIdx + 1, endIdx, total) });

    const nav = el("div", { className: "pager-nav" });
    const goBtn = (label, targetPage, disabled, active) =>
      el("button", {
        type: "button",
        id: containerId + "-page-" + label,
        "aria-current": active ? "page" : undefined,
        "aria-label": t.pagerNames[label],
        className: active ? "page-btn page-btn-active" : "page-btn",
        disabled,
        textContent: label,
        onClick: () => {
          state.page = Math.max(1, Math.min(totalPages, targetPage));
          render();
          if (containerId === "pager-bottom") {
            document.querySelector(".table-wrap")?.scrollIntoView({ block: "start" });
          }
        },
      });

    nav.appendChild(goBtn("«", 1, state.page <= 1, false));
    nav.appendChild(goBtn("‹", state.page - 1, state.page <= 1, false));

    const pages = new Set([1, totalPages, state.page - 1, state.page, state.page + 1]);
    const sorted = [...pages].filter((p) => p >= 1 && p <= totalPages).sort((a, b) => a - b);
    sorted.forEach((p, idx) => {
      if (idx > 0 && p - sorted[idx - 1] > 1) {
        nav.appendChild(el("span", { className: "page-ellipsis", textContent: "…" }));
      }
      nav.appendChild(goBtn(String(p), p, false, p === state.page));
    });

    nav.appendChild(goBtn("›", state.page + 1, state.page >= totalPages, false));
    nav.appendChild(goBtn("»", totalPages, state.page >= totalPages, false));

    const right = el("div", { className: "pager-right" });
    const szLabel = el("span", { textContent: t.pagerSize });
    const szSelect = el("select", {
      id: containerId + "-size",
      className: "page-size-select",
      "aria-label": t.pagerSize,
      onChange: (ev) => {
        state.pageSize = Number(ev.target.value) || 50;
        writeStorage("ccec_atlas_page_size", state.pageSize);
        state.page = 1;
        render();
      },
    });
    PAGE_SIZES.forEach((sz) => {
      const opt = el("option", { value: sz, textContent: String(sz) });
      if (state.pageSize === sz) opt.selected = true;
      szSelect.appendChild(opt);
    });
    right.appendChild(szLabel);
    right.appendChild(szSelect);

    if (totalPages > 1) {
      const jumpInput = el("input", {
        type: "number",
        min: 1,
        max: totalPages,
        id: containerId + "-jump",
        className: "page-jump-input",
        "aria-label": t.pagerJump,
        placeholder: String(state.page),
        onKeydown: (ev) => {
          if (ev.key === "Enter") {
            const v = Number(ev.target.value);
            if (Number.isInteger(v) && v >= 1 && v <= totalPages) {
              state.page = v;
              render();
              if (containerId === "pager-bottom") document.querySelector(".table-wrap").scrollIntoView();
            }
          }
        },
      });
      right.appendChild(el("span", { textContent: t.pagerJump }));
      right.appendChild(jumpInput);
      if (t.pagerPageUnit) right.appendChild(el("span", { textContent: t.pagerPageUnit }));
    }

    wrap.appendChild(info);
    wrap.appendChild(nav);
    wrap.appendChild(right);
  };

  const render = () => {
    const focused = document.activeElement;
    const id = focused?.id;
    renderView();
    if (id && !focused.isConnected) document.getElementById(id)?.focus({ preventScroll: true });
  };

  const renderView = () => {
    renderStaticText();
    renderSocTabs();
    const activeTab = SOC_TABS.find((x) => x.id === state.soc) || SOC_TABS[0];
    const soonBox = document.getElementById("coming-soon");
    const contentBox = document.getElementById("soc-content");

    if (activeTab.comingSoon) {
      contentBox.hidden = true;
      soonBox.hidden = false;
      renderComingSoon(activeTab);
      syncHash();
      return;
    }

    soonBox.hidden = true;
    contentBox.hidden = false;
    renderThead();

    const { runs, records } = buildRecordsForSoc(state.soc);
    renderSummary(runs, records);
    renderScopeBar(records);

    const scoped = records.filter(inScope);
    renderStatusAndCategoryBars(scoped);

    const t = tr();
    const q = state.query.trim().toLowerCase();
    const filtered = sortRecords(
      scoped.filter((r) => {
        if (state.status !== "all" && r.filterState !== state.status) return false;
        if (state.domain !== "all" && r.domain !== state.domain) return false;
        if (state.category !== "all" && r.category !== state.category) return false;
        return matchesQuery(r, q);
      })
    );

    const focusApi = state.pendingFocusApi;
    if (focusApi) {
      const fIdx = filtered.findIndex((r) => r.api === state.pendingFocusApi);
      if (fIdx >= 0) {
        state.page = Math.floor(fIdx / state.pageSize) + 1;
      }
      state.pendingFocusApi = null;
    }

    const totalPts = filtered.reduce((acc, r) => acc + r.items.length, 0);
    document.getElementById("result-count").textContent = t.resultCount(filtered.length, scoped.length, totalPts);
    document.getElementById("empty-state").hidden = filtered.length > 0;

    const totalPages = Math.max(1, Math.ceil(filtered.length / state.pageSize));
    if (state.page > totalPages) state.page = totalPages;
    const startIdx = (state.page - 1) * state.pageSize;
    const endIdx = Math.min(filtered.length, startIdx + state.pageSize);
    const pageRows = filtered.slice(startIdx, endIdx);

    renderPager("pager-top", filtered.length, totalPages, startIdx, endIdx);
    renderPager("pager-bottom", filtered.length, totalPages, startIdx, endIdx);

    const tbody = document.getElementById("results-tbody");
    tbody.replaceChildren();

    const rangeText = (vals, digits = 3, suffix = "") => {
      if (!vals.length) return "—";
      const lo = Math.min(...vals);
      const hi = Math.max(...vals);
      if (vals.length === 1 || Math.abs(hi - lo) < 1e-9) return `${lo.toFixed(digits)}${suffix}`;
      return `${lo.toFixed(digits)}–${hi.toFixed(digits)}${suffix}`;
    };

    pageRows.forEach((rec) => {
      const isOpen = state.expanded.has(rec.api);
      const measured = isMeasuredState(rec.state);
      const trCls = ["op-row"];
      if (isOpen) trCls.push("op-row-expanded");
      if (!measured) trCls.push("op-row-muted");

      const subParts = [el("span", { className: "cat-tag", textContent: t.cats[rec.category] || rec.category })];
      if (rec.items.length) subParts.push(el("span", { textContent: t.shapesLabel(rec.items.length) }));
      else if (rec.alias_of) subParts.push(el("span", { textContent: t.aliasPrefix(rec.alias_of) }));
      else if (rec.replace_with) subParts.push(el("span", { textContent: t.aliasPrefix(rec.replace_with) }));

      const variants = new Set(rec.items.map(({ row }) => implementationKind(row)).filter(Boolean));
      if (rec.api === "mad_sp" && measured) variants.add("sparse");
      variants.forEach((key) => subParts.push(el("span", { className: "badge badge-warn", textContent: t[key] })));

      const ascNode = rec.ascendc_api
        ? el("span", { className: rec.ascendc_is_measured ? "api-tag api-a" : "api-tag api-a-hint", textContent: rec.ascendc_api })
        : el("span", { style: "color:var(--text-subtle)", textContent: "—" });

      const rowNodes = [
        el("td", {}, el("button", {
          type: "button", className: "op-name", id: "op-" + rec.api,
          "aria-expanded": String(isOpen), "aria-controls": isOpen ? "detail-" + rec.api : null,
        }, el("span", { className: "op-caret", "aria-hidden": "true", textContent: isOpen ? "▾" : "▸" }), el("span", { textContent: rec.api })), el("div", { className: "op-sub" }, ...subParts)),
        el("td", {}, domainTag(rec.domain)),
        el("td", {}, ascNode),
      ];

      if (measured) {
        const ratioCls = typeof rec.ratioMed !== "number"
          ? "ratio-pill ratio-eq"
          : rec.ratioMed > 1.05
            ? "ratio-pill ratio-c"
            : rec.ratioMed < 0.95
              ? "ratio-pill ratio-a"
              : "ratio-pill ratio-eq";
        const sc = rec.sc || { a: 0, c: 0 };
        const scoreCell = el(
          "div",
          { className: "score-cell", title: t.scoreTip(rec.items.length) },
          el("span", { textContent: `${sc.a.toFixed(1)} / ${sc.c.toFixed(1)}` }),
          el("div", { className: "score-bar" }, el("div", { className: "score-bar-a", style: `width:${(sc.a / 2).toFixed(1)}%` }), el("div", { className: "score-bar-c", style: `width:${(sc.c / 2).toFixed(1)}%` }))
        );
        const meanPair = rec.medA !== null || rec.medC !== null ? `${fmt(rec.medA, 2)} / ${fmt(rec.medC, 2)}` : "—";
        rowNodes.push(
          el("td", { className: "num" }, el("span", { className: ratioCls, textContent: rangeText(rec.sps, 3, "×") })),
          el("td", { className: "num", textContent: meanPair }),
          el("td", { className: "num" }, scoreCell)
        );
      } else {
        let noteText = "";
        let noteCls = "status-note-cell";
        let noteChild = null;
        if (rec.state === "unsupported") {
          noteText = t.noteUnsupported(supportReason(rec));
          noteCls += " status-note-cell-unsup";
        } else if (rec.state === "removed") {
          noteCls += " status-note-cell-unsup";
          noteChild = rec.replace_with
            ? el("span", {}, document.createTextNode(state.lang === "zh" ? "CANN 9.2.5 已移除，建议改用 " : "Removed in CANN 9.2.5; use "), makeApiLink(rec.replace_with))
            : document.createTextNode(t.noteRemoved(""));
        } else if (rec.state === "available") {
          noteText = t.noteAvailable;
        } else if (rec.state === "internal") {
          noteChild = rec.alias_of
            ? el("span", {}, document.createTextNode(state.lang === "zh" ? "内部别名 · 对应公开接口 " : "Internal alias · see "), makeApiLink(rec.alias_of))
            : document.createTextNode(t.noteInternal(""));
        } else {
          noteText = t.noteUnmeasured(t.sources[rec.source] || rec.source, t.domains[rec.domain] || rec.domain);
        }
        rowNodes.push(el("td", { colSpan: 3, className: noteCls }, noteChild || document.createTextNode(noteText)));
      }

      const labels = [null, t.thDomain, t.thA, t.thRatio, t.thMeanPair, t.thScore];
      rowNodes.forEach((cell, i) => {
        if (i && cell.colSpan === 1) cell.dataset.label = labels[i];
      });
      rowNodes.push(el("td", {}, statusBadge(rec)));

      tbody.appendChild(
        el(
          "tr",
          {
            className: trCls.join(" "),
            "data-api": rec.api,
            onClick: () => {
              if (state.expanded.has(rec.api)) state.expanded.delete(rec.api);
              else state.expanded.add(rec.api);
              render();
            },
          },
          ...rowNodes
        )
      );

      if (isOpen) {
        tbody.appendChild(el("tr", { className: "detail-row", id: "detail-" + rec.api }, el("td", { colSpan: 7 }, renderDetailPanel(rec))));
      }
    });

    syncHash();
    if (focusApi) {
      const row = [...tbody.rows].find((r) => r.dataset.api === focusApi);
      row?.querySelector(".op-name")?.focus({ preventScroll: true });
      row?.scrollIntoView({ block: "start" });
    }
  };

  const loadData = async () => {
    const t = tr();
    const banner = document.getElementById("error-banner");
    try {
      const resp = await fetch("./data.json?v=20261227d", { cache: state.data?.mode === "live" ? "no-store" : "default" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const json = await resp.json();
      if (!json || !Array.isArray(json.runs)) {
        throw new Error(t.missingRuns);
      }
      state.data = json;
      banner.hidden = true;
      render();
    } catch (err) {
      banner.textContent = t.loadErr(err.message);
      banner.hidden = false;
    }
  };

  document.getElementById("search-input").addEventListener("input", (e) => {
    state.query = e.target.value;
    state.page = 1;
    render();
  });

  document.getElementById("sort-select").addEventListener("change", (e) => {
    state.sort = e.target.value;
    state.page = 1;
    render();
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lang = btn.dataset.lang === "en" ? "en" : "zh";
      writeStorage("ccec_atlas_lang", state.lang);
      render();
    });
  });

  document.getElementById("refresh-btn").addEventListener("click", loadData);

  document.getElementById("auto-refresh").addEventListener("change", (e) => {
    if (state.timer) {
      clearInterval(state.timer);
      state.timer = null;
    }
    if (e.target.checked) {
      state.timer = setInterval(loadData, 10000);
    }
  });

  window.addEventListener("hashchange", () => {
    Object.assign(state, { soc: SOC_TABS[0].id, scope: "measured", status: "all", domain: "all",
      category: "all", sort: "default", query: "", page: 1, pendingFocusApi: null });
    state.expanded.clear();
    parseHash();
    if (state.data) render();
  });

  parseHash();
  document.getElementById("mode-badge").textContent = tr().modeLoading;
  renderStaticText();
  renderSocTabs();
  loadData();
})();
