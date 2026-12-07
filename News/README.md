# Industry Research News · 2026

覆盖窗口 **2026-01-01—2026-12-07**，已核验 **58** 条公司论文／正式报告。以原始首发为默认日期，正式报告发布日期另行标注；仅知月份时保留月份精度。公司参与的合作论文会在公司名称或来源中注明。

[模型技术分析](../docs/model-landscape-2026.md) · [逐篇阅读要点](../docs/model-notes.md) · [榜单与论文映射](../benchmark/leaderboard.md) · [每日维护规范](update-policy.md)

## 2026-12

| 日期 | 公司 | 论文 / 技术报告 | 技术重点 |
|---|---|---|---|
| 2026-12-04（报告发布） | Amazon | [FAR-1](https://far.amazon/FAR_1_tech_report.pdf) | 原生支持文本、图像、深度、分割和机器人动作的自回归任意到任意模型，为具身感知、理解及世界生成提供统一底座。 |
| 2026-12-01 | Xiaomi | [Xiaomi-Robotics-U1](https://arxiv.org/abs/2612.01730) | 面向具身场景进行可控多视角生成和编辑，将场景变化与跨视角关系纳入合成。 |

## 2026-11

| 日期 | 公司 | 论文 / 技术报告 | 技术重点 |
|---|---|---|---|
| 2026-11-29 | NVIDIA (academic collaboration) | [ATLAS](https://arxiv.org/abs/2611.39194) | agent 将单个人类视频分成导航与交互阶段，编辑动作参考交给冻结全身跟踪器，并在执行时学习纠偏。 |
| 2026-11-27 | Microsoft | [CogACT2](https://arxiv.org/abs/2611.37948) | 以2.4B简单VLM加动作变换器，通过动作空间统一和有效监督扩展提升通用操作能力。 |
| 2026-11-26 | Ant Group / Robbyant | [LingBot-Map 2.0](https://arxiv.org/abs/2611.36099) | 下层保持流式处理，上层在因果与双向注意力之间切换，重新处理关键帧并更新缓存以校正累计漂移。 |
| 2026-11-26 | Ant Group / Robbyant | [LingBot-Navi](https://arxiv.org/abs/2611.35914) | 利用带空间记忆的场景表示支持导航，在跨时间观测中维持环境结构和行动上下文。 |
| 2026-11-24 | Microsoft | [RoboARC](https://arxiv.org/abs/2611.33390) | 以空间约束为核心构建90项物理操作谜题，分离拥有完整状态和重置能力的评测与真实传感单次尝试评测。 |
| 2026-11-09（报告发布） | NVIDIA | [GR00T 2](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf) | 联合预测未来视频和动作的世界动作模型，通过人类视频、UMI及多机器人数据实现技能迁移、灵巧操作和少样本适配。 |
| 2026-11-09 | Ant Group / Robbyant | [LingBot-Touch](https://arxiv.org/abs/2611.12806) | 将压阻、磁性和视觉触觉传感器编码为统一 tactile token，再接入扩散策略或 VLA 增强接触操作。 |
| 2026-11-05 | Meituan | [Meituan-Robotics-0](https://arxiv.org/abs/2611.08577) | 离散动作预训练连接多模态语义，再转为连续流匹配控制；Rollback 将被替换策略与人类纠正配对用于后训练。 |
| 2026-11-04 | NVIDIA | [Cosmos Simulation](https://arxiv.org/abs/2611.06627) | 把 Cosmos 适配为可响应动作及场景控制的实时交互世界仿真，支持导航、操作与多视角驾驶。 |

## 2026-10

| 日期 | 公司 | 论文 / 技术报告 | 技术重点 |
|---|---|---|---|
| 2026-10-25 | Alibaba DAMO | [RynnVLA-Latent](https://arxiv.org/abs/2610.34356) | 借助三维运动线索与相机运动补偿学习潜在动作，扩大人类视频向机器人控制的预训练迁移。 |
| 2026-10-23 | Alibaba DAMO | [RynnUnify](https://arxiv.org/abs/2610.32965) | 交错视频语言推理连接空间理解与长时视觉规划，再扩展 agent 决策和世界动作模型。 |
| 2026-10-02 | Meta | [NAVA-WAM](https://arxiv.org/abs/2610.03391) | 直接用无动作标签视频预训练动作专家，通过联合注意力传递未来视频监督，再由动作标注示范落地控制。 |
| 2026-10-01 | Meta | [ProWAM](https://arxiv.org/abs/2610.02508) | 以进度索引的稀疏视觉子目标引导动作生成，替代高代价的密集未来视频。 |

## 2026-09

| 日期 | 公司 | 论文 / 技术报告 | 技术重点 |
|---|---|---|---|
| 2026-09-23 | ByteDance Seed | [EmbodiedSWE](https://arxiv.org/abs/2609.27308) | 让编码 agent 在物理仿真中写程序、执行和调试长时灵巧任务，再把验证过的方案扩增为策略训练示范。 |
| 2026-09-18 | Li Auto | [ME-Dex-1.0](https://arxiv.org/abs/2609.21449) | 视频、触觉和动作三个专家通过MoT共同flow matching；统一手模型/触觉编码器兼容异构触觉。 |

## 2026-07

| 日期 | 公司 | 论文 / 技术报告 | 技术重点 |
|---|---|---|---|
| 2026-07-29（报告发布） | Google DeepMind | [Gemini Robotics 2 Safety](https://storage.googleapis.com/deepmind-media/gemini-robotics/Gemini-Robotics-2-Safety.pdf) | 评测具身推理智能体拒绝危险任务、触发保护停止、识别能力外任务并请求人类澄清的安全调度能力。 |
| 2026-07-29 | Meta | [HumanCLAW](https://arxiv.org/abs/2607.27180) | 在保留物理后果的身体行动环境中分离高层动作决策与低层平衡/电机控制，评估VLM具身决策。 |
| 2026-07-20 | Alibaba DAMO | [RynnBrain 1.1](https://arxiv.org/abs/2607.17977) | 进一步加入接触点预测、三维 grounding 和跨本体动作掩码，连接具身理解与可执行动作。 |
| 2026-07-16 | Xiaomi | [Xiaomi-Robotics-1](https://arxiv.org/abs/2607.15330) | 把真实机器人轨迹扩展至十万小时以上，研究数据规模增长对视觉语言动作策略与泛化能力的影响。 |
| 2026-07-16 | NVIDIA | [RoboTTT](https://arxiv.org/abs/2607.15275) | 通过测试时训练把视觉动作历史压缩到快速权重，使机器人策略支持 8K 步上下文和长时任务。 |
| 2026-07-14 | Tencent | [Hy-Embodied-VLM 1.0](https://arxiv.org/abs/2607.12894) | 围绕状态理解、动作转移与序列决策组织具身推理能力，支持物理世界 agent。 |
| 2026-07-13 | Xiaomi | [Xiaomi-Robotics-U0](https://arxiv.org/abs/2607.11643) | 以统一多模态世界模型合成机器人场景，强调多视角一致性、几何关系与机器人本体约束。 |
| 2026-07-09 | Microsoft | [FlowDAgger](https://arxiv.org/abs/2607.08877) | 把人类动作纠正反演成冻结生成策略的噪声监督，训练小型潜在策略快速适配并保留预训练技能。 |
| 2026-07-09 | Ant Group / Robbyant | [LingBot-VA 2.0](https://arxiv.org/abs/2607.08639) | 从头进行因果视频动作预训练，使用语义动作 tokenizer、稀疏 MoE 和异步未来推理，并以最新观察重新校准。 |
| 2026-07-08 | Ant Group / Robbyant | [LingBot-Video](https://arxiv.org/abs/2607.07675) | 采用稀疏 MoE 视频主干、机器人导向的数据筛选和物理合理性奖励，将生成预训练向具身任务靠拢。 |
| 2026-07-08 | Ant Group / Robbyant | [LingBot-World 2.0](https://arxiv.org/abs/2607.07534) | 用因果预训练与蒸馏扩大交互时长和响应速度，并通过 agent 调度角色行为与环境元素。 |
| 2026-07-07 | Ant Group / Robbyant | [LingBot-VLA 2.0](https://arxiv.org/abs/2607.06403) | 扩大到机器人与人类视频混合训练，扩展头腰底盘与灵巧手动作空间，用未来语义和深度辅助学习动态。 |
| 2026-07-06 | Ant Group / Robbyant | [LingBot-Vision](https://arxiv.org/abs/2607.05247) | 通过自监督边界建模学习稠密空间视觉 token，使表征保留几何细节并服务深度、分割等任务。 |
| 2026-07-01 | AMAP CV Lab | [ABot-M0.5](https://arxiv.org/abs/2607.00678) | 用中间潜在动作对齐局部视觉变化，以双层 MoT 分离底盘与机械臂控制，并通过 dream-forcing 在模型预测的视频上训练逆动力学。 |

## 2026-06

| 日期 | 公司 | 论文 / 技术报告 | 技术重点 |
|---|---|---|---|
| 2026-06-17 | Tencent Robotics X (collaboration) | [ImageWAM](https://arxiv.org/abs/2606.19531) | 从图像编辑主干取得当前到目标变化的 KV 特征，供流匹配动作专家使用，推理时不解码目标图像。 |
| 2026-06-16 | Alibaba / Qwen | [Qwen-RobotNav](https://arxiv.org/abs/2606.18112) | 为上层 agent 暴露任务模式、视觉历史和相机预算接口，以共享导航主干支持指令、找物与跟随。 |
| 2026-06-16 | Alibaba / Qwen | [Qwen-RobotManip](https://arxiv.org/abs/2606.17846) | 对齐表示、运动和行为，将公开机器人数据与人类手部视频合成为多本体轨迹，扩大可一致学习的训练语料。 |
| 2026-06-15 | Alibaba / Qwen | [Qwen-RobotWorld](https://arxiv.org/abs/2606.17030) | 以语言作为动作接口，通过双流扩散主干耦合视觉语言语义与视频潜变量，统一多类具身未来生成。 |
| 2026-06-12 | Tencent | [Hy-Embodied-0.5-VLA](https://arxiv.org/abs/2606.14409) | 把 VLA 放入包含数据采集、训练、记忆和实机部署的机器人学习流程，强调完整系统可用性。 |
| 2026-06-01 | NVIDIA | [Cosmos 3](https://arxiv.org/abs/2606.02800) | 统一文本、图像、视频、音频和动作，连接物理推理、视频生成、机器人策略及正逆动力学。 |

## 2026-05

| 日期 | 公司 | 论文 / 技术报告 | 技术重点 |
|---|---|---|---|
| 2026-05-28 | Alibaba / Qwen | [Qwen-VLA](https://arxiv.org/abs/2605.30280) | 通过本体提示、统一动作布局和分阶段训练，将操作、导航与语言理解统一在一个通用模型中。 |
| 2026-05-14 | NVIDIA | [SANA-WM](https://arxiv.org/abs/2605.15178) | 结合混合线性注意力、双分支相机控制和两阶段生成，以 2.6B 模型实现分钟级、720p 可控视频世界建模。 |
| 2026-05-12 | Microsoft | [Kairos](https://arxiv.org/abs/2605.11381) | 面向多机器人推理服务，把生成动作块和执行动作的异步闭环纳入调度，以降低任务端到端延迟。 |

## 2026-04

| 日期 | 公司 | 论文 / 技术报告 | 技术重点 |
|---|---|---|---|
| 2026-04-21 | XPeng Robotics | [UniT](https://arxiv.org/abs/2604.19734) | 探索统一物理语言，将人类动作、机器人策略学习和世界建模连接起来以支持人形控制。 |
| 2026-04-16 | Physical Intelligence | [π0.7](https://arxiv.org/abs/2604.15483) | 利用丰富多模态上下文训练可精确引导的通用机器人模型，组合已有技能处理新任务及跨本体任务。 |
| 2026-04-15 | Ant Group / Robbyant | [LingBot-Map](https://arxiv.org/abs/2604.14141) | 用几何上下文变换器持续聚合视频，进行流式三维重建，为空间记忆与具身定位提供地图。 |
| 2026-04-08 | Tencent | [HY-Embodied 0.5](https://arxiv.org/abs/2604.07430) | 训练面向物理世界的多模态基础模型，强化空间、时间与具身推理，作为机器人 agent 的认知组件。 |

## 2026-03

| 日期 | 公司 | 论文 / 技术报告 | 技术重点 |
|---|---|---|---|
| 2026-03-19（报告发布） | Physical Intelligence | [RLT](https://arxiv.org/abs/2604.23073) | 把 VLA 内部表征压缩成 RL token，通过轻量 actor-critic 在线细化精密操作，避免完整模型在线更新。 |
| 2026-03-03（报告发布） | Physical Intelligence | [MEM](https://www.pi.website/download/Mem.pdf) | 用短时视频记忆与长时文本记忆组合支撑长期任务、遮挡处理及上下文策略适应。 |
| 2026-03（报告发布） | Microsoft | [Offload or Overload](https://www.microsoft.com/en-us/research/wp-content/uploads/2026/03/Robotics_offloading.pdf) | 系统测量移动操作完整工作负载在机载、边缘和云GPU上的延迟、内存、耗电和网络权衡。 |

## 2026-02

| 日期 | 公司 | 论文 / 技术报告 | 技术重点 |
|---|---|---|---|
| 2026-02-17 | NVIDIA | [DreamZero](https://arxiv.org/abs/2602.15922) | 利用预训练视频扩散主干联合预测未来视频与机器人动作，通过世界动态先验学习零样本任务泛化。 |
| 2026-02-13 | Alibaba DAMO | [RynnBrain](https://arxiv.org/abs/2602.14979) | 把第一视角理解、时空定位、物理推理和规划汇入具身基础模型，再适配导航、规划或 VLA。 |
| 2026-02-13 | Xiaomi | [Xiaomi-Robotics-0](https://arxiv.org/abs/2602.12684) | 视觉语言与跨本体机器人数据共同预训练，后训练适配异步动作块，再对齐连续块的执行时刻以减少等待与抖动。 |
| 2026-02-11 | AMAP CV Lab | [Abot-M0](https://arxiv.org/abs/2602.11236) | 统一六个数据源构建UniACT；动作流形学习用DiT直接预测干净连续动作，并结合语义与几何感知。 |
| 2026-02-04 | Meta | [Interpreting Physics](https://arxiv.org/abs/2602.07050) | 解析视频世界模型如何表示运动与物理变量，发现中层出现明显物理信息可读性转变及分布式方向编码。 |

## 2026-01

| 日期 | 公司 | 论文 / 技术报告 | 技术重点 |
|---|---|---|---|
| 2026-01-29 | Ant Group / Robbyant | [LingBot-VA](https://arxiv.org/abs/2601.21998) | 视频和动作通过混合变换器联合建模，闭环持续引入真实观察，并并行执行动作预测和机器人运动。 |
| 2026-01-28 | Ant Group / Robbyant | [LingBot-World](https://arxiv.org/abs/2601.20540) | 从视频生成构建可交互世界模拟器，支持连续场景生成、上下文保持与实时用户控制。 |
| 2026-01-26 | Ant Group / Robbyant | [LingBot-VLA](https://arxiv.org/abs/2601.18692) | 用约两万小时、多种双臂配置的真实数据预训练通用策略，并配套面向适配效率的训练框架。 |
| 2026-01-25 | Ant Group / Robbyant | [LingBot-Depth](https://arxiv.org/abs/2601.17895) | 把深度传感器缺失与误差建模为掩码，用 RGB 上下文补全深度，并建立真实和仿真 RGB-D 数据流程。 |
| 2026-01-22 | NVIDIA | [Cosmos Policy](https://arxiv.org/abs/2601.16163) | 单阶段微调预训练视频模型，把动作、未来观测和值函数表示为潜在帧，实现控制与规划。 |
| 2026-01-07 | NVIDIA | [PointWorld](https://arxiv.org/abs/2601.03782) | 把机器人动作和环境变化统一为三维点流，从 RGB-D 观测预测动作引起的三维位移，用于跨机器人世界建模与 MPC。 |

## 来源与覆盖边界

论文与报告链接指向原文；公司归属、正式发布证据见 [结构化来源](../data/industry-news.json)。博客和公众号只用于发现与核对，不作为论文条目。Figure、Tesla 本轮未核实到满足条件的正式报告，不以产品新闻填充。历史论文保留在论文目录，原始论文更新归档见 [paper-updates.json](../data/paper-updates.json)。

## 维护审计

- [2026-12-07：初始导入与本次补全](2026-12-07.md)
- [三榜核验记录](../data/benchmark-audit.json)
- [初始书目六项补全](../data/import-resolved.json)
