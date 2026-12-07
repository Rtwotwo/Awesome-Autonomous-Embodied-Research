# Public Benchmark Results and Paper Registry

核验日期：2026-12-07。RoboDojo 82 条仿真 / 14 条真机；RoboTwin 39 条；LIBERO 社区汇总 31 条，其中 4 条已对照原文表格。

**来源层级。** RoboDojo、RoboTwin 是官方数据快照，不代表本仓库复现。LIBERO 官方项目不提供本次所用持续模型总榜；社区汇总仅用于发现论文。原文已核对、社区待核验、数字冲突分别标记。

**可比性。** 仿真/真机、Agent/策略、单任务/共同训练、RGB/RGB-D、额外目标图像和触觉回放分组。RoboDojo Score 与 SR 分别保留；Agent 均值不含 Open。LIBERO 四套、三套、Long 单套及 LIBERO-Plus 不混排。不重新制造跨协议总排名。

## ROBODOJO

### sim · Agent · official exception

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| GO-3 Nano Preview | [61.95 Score / 56.71% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| EmbodiedEvo | [43.4 Score / 36.38% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| PhysicalRSI | [38.12 Score / 33% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| HexaShell-Preview | [51.98 Score / 44.75% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| PyRUA-Lean | [53.93 Score / 48.37% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| Q0-Preview | [73.2 Score / 67.34% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| SOLVE | [79.5 Score / 74.96% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| Agent-as-Policy | [63.46 Score / 54.42% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| SenseNova-RoboRSI | [57.1 Score / 49.17% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| JoyAI-VL | [48.67 Score / 41.21% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| Mibot-RUA | [83.94 Score / 79.33% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| HexaShell | [89.8 Score / 87.52% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| BennuFork | [80.09 Score / 73.38% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| ME_Brain_RSI | [77.15 Score / 68.71% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| PyRUA-REAL | [81.41 Score / 76.75% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot; 官方标星：有额外程序、信息或任务经验等协议例外，详见原榜审计。 Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |

### sim · Policy

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| WALL-OSS-1.0-lite | [42.59 Score / 34.97% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| VPP2 | [39.26 Score / 32.26% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [VPP2](https://arxiv.org/abs/2610.10270) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Awomo-0.5 | [35.34 Score / 29.64% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Awomo-0.5](https://awomo-westlakedi.github.io/Awomo-0.5-page/assets/awomo-0.5-report.pdf) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Simate-beta | [33.95 Score / 27.96% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Rex-M1 Preview | [33.79 Score / 27.44% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| VPP2-Preview | [31.4 Score / 25.62% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [VPP2](https://arxiv.org/abs/2610.10270)（系列参考） | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| InternW0-Δ | [30.77 Score / 23.91% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [InternW0-Δ](https://arxiv.org/abs/2609.31394) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Liber-0 Preview | [30.74 Score / 25.52% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Liber-0 Lite | [29.24 Score / 24.23% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| DM0.5 | [24.9 Score / 19.34% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| ME-Brain-1.0 | [21.67 Score / 15.99% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [ME-Brain-1.0](https://arxiv.org/abs/2609.24271) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| GalaxeaVLA (G0.5) | [20.23 Score / 14.88% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [G0.5](https://arxiv.org/abs/2608.11739) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Xiaomi-Robotics-1 | [20.07 Score / 13.93% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Xiaomi-Robotics-1](https://arxiv.org/abs/2607.15330) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| MachEmbodied-U0 | [17.78 Score / 11.51% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [MachEmbodied-U0](https://arxiv.org/abs/2609.25627) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| OpenWAM-α | [17.18 Score / 11.92% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [OpenWAM-α](https://arxiv.org/abs/2609.07398) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Meituan-Robotics-0 | [21.68 Score / 15.73% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Meituan-Robotics-0](https://arxiv.org/abs/2611.08577) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| HWM-CogWAM | [14.34 Score / 10.34% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Hy-Embodied-0.5-VLA | [13.07 Score / 8.8% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Hy-Embodied-0.5-VLA](https://arxiv.org/abs/2606.14409) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| KinRT | [13.02 Score / 8.8% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [KinRT](https://arxiv.org/abs/2607.26807) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| SimpleMemVLA | [12.58 Score / 9.27% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [SimpleMemVLA](https://arxiv.org/abs/2609.05533) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Spatial Forcing | [12.38 Score / 8.04% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Spatial Forcing](https://arxiv.org/abs/2510.12276) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Pi-05 | [11.44 Score / 6.93% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [π0.5](https://arxiv.org/abs/2504.16054) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| InternVLA-A1.5 | [11.15 Score / 7.14% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [InternVLA-A1.5](https://arxiv.org/abs/2607.04988) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| StarVLA-PI_v3 | [10.81 Score / 7.51% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [starVLA](https://arxiv.org/abs/2604.05014)（系列参考） | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| VLAct | [10.65 Score / 7.58% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [starVLA](https://arxiv.org/abs/2604.05014)（系列参考） | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| X-VLA | [10.13 Score / 6.52% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [X-VLA](https://arxiv.org/abs/2510.10274) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| MolmoAct2 | [8.99 Score / 5.03% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [MolmoAct2](https://arxiv.org/abs/2605.02881) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| StarVLA-GR00T | [8.25 Score / 4.67% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [starVLA](https://arxiv.org/abs/2604.05014)（系列参考） | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| StarVLA-OFT | [8.18 Score / 4.82% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [starVLA](https://arxiv.org/abs/2604.05014)（系列参考） | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| X-WAM | [7.69 Score / 3.83% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [X-WAM](https://arxiv.org/abs/2604.26694) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Xiaomi-Robotics-0 | [6.93 Score / 4.18% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Xiaomi-Robotics-0](https://arxiv.org/abs/2602.12684) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| StarVLA | [6.4 Score / 3.24% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [starVLA](https://arxiv.org/abs/2604.05014) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| GigaWorld-Policy-0 | [6.2 Score / 3.27% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [GigaWorld-Policy](https://arxiv.org/abs/2603.17240) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| GalaxeaVLA (G0) | [5.82 Score / 2.96% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| LingBot-VLA | [5.5 Score / 2.96% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [LingBot-VLA](https://arxiv.org/abs/2601.18692) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| EventVLA | [4.97 Score / 2.81% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [EventVLA](https://arxiv.org/abs/2606.20092) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| AHA-WAM | [4.82 Score / 2.39% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [AHA-WAM](https://arxiv.org/abs/2606.09811) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| ABot-M0 | [3.67 Score / 1.73% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Abot-M0](https://arxiv.org/abs/2602.11236) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Fast-WAM | [3.48 Score / 2.03% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [FastWAM](https://arxiv.org/abs/2603.16666) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Pi-0 | [3.48 Score / 1.53% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [π0](https://arxiv.org/abs/2410.24164) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| GROOT-N1.7 | [2.85 Score / 1.31% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| InternVLA-A1 | [2.48 Score / 1.08% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [InternVLA-A1](https://arxiv.org/abs/2601.02456) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| LDA-1B | [1.66 Score / 0.54% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [LDA-1B](https://arxiv.org/abs/2602.12215) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| GO-1 | [0.99 Score / 0.53% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [AgiBot World / GO-1](https://arxiv.org/abs/2503.06669) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| H-RDT | [0.67 Score / 0.12% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [H-RDT](https://arxiv.org/abs/2507.23523) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| RDT | [0.51 Score / 0.13% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [RDT](https://arxiv.org/abs/2410.07864) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| DM0 | [0.45 Score / 0.05% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Dexora-1B | [0.38 Score / 0.02% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Dexora](https://arxiv.org/abs/2605.18722) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| A1 | [0.28 Score / 0.02% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [A1](https://arxiv.org/abs/2604.05672) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Spirit v1.5 | [0.23 Score / 0.14% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| TinyVLA | [0.22 Score / 0.07% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [TinyVLA](https://arxiv.org/abs/2409.12514) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| OpenVLA-OFT | [0.21 Score / 0.02% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [OpenVLA-OFT](https://arxiv.org/abs/2502.19645) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| EWAM | [15.2 Score / 9.37% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [EWAM](https://arxiv.org/abs/2609.39973) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| HWM-0 Preview | [32.81 Score / 27.17% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Era0-Preview | [38.63 Score / 33.52% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Bagel-Robotics-1 | [38.65 Score / 31.91% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| SANA-Robot | [34.31 Score / 27.09% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [SANA-Robot](https://arxiv.org/abs/2611.28943) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Motubrain 2.0 | [41.28 Score / 33.91% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Motubrain 2.0](https://www.motubrain.com/assets/motubrain-2-tech-report.pdf) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| WorldScape Policy 2.5-Preview | [42.45 Score / 36.05% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| Era0 | [43.8 Score / 38.58% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| ResWAM | [12.67 Score / 8.87% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [ResWAM](https://arxiv.org/abs/2611.19559) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |

### realworld · Policy

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| InternW0-Δ | [38.9 Score / 31.7% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [InternW0-Δ](https://arxiv.org/abs/2609.31394) | official-snapshot;  |
| OpenWAM-α | [37.6 Score / 24.4% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [OpenWAM-α](https://arxiv.org/abs/2609.07398) | official-snapshot;  |
| Pi-05 | [22.9 Score / 12.8% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [π0.5](https://arxiv.org/abs/2504.16054) | official-snapshot;  |
| X-VLA | [7.6 Score / 3.3% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [X-VLA](https://arxiv.org/abs/2510.10274) | official-snapshot;  |
| Xiaomi-Robotics-0 | [7.9 Score / 3.9% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [Xiaomi-Robotics-0](https://arxiv.org/abs/2602.12684) | official-snapshot;  |
| StarVLA | [4.1 Score / 1.7% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [starVLA](https://arxiv.org/abs/2604.05014) | official-snapshot;  |
| GalaxeaVLA (G0) | [9 Score / 4.4% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | 精确论文待核验 / 见下方映射 | official-snapshot;  |
| Pi-0 | [5.8 Score / 1.7% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [π0](https://arxiv.org/abs/2410.24164) | official-snapshot;  |
| GROOT-N1.7 | [5.9 Score / 1.7% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | 精确论文待核验 / 见下方映射 | official-snapshot;  |
| InternVLA-A1 | [12 Score / 7.2% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [InternVLA-A1](https://arxiv.org/abs/2601.02456) | official-snapshot;  |
| DM0 | [0 Score / 0% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | 精确论文待核验 / 见下方映射 | official-snapshot;  |
| Spirit v1.5 | [1.6 Score / 0.6% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | 精确论文待核验 / 见下方映射 | official-snapshot;  |
| SLA-Preview | [42.33 Score / 33.89% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [SLA](https://arxiv.org/abs/2611.08373) | official-snapshot;  |
| MWA-Phoenix | [41.61 Score / 30% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [MWA-Phoenix](https://arxiv.org/abs/2611.24938) | official-snapshot;  |

### sim · Agent

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| GPT-6-Astra | [27.63 Score / 20.36% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| DeepSeek-Flash | [2.12 Score / 0.83% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| GPT-5.5 | [0.7 Score / 0.42% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |
| WorldScape-R²SI | [45.93 Score / 37.31% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | 精确论文待核验 / 见下方映射 | official-snapshot;  Agent 的均值不包含 Open；普通策略的总体均值包含 Open。 |

### sim · Policy · task-specific

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| SmolVLA (Single Task) | [1.82 Score / 0.85% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [SmolVLA](https://arxiv.org/abs/2506.01844) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |
| ACT (Single Task) | [1.08 Score / 0.47% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [ACT](https://arxiv.org/abs/2304.13705) | official-snapshot;  Score 是任务进度，SR 是完整任务成功率。 |

## ROBOTWIN

### cotrain · RGB

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| GigaBrain-0.7 | [67.36% avg; 66.8% C2C / 67.92% C2R](https://robotwin-platform.github.io/leaderboard) | [GigaBrain-0.7](https://arxiv.org/abs/2608.15875) | official-snapshot; 预训练量不与其他模型等同；官方榜单不是零样本结果。 |
| π0.5 | [58.33% avg; 70.66% C2C / 46% C2R](https://robotwin-platform.github.io/leaderboard) | [π0.5](https://arxiv.org/abs/2504.16054) | official-snapshot; 2025年首发；不作为2026新论文。 |
| X-WAM | [47.91% avg; 69.98% C2C / 25.84% C2R](https://robotwin-platform.github.io/leaderboard) | [X-WAM](https://arxiv.org/abs/2604.26694) | official-snapshot; 论文原始RoboTwin分数和当前Clean50榜单不应互换；深度预测并不等于实测深度输入。 |
| X-VLA | [44.45% avg; 67.96% C2C / 20.95% C2R](https://robotwin-platform.github.io/leaderboard) | [X-VLA](https://arxiv.org/abs/2510.10274) | official-snapshot; 2025年首发；跨本体能力不能仅由单一Aloha榜单证明。 |
| Xiaomi Robotics-0 | [40.54% avg; 62.86% C2C / 18.22% C2R](https://robotwin-platform.github.io/leaderboard) | [Xiaomi-Robotics-0](https://arxiv.org/abs/2602.12684) | official-snapshot; 实时速度依赖硬件与部署协议；榜单只评成功率。 |
| EventVLA | [40.66% avg; 65.58% C2C / 15.74% C2R](https://robotwin-platform.github.io/leaderboard) | [EventVLA](https://arxiv.org/abs/2606.20092) | official-snapshot; RoboTwin-MeM记忆任务和普通50任务榜单不同。 |
| AHA-WAM | [33.76% avg; 64.32% C2C / 3.2% C2R](https://robotwin-platform.github.io/leaderboard) | [AHA-WAM](https://arxiv.org/abs/2606.09811) | official-snapshot; 论文92.8%不是本榜Clean50协议结果；当前clean64.32/random3.2呈大幅外观泛化落差。 |
| FastWAM | [39.84% avg; 77.76% C2C / 1.92% C2R](https://robotwin-platform.github.io/leaderboard) | [FastWAM](https://arxiv.org/abs/2603.16666) | official-snapshot; 本榜clean77.76/random1.92，干净场景强不代表随机外观鲁棒；190ms来自论文条件。 |
| Spatial Forcing | [51.96% avg; 77.18% C2C / 26.74% C2R](https://robotwin-platform.github.io/leaderboard) | [Spatial Forcing](https://arxiv.org/abs/2510.12276) | official-snapshot; 首发2025；training-only深度/几何监督不能标为推理depth=true。 |
| starVLA | [24.84% avg; 46.52% C2C / 3.16% C2R](https://robotwin-platform.github.io/leaderboard) | [starVLA](https://arxiv.org/abs/2604.05014) | official-snapshot; 技术报告描述框架；榜单未明确OFT/GR00T/pi分支，不能按某个分支解释全部成绩。 |
| Abot-M0 | [43.88% avg; 57.4% C2C / 30.36% C2R](https://robotwin-platform.github.io/leaderboard) | [Abot-M0](https://arxiv.org/abs/2602.11236) | official-snapshot; ABot-M0和后续M0.5应分别记载；当前模型非M0.5。 |
| GalaxeaVLA | [37.72% avg; 62.72% C2C / 12.72% C2R](https://robotwin-platform.github.io/leaderboard) | 精确论文待核验 / 见下方映射 | official-snapshot; 榜单没有G0/G0.5版本标识；当前upstream已更新到G0.5，不能反推旧榜单checkpoint。 |
| 4D-WAM | [61.65% avg; 81.5% C2C / 41.8% C2R](https://robotwin-platform.github.io/leaderboard) | [4D-WAM](https://arxiv.org/abs/2608.08023) | official-snapshot; 不可误用同名自动驾驶论文2608.10107；本方法是训练对齐策略。 |
| OLA-Geo | [58.3% avg; 82.96% C2C / 33.64% C2R](https://robotwin-platform.github.io/leaderboard) | 精确论文待核验 / 见下方映射 | official-snapshot; 未定位到与此精确模型名对应的公开论文或官方报告。 |
| UniWAM | [71.34% avg; 75.12% C2C / 67.56% C2R](https://robotwin-platform.github.io/leaderboard) | [UniWAM](https://arxiv.org/abs/2610.02054) | official-snapshot; 模型预训练和当前榜单后训练要区分；论文首发晚于榜单首次挂分。 |
| WorldScape Policy 2.0 | [61.71% avg; 84.92% C2C / 38.5% C2R](https://robotwin-platform.github.io/leaderboard) | [WorldScape Policy 2.0](https://arxiv.org/abs/2607.18840) | official-snapshot; 自动模式和交互式视觉目标模式需单独比较；此模型维护有版本更新。 |
| PatchWAM | [79.14% avg; 91.56% C2C / 66.72% C2R](https://robotwin-platform.github.io/leaderboard) | [PatchWAM](https://arxiv.org/abs/2609.25961) | official-snapshot; adapter明示technical report forthcoming，arxiv尚未公开；board PatchWAM与Lite checkpoint对应待核验。 |
| Discrete Forcing | [35.26% avg; 59.32% C2C / 11.2% C2R](https://robotwin-platform.github.io/leaderboard) | [Discrete Forcing](https://arxiv.org/abs/2609.39526) | official-snapshot; 少步优势不能等同于任意平台延迟优势；本榜随机场景仍明显弱于干净场景。 |
| ViGAR | [74.51% avg; 82% C2C / 67.02% C2R](https://robotwin-platform.github.io/leaderboard) | [ViGAR](https://arxiv.org/abs/2610.02368) | official-snapshot; 真实实验为有限组合/上下文任务；不能从目标图像条件模型推断开放式语言任务通用成功。 |
| CloudRobo-WM-Preview | [81.95% avg; 88.9% C2C / 75% C2R](https://robotwin-platform.github.io/leaderboard) | 精确论文待核验 / 见下方映射 | official-snapshot; 已找到11月13日CloudRobo-WM正式PDF，但Preview与最终报告版本对应尚不明确，保持单独条目。 |
| MWA-Phoenix | [79.48% avg; 86.54% C2C / 72.42% C2R](https://robotwin-platform.github.io/leaderboard) | [MWA-Phoenix](https://arxiv.org/abs/2611.24938) | official-snapshot; 约39k有效小时用于表示学习，WAM预训练使用机器人子集；每个benchmark分别后训练。 |
| WorldLA | [64.46% avg; 82.18% C2C / 46.74% C2R](https://robotwin-platform.github.io/leaderboard) | 精确论文待核验 / 见下方映射 | official-snapshot; adapter明示arxiv not available；20k缓存帧锚点是派生监督、非额外示范；不能视作独立公开论文。 |
| GO-3 Nano Preview | [85.01% avg; 88.54% C2C / 81.48% C2R](https://robotwin-platform.github.io/leaderboard) | 精确论文待核验 / 见下方映射 | official-snapshot; adapter只给GE-Act2.0 method reference（2609.05588），没有证据表明它就是GO-3 Nano Preview正式技术报告。 |
| EWAM | [77.12% avg; 82.16% C2C / 72.08% C2R](https://robotwin-platform.github.io/leaderboard) | [EWAM](https://arxiv.org/abs/2609.39973) | official-snapshot; depth-wise意指网络层深度，不是深度传感输入；预训练机器人/人类视频两种regime要区分。 |
| PICA-WAM | [82.69% avg; 90.68% C2C / 74.7% C2R](https://robotwin-platform.github.io/leaderboard) | [PICA-WAM](https://arxiv.org/abs/2610.26813) | official-snapshot; 是一种可搭载多个WAM的训练框架；本榜adapter以InternW0-Delta为骨干，不能将所有骨干结果混用。 |
| SLA | [79.15% avg; 85.96% C2C / 72.34% C2R](https://robotwin-platform.github.io/leaderboard) | [SLA](https://arxiv.org/abs/2611.08373) | official-snapshot; 辅助几何模块仅用于训练，推理沿用原VLA；不是实测深度输入模型。 |
| Awomo-0.6 | [86.47% avg; 88.16% C2C / 84.78% C2R](https://robotwin-platform.github.io/leaderboard) | 精确论文待核验 / 见下方映射 | official-snapshot; 检索到正式报告仅Awomo-0.5，不能将0.5的报告或分数冒充0.6；精确0.6报告待核验。 |
| CloudRobo-WM | [88.98% avg; 95.28% C2C / 82.68% C2R](https://robotwin-platform.github.io/leaderboard) | [CloudRobo-WM](https://github.com/Barry-Liang/CloudRobo-WM/blob/main/Cloudrobo_WM_20261113.pdf) | official-snapshot; 找到正式PDF，但尚未全文核验机构/方法；官方榜单ID为CloudRobo_WM_1_2，应与Preview区分。 |
| Noe-0-Preview | [90.87% avg; 94.3% C2C / 87.44% C2R](https://github.com/XPolicyLab/XPolicyLab/pull/271) | 精确论文待核验 / 见下方映射 | submitter-reported; 提交者报告；2500条 clean 示范中排除31条，保留50条验证，使用2419条训练；RoboTwin指定commit与cuRobo补丁下，每任务按种子顺序取100个有效episode。尚未核实精确版本正式论文。 |

### cotrain · RGB · tactile replay

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| ME-Dex-1.0 | [78.85% avg; 89.58% C2C / 68.12% C2R](https://robotwin-platform.github.io/leaderboard) | [ME-Dex-1.0](https://arxiv.org/abs/2609.21449) | official-snapshot; Clean50训练额外收集触觉回放；榜单推理无实测触觉，置零并保留sensor mask。upstream新AE/VAE80.4/82.5不能覆盖官方78.85。 |

### sft · RGB

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| RDT | [24.11% avg; 34.5% C2C / 13.72% C2R](https://robotwin-platform.github.io/leaderboard) | [RDT](https://arxiv.org/abs/2410.07864) | official-snapshot; 当前榜单为每任务单独SFT checkpoint，应与cotrain分开。 |
| π0 | [31.38% avg; 46.42% C2C / 16.34% C2R](https://robotwin-platform.github.io/leaderboard) | [π0](https://arxiv.org/abs/2410.24164) | official-snapshot; 首发2024；2026修订不能自动当作2026新模型。榜单是每任务独立SFT。 |
| ACT | [15.74% avg; 29.74% C2C / 1.74% C2R](https://robotwin-platform.github.io/leaderboard) | [ACT](https://arxiv.org/abs/2304.13705) | official-snapshot; 2023基线；本榜每任务独立训练，与多任务基础模型协议分开。 |
| DP | [14.34% avg; 28.04% C2C / 0.64% C2R](https://robotwin-platform.github.io/leaderboard) | [DP](https://arxiv.org/abs/2303.04137) | official-snapshot; 2023基线；本榜每任务独立训练。 |

### sft · RGB-D

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| DP3 | [30.1% avg; 55.24% C2C / 4.96% C2R](https://robotwin-platform.github.io/leaderboard) | [DP3](https://arxiv.org/abs/2403.03954) | official-snapshot; 本榜depth=true且每任务SFT，不能和纯RGB cotrain混排名。 |

### cotrain · RGB-D

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| PrismWAM | [70.57% avg; 87.98% C2C / 53.16% C2R](https://robotwin-platform.github.io/leaderboard) | [PrismWAM](https://arxiv.org/abs/2610.26564) | official-snapshot; 本榜需要实测深度；不要将初始RGB的摘要描述误解为完全RGB-only。 |
| PrismWAM* | [83.67% avg; 91.84% C2C / 75.5% C2R](https://robotwin-platform.github.io/leaderboard) | [PrismWAM](https://arxiv.org/abs/2610.26564) | official-snapshot; 15B和额外视频预训练不同于标准PrismWAM；两者都depth=true，须保留星号定义。 |
| Motubrain 2.0 | [87.29% avg; 91.42% C2C / 83.16% C2R](https://robotwin-platform.github.io/leaderboard) | [Motubrain 2.0](https://www.motubrain.com/assets/motubrain-2-tech-report.pdf) | official-snapshot; 榜单对应DMD91.42/83.16；teacher90.66/80.30不可混用。所谓自改进是固定权重下改编排层；保留榜单depth=true。 |

### cotrain · RGB · external goal

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| HumanWAM-Goal | [89.58% avg; 92.66% C2C / 86.5% C2R](https://github.com/XPolicyLab/XPolicyLab/pull/232) | [HumanWAM-Goal](https://arxiv.org/abs/2611.06817) | submitter-reported; 榜单版本推理用GPT Image2.5外部目标图像及任务级agent参考标注；paper92.70/84.60与board92.66/86.50不是同一记录。 Visual steering: uses externally generated goal images from GPT Image 2.5 at inference. The published generation procedure includes task-specific agent-generated reference annotations. |

## LIBERO

### Community · 4 suites · verification pending

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| LaRA-VLA | [97.9% · spatial / goal / object / long](https://vlaleaderboard.com/benchmark/libero) | [LaRA-VLA](https://arxiv.org/abs/2602.01166) | community-unverified; 使用论文定义的 LIBERO-LaRA 数据，不能默认为与基础 LIBERO 配方完全相同。 |
| FLASH + Triton-π0 | [93.8% · spatial / object / goal / long](https://vlaleaderboard.com/benchmark/libero) | [Realtime-VLA FLASH](https://arxiv.org/abs/2605.13778) | community-unverified; 这是推理系统变体；平均延迟、硬件和动作执行长度需一起比较。 |
| Mixture of Horizons | [99% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [Mixture of Horizons](https://arxiv.org/abs/2511.19433) | community-unverified; 动作块长度与执行步数直接影响评测结果，必须保留。 |
| SaiVLA-0 | [98.95% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [SaiVLA-0](https://arxiv.org/abs/2603.08124) | community-unverified; 榜单模型身份由原始论文核对，具体实现与独立复现仍分开。 |
| Behavior Prompting Policy (BPP) | [97.48% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [Behavior Prompting Policy](https://arxiv.org/abs/2606.30457) | source-conflict; 社区聚合数值与四套分项均值冲突，保留原值但不排名。任务多样性不足时提示可能弱于语言条件；LIBERO-90 训练与普通四套训练不同。 |
| vla-adapter pro | [98.5% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [VLA-Adapter](https://arxiv.org/abs/2509.09372) | community-unverified; Adapter-Pro 是榜单变体，论文与权重版本的对应需明确。 |
| pi0.5(Flow-Noise) | [98.3% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [π-RL](https://arxiv.org/abs/2510.25889) | community-unverified; Flow-Noise 和 Flow-SDE 是不同训练配置，应分别记录。 |
| OpenVLA-OFT (RLinf-GRPO) | [98.1% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [RLinf-VLA](https://arxiv.org/abs/2510.06710) | community-unverified; 框架成绩依赖所用基础策略、奖励和交互预算，不能当作固定模型分数。 |
| x-VLA | [98.1% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [X-VLA](https://arxiv.org/abs/2510.10274) | community-unverified; 2025年首发；跨本体能力不能仅由单一Aloha榜单证明。 |
| Flower | [96.9% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [FLOWER](https://arxiv.org/abs/2509.04996) | community-unverified; 具体效率受模型尺寸与评估平台影响。 |
| Pi0.5 | [96.85% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [π0.5](https://arxiv.org/abs/2504.16054) | community-unverified; 2025年首发；不作为2026新论文。 |
| Pi0 | [94.15% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [π0](https://arxiv.org/abs/2410.24164) | community-unverified; 首发2024；2026修订不能自动当作2026新模型。榜单是每任务独立SFT。 |
| smolVLA(0.45b) | [87.3% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [SmolVLA](https://arxiv.org/abs/2506.01844) | community-unverified; RoboDojo Single Task 行需与多任务策略分开。 |
| pi0fast | [85.5% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [FAST](https://arxiv.org/abs/2501.09747) | community-unverified; 原始表格、模型版本及训练条件尚待逐项核验。 |
| Octo | [75.1% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [Octo](https://arxiv.org/abs/2405.12213) | community-unverified; 原始表格、模型版本及训练条件尚待逐项核验。 |
| VLA-0 | [94.7% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [VLA-0](https://arxiv.org/abs/2510.13054) | community-unverified; 较少架构修改不代表不需要机器人数据和任务微调。 |
| GR00TN1.6 | [96.99% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | 精确论文待核验 / 见下方映射 | community-unverified; 原始表格、模型版本及训练条件尚待逐项核验。 |
| ThinkAct | [84.4% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [ThinkAct](https://arxiv.org/abs/2507.16815) | community-unverified; 推理质量、执行成功率和计算成本是不同指标。 |
| OpenVLA-OFT | [97.1% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [OpenVLA-OFT](https://arxiv.org/abs/2502.19645) | community-unverified; 后续 RL 方法基于同一模型但重新训练，不能把所有 OpenVLA-OFT 成绩视为同一个 checkpoint。 |
| CoT-VLA | [81.13% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [CoT-VLA](https://arxiv.org/abs/2503.22020) | source-conflict; 社区聚合数值与四套分项均值冲突，保留原值但不排名。视觉子目标正确性和闭环控制表现需分别验证。 |
| 3DWMT-ABC (Full) | [87.8% · spatial / goal / object / long](https://vlaleaderboard.com/benchmark/libero) | 精确论文待核验 / 见下方映射 | community-unverified; 原始表格、模型版本及训练条件尚待逐项核验。 |
| RotVLA | [98.2% · spatial / object / goal / long](https://vlaleaderboard.com/benchmark/libero) | [RotVLA](https://arxiv.org/abs/2605.13403) | community-unverified; 四套共同微调与数据过滤影响结果，需保持原文训练协议。 |
| PredVLA | [75.35% · spatial / goal / object / long](https://vlaleaderboard.com/benchmark/libero) | [PredVLA](https://arxiv.org/abs/2608.26673) | community-unverified; 0.68M 指可训练部分而非全部冻结前端；三套均值 86.9 与四套均值 75.4 必须分开。 |

### Primary · Qwen-VLA-Instruct

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Qwen-VLA-Instruct | [97.9% · Four-suite aggregate; per-suite values not reported](https://arxiv.org/html/2605.30280v1#S5.T4) | [Qwen-VLA](https://arxiv.org/abs/2605.30280) | primary-table-checked; LIBERO 97.9 为跨本体联合训练后的 Instruct 模型，不是各套独立微调；没有四套分项就保留为空。 |

### Primary · ImageWAM

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| ImageWAM | [98.4% · spatial / object / goal / long](https://arxiv.org/html/2606.19531#S4.T2) | [ImageWAM](https://arxiv.org/abs/2606.19531) | primary-table-checked; 论文 RoboTwin 主结果含随机训练数据；不能和只用 clean 示范的官方榜单比较。LIBERO-Plus 与原始 LIBERO 分开。 |

### Community · 1 suites · verification pending

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| SEAL | [96% · long](https://vlaleaderboard.com/benchmark/libero) | [SEAL](https://arxiv.org/abs/2510.16281) | community-unverified; LIBERO-10 单套成功率不能当作四套均值。 |
| OAT (L, SigLIP) | [58.4% · long](https://vlaleaderboard.com/benchmark/libero) | [The Compression Gap](https://arxiv.org/abs/2604.03191) | community-unverified; OAT-L-SigLIP 的 LIBERO-10 峰值不是四套平均，也不是整个方法所有配置的代表。 |

### Primary · CLAP-RF

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| CLAP-RF | [97.2% · spatial / object / goal / long](https://arxiv.org/html/2601.04061v2#S5.T4) | [CLAP](https://arxiv.org/abs/2601.04061) | primary-table-checked; 97.2 是四套共同训练的单策略成绩，不能无条件与每套专用模型比较。 |

### Primary · SimpleVLA-RL (OpenVLA-OFT)

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| SimpleVLA-RL (OpenVLA-OFT) | [99.1% · spatial / object / goal / long](https://arxiv.org/html/2509.09674v1#S4.T2) | [SimpleVLA-RL](https://arxiv.org/abs/2509.09674) | primary-table-checked; 99.1 是特定四套 LIBERO 均值；在线环境交互预算与只用示范的行为克隆不同。 |

### Community · 3 suites · verification pending

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| π0-PLD | [97.2% · spatial / object / goal](https://vlaleaderboard.com/benchmark/libero) | [Probe, Learn, Distill](https://arxiv.org/abs/2511.00091) | community-unverified; 三套 LIBERO 的平均不含 Long，且在线交互数据预算不同。 |
| SV-VLA | [90.9% · goal / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [SV-VLA](https://arxiv.org/abs/2604.02965) | community-unverified; 仅报告三套 LIBERO 的该行不能放进四套均值排名；验证器调用频率影响速度。 |

## Complete model-to-paper mapping

精确论文、家族参考及尚未核实版本分别保存；有正式 PDF 但日期等元数据仍待核实的项目也保留直接入口。

| Benchmark | Model | Paper relationship | Source / open issue |
|---|---|---|---|
| robodojo | GO-3 Nano Preview | unresolved | 适配器只列 GE-Act 2.0 为方法参考；未核到 GO-3 Nano 自身正式论文。Agent 入口有官方星标协议备注，应独立展示。 |
| robodojo | EmbodiedEvo | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | WALL-OSS-1.0-lite | unresolved | 官方可核报告为 WALL-OSS 与 WALL-OSS-0.5；未核到 1.0-lite 独立报告，不能将 0.5 直接冒充 1.0。 |
| robodojo | VPP2 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2610.10270) |
| robodojo | PhysicalRSI | unresolved | 官方适配 README 论文 TBD；有原始代码与榜单，但未核正式报告。 |
| robodojo | Awomo-0.5 | exact_model_report | [论文 / 报告](https://awomo-westlakedi.github.io/Awomo-0.5-page/assets/awomo-0.5-report.pdf) |
| robodojo | Simate-beta | unresolved | 官方适配 README 未提供论文。 |
| robodojo | Rex-M1 Preview | unresolved | 官方适配 README 写论文未发布；其引用 Xiaomi-Robotics-1 代码不等于自身论文。 |
| robodojo | VPP2-Preview | family_report | [论文 / 报告](https://arxiv.org/abs/2610.10270) |
| robodojo | InternW0-Δ | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2609.31394) |
| robodojo | Liber-0 Preview | unresolved | 官方适配 README 论文 Pending。 |
| robodojo | Liber-0 Lite | unresolved | 官方适配 README 论文 Pending。 |
| robodojo | GPT-6-Astra | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | DM0.5 | unresolved | 适配源码目录同时存在 DM0 系列，未核到精确版本正式报告。 |
| robodojo | ME-Brain-1.0 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2609.24271) |
| robodojo | GalaxeaVLA (G0.5) | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2608.11739) |
| robodojo | Xiaomi-Robotics-1 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2607.15330) |
| robodojo | MachEmbodied-U0 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2609.25627) |
| robodojo | OpenWAM-α | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2609.07398) |
| robodojo | Meituan-Robotics-0 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2611.08577) |
| robodojo | HWM-CogWAM | unresolved | 官方适配 README 标 arXiv not yet public；可核权重/实现。 |
| robodojo | Hy-Embodied-0.5-VLA | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2606.14409) |
| robodojo | KinRT | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2607.26807) |
| robodojo | SimpleMemVLA | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2609.05533) |
| robodojo | Spatial Forcing | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2510.12276) |
| robodojo | Pi-05 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2504.16054) |
| robodojo | InternVLA-A1.5 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2607.04988) |
| robodojo | StarVLA-PI_v3 | family_report | [论文 / 报告](https://arxiv.org/abs/2604.05014) |
| robodojo | VLAct | family_report | [论文 / 报告](https://arxiv.org/abs/2604.05014) |
| robodojo | X-VLA | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2510.10274) |
| robodojo | MolmoAct2 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2605.02881) |
| robodojo | StarVLA-GR00T | family_report | [论文 / 报告](https://arxiv.org/abs/2604.05014) |
| robodojo | StarVLA-OFT | family_report | [论文 / 报告](https://arxiv.org/abs/2604.05014) |
| robodojo | X-WAM | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2604.26694) |
| robodojo | Xiaomi-Robotics-0 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2602.12684) |
| robodojo | StarVLA | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2604.05014) |
| robodojo | GigaWorld-Policy-0 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2603.17240) |
| robodojo | GalaxeaVLA (G0) | unresolved | G0 适配 README 标 TBD；G0.5 的 2608.11739 不能直接当作 G0 原始报告。 |
| robodojo | LingBot-VLA | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2601.18692) |
| robodojo | EventVLA | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2606.20092) |
| robodojo | AHA-WAM | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2606.09811) |
| robodojo | ABot-M0 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2602.11236) |
| robodojo | Fast-WAM | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2603.16666) |
| robodojo | Pi-0 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2410.24164) |
| robodojo | DeepSeek-Flash | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | GROOT-N1.7 | unresolved | 官方当前 README Paper 指向 GR00T N1（2503.14734）；不是 N1.7 专属报告。 |
| robodojo | InternVLA-A1 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2601.02456) |
| robodojo | SmolVLA (Single Task) | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2506.01844) |
| robodojo | LDA-1B | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2602.12215) |
| robodojo | GPT-5.5 | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | ACT (Single Task) | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2304.13705) |
| robodojo | GO-1 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2503.06669) |
| robodojo | H-RDT | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2507.23523) |
| robodojo | RDT | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2410.07864) |
| robodojo | DM0 | unresolved | 官方适配 README 技术报告与 arXiv 均 TBD。 |
| robodojo | Dexora-1B | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2605.18722) |
| robodojo | A1 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2604.05672) |
| robodojo | Spirit v1.5 | unresolved | 官方适配 README 论文 TBD；保留榜单行，待正式来源核验。 |
| robodojo | TinyVLA | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2409.12514) |
| robodojo | OpenVLA-OFT | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2502.19645) |
| robodojo | WorldScape-R²SI | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | HexaShell-Preview | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | EWAM | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2609.39973) |
| robodojo | PyRUA-Lean | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | HWM-0 Preview | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | Q0-Preview | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | SOLVE | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | Agent-as-Policy | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | Era0-Preview | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | SenseNova-RoboRSI | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | JoyAI-VL | unresolved | 官方适配 README 无论文；基于 HexaShell 的 RoboDojo 实现不能当作独立报告。 |
| robodojo | Bagel-Robotics-1 | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | SANA-Robot | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2611.28943) |
| robodojo | Motubrain 2.0 | exact_model_report | [论文 / 报告](https://www.motubrain.com/assets/motubrain-2-tech-report.pdf) |
| robodojo | Mibot-RUA | unresolved | 官方适配 README 仅实现/任务知识文件，未核正式报告。 |
| robodojo | WorldScape Policy 2.5-Preview | unresolved | 公开适配器可核的是 Policy 2（2607.18840）；未核到 Policy 2.5-Preview 精确报告。 |
| robodojo | HexaShell | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | Era0 | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | BennuFork | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | ME_Brain_RSI | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | ResWAM | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2611.19559) |
| robodojo | PyRUA-REAL | unresolved | 未确认精确版本原始论文/正式技术报告；保留官方模型行待核验，不能以营销材料替代论文。 |
| robodojo | SLA-Preview | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2611.08373) |
| robodojo | MWA-Phoenix | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2611.24938) |
| robotwin | GigaBrain-0.7 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2608.15875) |
| robotwin | π0.5 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2504.16054) |
| robotwin | X-WAM | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2604.26694) |
| robotwin | X-VLA | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2510.10274) |
| robotwin | Xiaomi Robotics-0 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2602.12684) |
| robotwin | EventVLA | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2606.20092) |
| robotwin | AHA-WAM | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2606.09811) |
| robotwin | FastWAM | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2603.16666) |
| robotwin | Spatial Forcing | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2510.12276) |
| robotwin | starVLA | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2604.05014) |
| robotwin | Abot-M0 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2602.11236) |
| robotwin | GalaxeaVLA | unresolved | 榜单没有G0/G0.5版本标识；当前upstream已更新到G0.5，不能反推旧榜单checkpoint。 |
| robotwin | 4D-WAM | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2608.08023) |
| robotwin | OLA-Geo | unresolved | 未定位到与此精确模型名对应的公开论文或官方报告。 |
| robotwin | UniWAM | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2610.02054) |
| robotwin | ME-Dex-1.0 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2609.21449) |
| robotwin | WorldScape Policy 2.0 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2607.18840) |
| robotwin | PatchWAM | paper_found_checkpoint_pending | [论文 / 报告](https://arxiv.org/abs/2609.25961) |
| robotwin | Discrete Forcing | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2609.39526) |
| robotwin | ViGAR | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2610.02368) |
| robotwin | RDT | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2410.07864) |
| robotwin | π0 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2410.24164) |
| robotwin | ACT | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2304.13705) |
| robotwin | DP | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2303.04137) |
| robotwin | DP3 | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2403.03954) |
| robotwin | CloudRobo-WM-Preview | unresolved | 已找到11月13日CloudRobo-WM正式PDF，但Preview与最终报告版本对应尚不明确，保持单独条目。 |
| robotwin | MWA-Phoenix | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2611.24938) |
| robotwin | PrismWAM | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2610.26564) |
| robotwin | PrismWAM* | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2610.26564) |
| robotwin | WorldLA | unresolved | adapter明示arxiv not available；20k缓存帧锚点是派生监督、非额外示范；不能视作独立公开论文。 |
| robotwin | GO-3 Nano Preview | unresolved | adapter只给GE-Act2.0 method reference（2609.05588），没有证据表明它就是GO-3 Nano Preview正式技术报告。 |
| robotwin | EWAM | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2609.39973) |
| robotwin | PICA-WAM | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2610.26813) |
| robotwin | SLA | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2611.08373) |
| robotwin | Awomo-0.6 | unresolved | 检索到正式报告仅Awomo-0.5，不能将0.5的报告或分数冒充0.6；精确0.6报告待核验。 |
| robotwin | CloudRobo-WM | exact_model_report | [论文 / 报告](https://github.com/Barry-Liang/CloudRobo-WM/blob/main/Cloudrobo_WM_20261113.pdf) |
| robotwin | HumanWAM-Goal | exact_model_report | [论文 / 报告](https://arxiv.org/abs/2611.06817) |
| robotwin | Motubrain 2.0 | report_link | [论文 / 报告](https://www.motubrain.com/assets/motubrain-2-tech-report.pdf) |
| robotwin | Noe-0-Preview | unresolved | 未找到正式PDF或arxiv；博客缺少与12月榜单版本精确对应证据。只可列研究预览/待论文，不能充作正式论文News。 |
| libero | LaRA-VLA | model_paper | [论文 / 报告](https://arxiv.org/abs/2602.01166) |
| libero | FLASH + Triton-π0 | model_paper | [论文 / 报告](https://arxiv.org/abs/2605.13778) |
| libero | Mixture of Horizons | model_paper | [论文 / 报告](https://arxiv.org/abs/2511.19433) |
| libero | SaiVLA-0 | model_paper | [论文 / 报告](https://arxiv.org/abs/2603.08124) |
| libero | Qwen-VLA-Instruct | model_paper | [论文 / 报告](https://arxiv.org/abs/2605.30280) |
| libero | Behavior Prompting Policy (BPP) | model_paper | [论文 / 报告](https://arxiv.org/abs/2606.30457) |
| libero | vla-adapter pro | model_paper | [论文 / 报告](https://arxiv.org/abs/2509.09372) |
| libero | pi0.5(Flow-Noise) | model_paper | [论文 / 报告](https://arxiv.org/abs/2510.25889) |
| libero | OpenVLA-OFT (RLinf-GRPO) | model_paper | [论文 / 报告](https://arxiv.org/abs/2510.06710) |
| libero | x-VLA | model_paper | [论文 / 报告](https://arxiv.org/abs/2510.10274) |
| libero | Flower | model_paper | [论文 / 报告](https://arxiv.org/abs/2509.04996) |
| libero | Pi0.5 | model_paper | [论文 / 报告](https://arxiv.org/abs/2504.16054) |
| libero | Pi0 | model_paper | [论文 / 报告](https://arxiv.org/abs/2410.24164) |
| libero | smolVLA(0.45b) | model_paper | [论文 / 报告](https://arxiv.org/abs/2506.01844) |
| libero | pi0fast | model_paper | [论文 / 报告](https://arxiv.org/abs/2501.09747) |
| libero | Octo | model_paper | [论文 / 报告](https://arxiv.org/abs/2405.12213) |
| libero | VLA-0 | model_paper | [论文 / 报告](https://arxiv.org/abs/2510.13054) |
| libero | GR00TN1.6 | unresolved | No exact formal paper verified; do not infer company affiliation from community metadata |
| libero | ThinkAct | model_paper | [论文 / 报告](https://arxiv.org/abs/2507.16815) |
| libero | OpenVLA-OFT | model_paper | [论文 / 报告](https://arxiv.org/abs/2502.19645) |
| libero | CoT-VLA | model_paper | [论文 / 报告](https://arxiv.org/abs/2503.22020) |
| libero | 3DWMT-ABC (Full) | unresolved | No exact formal paper verified; do not infer company affiliation from community metadata |
| libero | RotVLA | model_paper | [论文 / 报告](https://arxiv.org/abs/2605.13403) |
| libero | PredVLA | model_paper | [论文 / 报告](https://arxiv.org/abs/2608.26673) |
| libero | ImageWAM | model_paper | [论文 / 报告](https://arxiv.org/abs/2606.19531) |
| libero | SEAL | model_paper | [论文 / 报告](https://arxiv.org/abs/2510.16281) |
| libero | OAT (L, SigLIP) | model_paper | [论文 / 报告](https://arxiv.org/abs/2604.03191) |
| libero | CLAP-RF | model_paper | [论文 / 报告](https://arxiv.org/abs/2601.04061) |
| libero | SimpleVLA-RL (OpenVLA-OFT) | model_paper | [论文 / 报告](https://arxiv.org/abs/2509.09674) |
| libero | π0-PLD | model_paper | [论文 / 报告](https://arxiv.org/abs/2511.00091) |
| libero | SV-VLA | model_paper | [论文 / 报告](https://arxiv.org/abs/2604.02965) |

[结构化成绩](../data/leaderboard.json) · [模型映射](../data/model-registry.json) · [官方快照](../data/leaderboard-sources/) · [核验说明](../data/benchmark-audit.json)
