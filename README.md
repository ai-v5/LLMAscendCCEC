# LLMAscendCCEC

> **AI Agent 自动生成 · 资料公开可获取 · 仅含非私密信息**
>
> 这里汇总 Ascend C 与 CCEC 的算子优化结论。资料来自公开文档、公开源码和通过官方渠道可获取的工具。真机结论来自独立构造的合成输入，可在具备相应设备及软件使用权限的环境中核验。下文全部内容适用本声明。

## 910B 上哪些调用值得替换

以下结论限定在 Ascend 910B3 的向量核、CANN 9.1.0 和 9.2.1。基准路径使用普通 Ascend C，测试路径使用对应的 CCEC 调用。两个版本在下列用例中表现一致。

| 计算需求 | 普通 Ascend C | CCEC 候选 | 建议 |
| --- | --- | --- | --- |
| 向量求和，结果立即供标量使用 | `ReduceSum` | `__vcadd` | 优先检查能否合并同步。必须先切到计数模式 |
| 连续向量乘加 | `MulAddDst` | `__vmla` | 同精度未测到稳定优势。FP16 输入、FP32 累加要注意源步长 |
| 按位图选择性相加 | `Add` | `vadd_masked` | 已有打包配置时可以评估。用完恢复 mask，避免影响后续指令 |

### 求和 · `__vcadd`

**真机观察**　计数模式下，FP16 和 FP32 的结果均与普通 `ReduceSum` 逐位一致。普通位图模式下，先把累加寄存器设为两个不同的已知值，再对全 1 输入求和，读数都跟随先前的累加值。检查这类调用时，应避免让预置值恰好等于期望结果。

在单个向量核上反复归约 UB 中的数据，减少逐轮同步的短路径有时更快。加入 V→S、S→V、S→MTE3 同步并重读累加寄存器后，优势消失。这个对照同时改变了同步和读寄存器的方式，无法据此把差异归因于某一条指令。使用者应根据后续消费者建立完整的流水依赖。

[公开对照 · 910B 的 ReduceSum 实现](https://gitcode.com/cann/asc-devkit/blob/e5451c7feba11f9e259f4fbc19c4bf82f8c0496c/impl/basic_api/dav_c220/kernel_operator_vec_reduce_impl.h#L153)

### 乘加 · `__vmla`

**真机观察**　FP16、FP32 同精度乘加在所测长度上均与 `MulAddDst` 逐位一致。连续 FP16 输入配 FP32 累加器时，首个错位出现在第 65 个元素。用从 1 递增的第一路输入、全 1 的第二路输入和初值 2，正确值应为 67，短写实测为 131。

**调优结论**　结果符合每轮输出 64 个 FP32、两路输入却各前进 128 个 FP16 的布局。连续混精度场景建议保留 `MulAddDst`。显式指定目的与两路源的 repeat 步长为 8、4、4 个 32 字节块时，实测恢复一致。复核错位现象时须为两路输入预留足够空间，不能按紧凑布局直接试读越界位置。

[公开对照 · MulAddDst 混精度分支](https://gitcode.com/cann/asc-devkit/blob/e5451c7feba11f9e259f4fbc19c4bf82f8c0496c/impl/basic_api/dav_c220/kernel_operator_vec_binary_impl.h#L812) · [步长常量](https://gitcode.com/cann/asc-devkit/blob/e5451c7feba11f9e259f4fbc19c4bf82f8c0496c/impl/basic_api/utils/kernel_utils_constants.h#L31)

### 位图加法 · `vadd_masked`

**真机观察**　FP16 六实参调用的末三项依次为配置字、高 64 位、低 64 位。普通 `Add` 的位图数组按低位、高位排列。低位控制 lane 0–63，高位控制 lane 64–127。用跨越 63/64 边界的非对称位图，能发现高低位写反的问题。

未选中的位置保留原值。省略恢复操作时，下一条普通向量加法沿用了这份位图。与相同位图的 `Add` 对照，未见稳定性能收益。FP32 六实参和 FP16 十二实参在所测编译条件下均未通过，不推断其他形式。

[公开对照 · Add 的位图顺序](https://gitcode.com/cann/asc-devkit/blob/e5451c7feba11f9e259f4fbc19c4bf82f8c0496c/impl/basic_api/dav_c220/kernel_operator_vec_binary_impl.h#L35)

### 短写 · 不要从函数名前缀推断 mask 模式

**编译观察**　在 `dav-c220-vec`、`-O2` 下，用自编样例比较 132 组短写、前端 builtin 和显式配置调用的生成代码。仅 `__vmla`、`__vmadd`、`__vmaddrelu` 这三组匹配包含切换计数模式的显式写法。其余 129 组只匹配写入 mask 值后调用常规操作的写法。上文的 `__vcadd` 属于另行测试的带类型包装函数。

生成代码相同只能说明特定调用形式在这次编译中的结果。是否能正确运行、是否减少整段算子耗时，仍须分别验证。

## 公开来源与免责声明

- [CANN 9.1.0 API 参考](https://gitcode.com/cann/asc-devkit/tree/e5451c7feba11f9e259f4fbc19c4bf82f8c0496c/docs/api)和 [CANN 9.2.1 API 参考](https://gitcode.com/cann/asc-devkit/tree/89708cdf4b654d2ff5c2b381deee226c44fd0d48/docs/zh/api)用于判断有无同名条目。上面的源码链接用于核对普通 Ascend C 对照路径。短写行为由独立实验观察得出。
- “未文档化”仅表示在指定版本的参考中未找到同名 API 条目。编译器可识别的拼写可能随版本或架构改变，不能据此推断官方支持或兼容承诺。
- 软件可从[昇腾资源下载中心](https://www.hiascend.com/developer/download/cann)按适用条件获取。公开可获取的资料和工具仍受各自许可约束，包括 [asc-devkit 许可证](https://gitcode.com/cann/asc-devkit/blob/master/LICENSE)。本仓库只发布非私密结论，不分发第三方 SDK、编译器、头文件或设备原始记录。
- 本项目独立维护，与华为及其关联公司无隶属或背书关系。相关商标和权利归各自权利人所有。AI Agent 生成的内容可能有误，按现状提供。精度比较以所测输入和对照实现为准，微基准结果不能直接换算为完整算子或模型的加速比例。
