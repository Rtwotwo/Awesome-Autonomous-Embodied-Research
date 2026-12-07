# Model Reading Notes

每条记录区分方法、评测条件和解释边界。来源为原始摘要、项目及注明的论文表格；这不是独立实验复现。

[技术路线综述](model-landscape-2026.md) · [完整论文目录](../README.md#papers)

## FAR-1

[FAR-1: a robotics-native omni-model](https://far.amazon/FAR_1_tech_report.pdf) · 2026-12-04 · 已核查报告与官方说明中的方法及评测范围；未独立复现

采用多模态MoE变换器、视觉编码器和多种解码器，覆盖几何、分割、视觉推理和生成评测。

**解释边界。** 报告主要验证感知/理解/生成，明确更广泛机器人能力留待后续；不能写成已经验证通用闭环操作SOTA。


[来源 1](https://far.amazon/FAR_1_tech_report.pdf) · [来源 2](https://far.amazon/)

## Xiaomi-Robotics-U1

[Xiaomi-Robotics-U1: Controllable Multi-View Generation and Editing for Embodied Intelligence](https://arxiv.org/abs/2612.01730) · 2026-12-01 · 原始摘要、项目说明及注明的评测章节；未独立复现

面向具身场景进行可控多视角生成和编辑，将场景变化与跨视角关系纳入合成。

**解释边界。** 应归入世界模型与数据合成；不能把视频编辑演示写成真实机器人操作成功率。


[来源 1](https://arxiv.org/abs/2612.01730) · [来源 2](https://robotics.xiaomi.com/xiaomi-robotics-u1.html)

## ATLAS

[ATLAS: Agentic Harness for Whole-Body Intelligence from Human Video](https://arxiv.org/abs/2611.39194) · 2026-11-29 · 原始摘要、项目说明及注明的评测章节；未独立复现

agent 将单个人类视频分成导航与交互阶段，编辑动作参考交给冻结全身跟踪器，并在执行时学习纠偏。

**解释边界。** 项目注明工作在 Berkeley 完成、与 NVIDIA 学术合作；SIMPLE 三任务和实机拾取结果不代表所有全身任务。


[来源 1](https://arxiv.org/abs/2611.39194) · [来源 2](https://atlas-humanoid.github.io/)

## CogACT2

[CogACT2: Pretraining Simple Vision-Language-Action Models for Strong and Generalizable Robotic Manipulation](https://arxiv.org/abs/2611.37948) · 2026-11-27 · 原始摘要、项目说明及注明的评测章节；未独立复现

标定异构示范并统一到相机坐标动作空间；ImageAct把静态图像几何转成机器人运动目标，扩展预训练监督。

**解释边界。** 在仿真与三个实机平台评估；跨数据、动作坐标与后训练预算的数字不能当统一排行榜。


[来源 1](https://arxiv.org/abs/2611.37948) · [来源 2](https://microsoft.github.io/CogACT2/)

## LingBot-Navi

[Scene-aware Navigation with Spatial Memory](https://arxiv.org/abs/2611.35914) · 2026-11-26 · 原始摘要、项目说明及注明的评测章节；未独立复现

利用带空间记忆的场景表示支持导航，在跨时间观测中维持环境结构和行动上下文。

**解释边界。** 需要区分导航基准中的感知、记忆与规划贡献，并保留传感器和路径评测条件。


[来源 1](https://arxiv.org/abs/2611.35914) · [来源 2](https://technology.robbyant.com/lingbot-navi)

## LingBot-Map 2.0

[Reconsolidatable Streaming 3D Reconstruction](https://arxiv.org/abs/2611.36099) · 2026-11-26 · 原始摘要、项目说明及注明的评测章节；未独立复现

下层保持流式处理，上层在因果与双向注意力之间切换，重新处理关键帧并更新缓存以校正累计漂移。

**解释边界。** 重整关键帧会增加计算，需比较同等序列长度、触发频率与内存预算。


[来源 1](https://arxiv.org/abs/2611.36099) · [来源 2](https://technology.robbyant.com/lingbot-map-v2)

## RoboARC

[RoboARC: Physical Puzzles for Robotic Manipulation under Spatial Constraints](https://arxiv.org/abs/2611.33390) · 2026-11-24 · 原始摘要、项目说明及注明的评测章节；未独立复现

MuJoCo内6类约束、3种机器人，冻结场景、物理评分器和可逐比特复现的参考解。

**解释边界。** 特权86%与标准43%属于不同信息条件不能横比；四个VLA零成功只针对18个单臂零样本题，不能泛化为所有操作任务。


[来源 1](https://arxiv.org/abs/2611.33390) · [来源 2](https://www.microsoft.com/en-us/research/publication/roboarc-physical-puzzles-for-robotic-manipulation-under-spatial-constraints/) · [来源 3](https://roboarc.embodied-first-exam.ai)

## SANA-Robot

[SANA-Robot: Efficient World Action Model with Hybrid Memory](https://arxiv.org/abs/2611.28943) · 2026-11-21 · 原始摘要、项目说明及注明的评测章节；未独立复现

将线性全局记忆与滑动窗口注意力结合，用历史状态服务长时序世界与动作建模。

**解释边界。** 作者报告的记忆消融 48.8% 不是官方 Memory 栏；硬件相关延迟不能泛化至其他设备。

- **robodojo / SANA-Robot**：34.31 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 27.09%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2611.28943) · [来源 2](https://robodojo-benchmark.com/data/leaderboard.generated.json) · [来源 3](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/SANA_Robot/README.md) · [来源 4](https://nvlabs.github.io/Sana/Robot/)

## MWA-Phoenix

[Phoenix: Learning Scene Structure Representations for Generalizable World-Action Models](https://arxiv.org/abs/2611.24938) · 2026-11-18 · 原始摘要、项目说明及注明的评测章节；未独立复现

双教师向DINOv3蒸馏几何和时空知识；因果语义VAE压缩场景结构，与外观latent和动作联合预测。

**解释边界。** 约39k有效小时用于表示学习，WAM预训练使用机器人子集；每个benchmark分别后训练。

- **robodojo / MWA-Phoenix**：41.61 Task progress score；realworld · Policy；official-snapshot；快照 2026-12-05。完整成功率 30%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=realworld)
- **robotwin / MWA-Phoenix**：79.48 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 86.54%，C2R 72.42%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2611.24938) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/MWA_Phoenix/README.md) · [来源 3](https://openphoenix-team.github.io/Phoenix-pages/)

## ResWAM

[ResWAM: Learning What Changes, Not What Stays, for World-Action Models](https://arxiv.org/abs/2611.19559) · 2026-11-14 · 原始摘要、项目说明及注明的评测章节；未独立复现

在冻结视觉编码器的潜空间学习未来相对当前的变化量，联合动作流匹配减少静态背景建模负担。

**解释边界。** 作者报告 RoboDojo 13.41 Score / 9.40% SR 与本次官方 12.67 / 8.87 不同，必须分别注明来源；本条依据摘要/官方模型页，未完成全文逐表审计。

- **robodojo / ResWAM**：12.67 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 8.87%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2611.19559) · [来源 2](https://robodojo-benchmark.com/data/leaderboard.generated.json) · [来源 3](https://github.com/OPTML-Group/ResWAM)

## LingBot-Touch

[Learning Heterogeneous Tactile Representation for General Dexterous Manipulation](https://arxiv.org/abs/2611.12806) · 2026-11-09 · 原始摘要、项目说明及注明的评测章节；未独立复现

将压阻、磁性和视觉触觉传感器编码为统一 tactile token，再接入扩散策略或 VLA 增强接触操作。

**解释边界。** 触觉传感器覆盖和策略适配应分开评测；多传感器共享表示不意味着无需校准的新硬件迁移。


[来源 1](https://arxiv.org/abs/2611.12806) · [来源 2](https://technology.robbyant.com/lingbot-touch)

## GR00T 2

[GR00T 2: Scaling Robot Foundation Models for Generalization, Dexterity, and Adaptation](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf) · 2026-11-09 · 已核查报告与官方说明中的方法及评测范围；未独立复现

单一扩散变换器联合去噪视频与动作，按本体配置小型动作头；Turbo 通过紧凑表征和小模型支持全身移动操作。

**解释边界。** 50任务中40%为zero-shot试次成功率；40/50为至少成功一次的任务数，不能混同。五示范95%来自 LoRA 适配后评测。项目目前仍标注 Code Available in December。


[来源 1](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf) · [来源 2](https://research.nvidia.com/labs/gear/gr00t-2/) · [来源 3](https://blogs.nvidia.com/blog/robotics-simulation-advancements-corl/)

## SLA

[SLA: Scaling Spatial-Language-Action Model via Continual Pre-training](https://arxiv.org/abs/2611.08373) · 2026-11-05 · 原始摘要、项目说明及注明的评测章节；未独立复现

从pi0.5继续预训练，特征门控聚合多层视觉表征以对齐3D教师；保留后训练空间监督及概率状态dropout。

**解释边界。** 辅助几何模块仅用于训练，推理沿用原VLA；不是实测深度输入模型。

- **robodojo / SLA-Preview**：42.33 Task progress score；realworld · Policy；official-snapshot；快照 2026-12-05。完整成功率 33.89%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=realworld)
- **robotwin / SLA**：79.15 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 85.96%，C2R 72.34%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2611.08373) · [来源 2](https://sla.github.io/)

## Meituan-Robotics-0

[Meituan-Robotics-0: A Vision-Language-Action Foundation Model for Desktop Manipulation](https://arxiv.org/abs/2611.08577) · 2026-11-05 · 原始摘要、项目说明及注明的评测章节；未独立复现

离散动作预训练连接多模态语义，再转为连续流匹配控制；Rollback 将被替换策略与人类纠正配对用于后训练。

**解释边界。** 作者 RoboTwin 实验与 Clean50 官方快照条件可能不同；部署视频含加速播放。

- **robodojo / Meituan-Robotics-0**：21.68 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 15.73%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2611.08577)

## HumanWAM-Goal

[Open-HumanWAM: An Open Recipe for Scaling Human and Robot Experience for Embodied Foundation Models](https://arxiv.org/abs/2611.06817) · 2026-11-04 · 原始摘要、项目说明及注明的评测章节；未独立复现

50k小时第一视角数据配套手运动/语言标注；Goal版本混合人类与机器人数据，以视觉目标条件联合世界—动作生成。

**解释边界。** 榜单版本推理用GPT Image2.5外部目标图像及任务级agent参考标注；paper92.70/84.60与board92.66/86.50不是同一记录。

- **robotwin / HumanWAM-Goal**：89.58 Mean success (%)；cotrain · RGB · external goal；submitter-reported；快照 2026-12-02。C2C 92.66%，C2R 86.5%。 [原始结果](https://github.com/XPolicyLab/XPolicyLab/pull/232)

[来源 1](https://arxiv.org/abs/2611.06817) · [来源 2](https://dagroup-pku.github.io/open-humanwam/)

## Cosmos Simulation

[Interactive World Simulation with Cosmos for Physical AI](https://arxiv.org/abs/2611.06627) · 2026-11-04 · 原始摘要、项目说明及注明的评测章节；未独立复现

既支持直接预测动作视觉后果，也支持根据外部物理模拟器维护的状态生成观测。

**解释边界。** 报告同时覆盖驾驶和机器人；具身目录应突出导航/操作部分。视觉交互一致性不自动等于经过验证的接触物理精确性。


[来源 1](https://arxiv.org/abs/2611.06627) · [来源 2](https://research.nvidia.com/labs/cosmos-lab/cosmos-simulation/)

## RynnVLA-Latent

[RynnVLA-Latent: Scaling Robotic Manipulation Foundation Models with 3D-Grounded Latent Actions](https://arxiv.org/abs/2610.34356) · 2026-10-25 · 原始摘要、项目说明及注明的评测章节；未独立复现

借助三维运动线索与相机运动补偿学习潜在动作，扩大人类视频向机器人控制的预训练迁移。

**解释边界。** 需要区分动作 tokenizer、视频数据规模与后训练的贡献；LIBERO 与 LIBERO-Plus 各自保留。


[来源 1](https://arxiv.org/abs/2610.34356) · [来源 2](https://github.com/alibaba-damo-academy/RynnVLA-Latent)

## RynnUnify

[RynnUnify: Towards Unified Embodied Brain](https://arxiv.org/abs/2610.32965) · 2026-10-23 · 原始摘要、项目说明及注明的评测章节；未独立复现

交错视频语言推理连接空间理解与长时视觉规划，再扩展 agent 决策和世界动作模型。

**解释边界。** 世界动作结果来自选定 RoboCasa 复合任务和三项实机任务，不是整个 RoboCasa 或通用家务评测。


[来源 1](https://arxiv.org/abs/2610.32965) · [来源 2](https://alibaba-damo-academy.github.io/RynnUnify.github.io/)

## PrismWAM

[PrismWAM: Decoupling State Representations in World Action Models](https://arxiv.org/abs/2610.26564) · 2026-10-19 · 原始摘要、项目说明及注明的评测章节；未独立复现

语义RGB规划、物理深度rollout和动作解码解耦；未来RGB仅训练目标，推理联合生成深度与动作。

**解释边界。** 本榜需要实测深度；不要将初始RGB的摘要描述误解为完全RGB-only。

- **robotwin / PrismWAM**：70.57 Mean success (%)；cotrain · RGB-D；official-snapshot；快照 2026-12-02。C2C 87.98%，C2R 53.16%。 [原始结果](https://robotwin-platform.github.io/leaderboard)
- **robotwin / PrismWAM***：83.67 Mean success (%)；cotrain · RGB-D；official-snapshot；快照 2026-12-02。C2C 91.84%，C2R 75.5%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2610.26564) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/PrismWAM/README.md) · [来源 3](https://prism-wam.github.io/)

## PICA-WAM

[PICA-WAM: Visual Perturbation Invariance via Cross-Appearance Self-Alignment in World Action Models](https://arxiv.org/abs/2610.26813) · 2026-10-19 · 原始摘要、项目说明及注明的评测章节；未独立复现

EMA教师在原始视图提供深层目标，在线模型在扰动视图对齐浅层动作特征，强化任务无关外观不变性。

**解释边界。** 是一种可搭载多个WAM的训练框架；本榜adapter以InternW0-Delta为骨干，不能将所有骨干结果混用。

- **robotwin / PICA-WAM**：82.69 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 90.68%，C2R 74.7%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2610.26813) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/PICA_WAM/README.md) · [来源 3](https://github.com/YudeZou/PICA-WAM-release)

## Being-M0.7

[Being-M0.7: A Latent World-Action Model for Humanoid Robots](https://arxiv.org/abs/2610.11283) · 2026-10-08 · 原始摘要、项目说明及注明的评测章节；未独立复现

混合视频、动作及配对人类数据学习视觉运动先验，经机器人中训后，用门控交叉注意力动作专家输出全身命令。

**解释边界。** 人类动作不是可直接执行的关节指令；SIMPLE 与 Unitree G1 实机任务分别保留评测边界。


[来源 1](https://arxiv.org/abs/2610.11283) · [来源 2](https://research.beingbeyond.com/being-m07)

## VPP2

[Video Prediction Policy 2: Predict Better, Act Better](https://arxiv.org/abs/2610.10270) · 2026-10-07 · 原始摘要、项目说明及注明的评测章节；未独立复现

以预训练视频生成模型与动作分支联合学习，将视觉未来预测与机器人动作建模结合。

**解释边界。** RoboDojo 标准/随机泛化、Open 与总体平均须分列；高标准场景分数不代表开放任务已解决。

- **robodojo / VPP2**：39.26 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 32.26%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / VPP2-Preview**：31.4 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 25.62%。仅系列参考，不代表本论文精确 checkpoint。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2610.10270) · [来源 2](https://robodojo-benchmark.com/data/leaderboard.generated.json) · [来源 3](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/VPP2/README.md) · [来源 4](https://github.com/roboterax/video-prediction-policy-2)

## NAVA-WAM

[Native Action-Prior Learning from Videos for World Action Models](https://arxiv.org/abs/2610.03391) · 2026-10-02 · 原始摘要、项目说明及注明的评测章节；未独立复现

冻结Video-DiT时以结构化跨流注意力训练Action-DiT；后训练使用非对称注意力并缓存视觉特征，仅对动作迭代去噪。

**解释边界。** 实机93.3%仅3项任务各5次共15次；379.2ms为单H100服务端每次调用，15.8ms为按执行动作数归一化，不能混作闭环调用延迟。


[来源 1](https://arxiv.org/abs/2610.03391) · [来源 2](https://zhaochongan.github.io/projects/NAVA-WAM/)

## ViGAR

[Rethinking World-Action Model for Compositional and In-Context Robotic Manipulation](https://arxiv.org/abs/2610.02368) · 2026-10-01 · 原始摘要、项目说明及注明的评测章节；未独立复现

将任务分解为视觉子目标规划和子目标执行，执行器以子目标为条件共同生成未来视觉轨迹与动作。

**解释边界。** 真实实验为有限组合/上下文任务；不能从目标图像条件模型推断开放式语言任务通用成功。

- **robotwin / ViGAR**：74.51 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 82.0%，C2R 67.02%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2610.02368) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/ViGAR/README.md) · [来源 3](https://github.com/DAGroup-PKU/ViGAR)

## UniWAM

[UniWAM: Unified World-Action Model](https://arxiv.org/abs/2610.02054) · 2026-10-01 · 原始摘要、项目说明及注明的评测章节；未独立复现

联合物理推理、世界生成和动作预测；分别分配VQA、人类第一视角与机器人监督，结合历史动作初始化flow matching。

**解释边界。** 模型预训练和当前榜单后训练要区分；论文首发晚于榜单首次挂分。

- **robotwin / UniWAM**：71.34 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 75.12%，C2R 67.56%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2610.02054) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/UniWAM/README.md) · [来源 3](https://github.com/UniWAM/UniWAM)

## ProWAM

[World Action Modeling with Progressive Visual Planning](https://arxiv.org/abs/2610.02508) · 2026-10-01 · 原始摘要、项目说明及注明的评测章节；未独立复现

无动作视频预训练子目标预测，联合动作训练；单次视频主干前向缓存子目标特征，闭环重规划仅进行轻量动作去噪。

**解释边界。** LIBERO-Plus85.8%、RoboTwin随机75.7%、实机新环境70%是不同协议；RoboTwin clean85.8%不得混作随机配置。


[来源 1](https://arxiv.org/abs/2610.02508) · [来源 2](https://sii-ferenas.github.io/ProWAM-page/)

## EWAM

[EWAM: Emergent Depth-Wise Specialization in a Unified Embodied Model -- From Semantic Understanding through Visual Foresight to Action](https://arxiv.org/abs/2609.39973) · 2026-09-30 · 原始摘要、项目说明及注明的评测章节；未独立复现

非对称联合注意让动作token分层读取语义、当前/未来视觉和动作信息；无需层级标签即出现深度分工。

**解释边界。** depth-wise意指网络层深度，不是深度传感输入；预训练机器人/人类视频两种regime要区分。

- **robodojo / EWAM**：15.2 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 9.37%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / EWAM**：77.12 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 82.16%，C2R 72.08%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2609.39973) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/EWAM/README.md) · [来源 3](https://github.com/Wanghao00pro/EWAM)

## Discrete Forcing

[Discrete Forcing: Infusing Discrete Guidance into Continuous Denoising for Few-Step Action Experts](https://arxiv.org/abs/2609.39526) · 2026-09-30 · 原始摘要、项目说明及注明的评测章节；未独立复现

先预测离散粗动作结构，再指导连续动作细化；两个分支共享DiT，各执行一次前向。

**解释边界。** 少步优势不能等同于任意平台延迟优势；本榜随机场景仍明显弱于干净场景。

- **robotwin / Discrete Forcing**：35.26 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 59.32%，C2R 11.2%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2609.39526) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/Discrete_Forcing/README.md) · [来源 3](https://discrete-forcing.github.io/index.html)

## InternW0-Δ

[InternW0-$Δ$: A World Action Model Bridging Predictive Dynamics and Actions with 20K+ Hours of Open Data](https://arxiv.org/abs/2609.31394) · 2026-09-25 · 原始摘要、项目说明及注明的评测章节；未独立复现

将视频、语义和四维几何先验通过 MoT 汇入动作学习，以训练期未来监督形成可直接驱动动作的潜在表示。

**解释边界。** 几何教师和未来监督用于训练；部署无需每步生成未来视频。

- **robodojo / InternW0-Δ**：30.77 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 23.91%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / InternW0-Δ**：38.9 Task progress score；realworld · Policy；official-snapshot；快照 2026-12-05。完整成功率 31.7%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=realworld)

[来源 1](https://arxiv.org/abs/2609.31394)

## EmbodiedSWE

[EmbodiedSWE: Coding Agents for Long Horizon Dexterous Robotics](https://arxiv.org/abs/2609.27308) · 2026-09-23 · 原始摘要、项目说明及注明的评测章节；未独立复现

让编码 agent 在物理仿真中写程序、执行和调试长时灵巧任务，再把验证过的方案扩增为策略训练示范。

**解释边界。** 方案可能依赖任务实例和大量交互预算；实机迁移示例的覆盖有限，需同时报告成本与成功率。


[来源 1](https://arxiv.org/abs/2609.27308) · [来源 2](https://embodiedswe.github.io/)

## PatchWAM

[An Action Is Worth One Patch: Unified World-Action Modeling with PatchWAM](https://arxiv.org/abs/2609.25961) · 2026-09-22 · 原始摘要、项目说明及注明的评测章节；未独立复现

将连续动作通过固定映射写成视觉 patch，由同一个生成主干联合预测动作与未来，无需独立动作专家。

**解释边界。** 正式论文题名为 PatchWAM，不能将该 arXiv 号误挂到 Awomo；全数据实验含增广示范。

- **robotwin / PatchWAM**：79.14 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 91.56%，C2R 66.72%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2609.25961)

## MachEmbodied-U0

[MachEmbodied-U0: Unified Understanding and Generation Model for Embodied Intelligence](https://arxiv.org/abs/2609.25627) · 2026-09-22 · 原始摘要、项目说明及注明的评测章节；未独立复现

理解专家通过子任务和交互位置引导视觉动态与动作联合生成，借助多速率位置编码对齐不同频率。

**解释边界。** RGB、深度、法线和光流监督按数据可用性配置，不代表各基准输入相同。

- **robodojo / MachEmbodied-U0**：17.78 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 11.51%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2609.25627)

## ME-Brain-1.0

[ME-Brain-1.0: Memory, Cognition and Action for Evolving Embodied Intelligence](https://arxiv.org/abs/2609.24271) · 2026-09-21 · 原始摘要、项目说明及注明的评测章节；未独立复现

分层记忆、认知核心与事件驱动动作/世界预测组成系统，利用经验更新支持持续改进。

**解释边界。** 当前公开实现以 Action Model 训练/推理为主，不能将规划中的整套认知/机器人系统称为全部开源。

- **robodojo / ME-Brain-1.0**：21.67 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 15.99%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2609.24271) · [来源 2](https://robodojo-benchmark.com/data/leaderboard.generated.json) · [来源 3](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/ME_Brain_1/README.md) · [来源 4](https://github.com/MachEmbodied/Focus-VLWA)

## ME-Dex-1.0

[ME-Dex 1.0: Bringing Heterogeneous Tactile Sensing into World Action Modeling](https://arxiv.org/abs/2609.21449) · 2026-09-18 · 原始摘要、项目说明及注明的评测章节；未独立复现

视频、触觉和动作三个专家通过MoT共同flow matching；统一手模型/触觉编码器兼容异构触觉。

**解释边界。** Clean50训练额外收集触觉回放；榜单推理无实测触觉，置零并保留sensor mask。upstream新AE/VAE80.4/82.5不能覆盖官方78.85。

- **robotwin / ME-Dex-1.0**：78.85 Mean success (%)；cotrain · RGB · tactile replay；official-snapshot；快照 2026-12-02。C2C 89.58%，C2R 68.12%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2609.21449) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/ME_Dex_1_0/README.md) · [来源 3](https://github.com/MachEmbodied/ME-Dex-1.0)

## OpenWAM-α

[OpenWAM: An Open, Modular Exploration Towards Systematic World-Action Model Pretraining](https://arxiv.org/abs/2609.07398) · 2026-09-07 · 原始摘要、项目说明及注明的评测章节；未独立复现

模块化世界—动作预训练路线，公开模型与训练实现用于对比视频/动作建模设计。

**解释边界。** α 模型和框架论文对应；不能据同名方法替换后续版本的榜单值。

- **robodojo / OpenWAM-α**：17.18 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 11.92%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / OpenWAM-α**：37.6 Task progress score；realworld · Policy；official-snapshot；快照 2026-12-05。完整成功率 24.4%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=realworld)

[来源 1](https://arxiv.org/abs/2609.07398) · [来源 2](https://robodojo-benchmark.com/data/leaderboard.generated.json) · [来源 3](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/OpenWAM/README.md) · [来源 4](https://github.com/OpenWAM-Official/OpenWAM)

## SimpleMemVLA

[SimpleMemVLA: A Simple but Effective Native-Video Memory for Vision-Language-Action Models](https://arxiv.org/abs/2609.05533) · 2026-09-02 · 原始摘要、项目说明及注明的评测章节；未独立复现

直接保留带时间戳的视频历史作为 VLM 上下文，经子任务隐藏状态条件化动作头，执行期间预填相邻决策共享历史。

**解释边界。** 完整历史带来上下文与显存开销，速度依赖缓存复用；不能只以动作频率比较推理延迟。

- **robodojo / SimpleMemVLA**：12.58 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 9.27%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2609.05533)

## PredVLA

[PredVLA: Predictive Sensorimotor Modeling for Sub-Million-Parameter Robot Manipulation](https://arxiv.org/abs/2608.26673) · 2026-08-27 · 原始摘要、项目说明及注明的评测章节；未独立复现

采用分层递归预测编码，用预测误差在线修正潜在状态，在少量可训练参数下实现语言条件操作。

**解释边界。** 0.68M 指可训练部分而非全部冻结前端；三套均值 86.9 与四套均值 75.4 必须分开。

- **libero / PredVLA**：75.35 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2608.26673)

## τ0-VLA

[$τ_0$-VLA: a Hierarchical Robot Foundation Model with World-Model-Guided Test-Time Computation](https://arxiv.org/abs/2608.16885) · 2026-08-17 · 原始摘要、项目说明及注明的评测章节；未独立复现

上层根据执行记忆生成子任务，并在困难决策时通过世界模型搜索候选；下层执行动作，推理算力可随难度扩展。

**解释边界。** 增加搜索会增加延迟；子任务预测改善和闭环任务成功需分别记录。


[来源 1](https://arxiv.org/abs/2608.16885) · [来源 2](https://tau0-vla.github.io/)

## GigaBrain-0.7

[GigaBrain-0.7: Scaling Embodied Foundation Models to Emergent Capabilities with a Three-System Architecture](https://arxiv.org/abs/2608.15875) · 2026-08-16 · 原始摘要、项目说明及注明的评测章节；未独立复现

三系统统一理解、预测和动作；37,000+小时异构具身数据，一阶段联合对齐。

**解释边界。** 预训练量不与其他模型等同；官方榜单不是零样本结果。

- **robotwin / GigaBrain-0.7**：67.36 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 66.8%，C2R 67.92%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2608.15875) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/GigaBrain_0_7/README.md) · [来源 3](https://github.com/open-gigaai/giga-brain-0)

## G0.5

[G0.5: One Autoregressive Stream for Robot Reasoning and Action](https://arxiv.org/abs/2608.11739) · 2026-08-12 · 原始摘要、项目说明及注明的评测章节；未独立复现

用共享自回归解码器输出推理和动作 token，结合跨本体动作词表、原生思维链和视觉历史。

**解释边界。** RoboTwin 中未注明版本的 GalaxeaVLA 不能自动映射为 G0.5。

- **robodojo / GalaxeaVLA (G0.5)**：20.23 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 14.88%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2608.11739)

## 4D-WAM

[4D-WAM: Infusing Spatiotemporal Awareness into World Action Models through Trajectory Fields](https://arxiv.org/abs/2608.08023) · 2026-08-08 · 原始摘要、项目说明及注明的评测章节；未独立复现

通过相邻帧运动对齐和最终目的地对齐，将3D轨迹场时空知识注入WAM特征。

**解释边界。** 不可误用同名自动驾驶论文2608.10107；本方法是训练对齐策略。

- **robotwin / 4D-WAM**：61.65 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 81.5%，C2R 41.8%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2608.08023)

## KinRT

[Route by Kinematics, Act by Observation: Kinematics-Supervised Expert Routing in MoE-Augmented VLA](https://arxiv.org/abs/2607.26807) · 2026-07-29 · 原始摘要、项目说明及注明的评测章节；未独立复现

利用运动学信息选择路径，并以实时视觉观测预测动作。

**解释边界。** 适配器中少量任务/双配置实验不等同于 35 任务全量结果。

- **robodojo / KinRT**：13.02 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 8.8%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2607.26807) · [来源 2](https://robodojo-benchmark.com/data/leaderboard.generated.json) · [来源 3](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/KinRT/README.md) · [来源 4](https://github.com/gleeacast/KinRT)

## HumanCLAW

[HumanCLAW: Can Vision-Language Models Act Through a Body?](https://arxiv.org/abs/2607.27180) · 2026-07-29 · 原始摘要、项目说明及注明的评测章节；未独立复现

原子技能命令转换成亚秒全身连续动作；1218个第一视角长时寻找-导航-交互情节覆盖41室内场景。

**解释边界。** 9个VLM最佳16.8%来自这一仿真评测协议；低层执行误差被人为分离，不代表端到端实机系统可靠性。


[来源 1](https://arxiv.org/abs/2607.27180) · [来源 2](https://arxiv.org/html/2607.27180v2) · [来源 3](https://human-claw.github.io)

## Gemini Robotics 2 Safety

[Gemini Robotics 2: Safety Evaluations](https://storage.googleapis.com/deepmind-media/gemini-robotics/Gemini-Robotics-2-Safety.pdf) · 2026-07-29 · 已核查报告与官方说明中的方法及评测范围；未独立复现

提出 ASIMOV-Agentic，包含离线单步、多轮 VLA 工具仿真及 Apollo2 人形机器人停止行为评估。

**解释边界。** 报告明确聚焦高层语义安全与调度，不评估底层功能安全硬件、冗余机制或实时保障；不能作为完整模型架构报告或安全认证。


[来源 1](https://storage.googleapis.com/deepmind-media/gemini-robotics/Gemini-Robotics-2-Safety.pdf) · [来源 2](https://deepmind.google/blog/gemini-robotics-2-brings-whole-body-intelligence-to-robots/)

## WorldScape Policy 2.0

[WorldScape Policy 2.0: Empowering Steerable World Action Modeling with Reasoning-Augmented Memory and In-Context Learning](https://arxiv.org/abs/2607.18840) · 2026-07-21 · 原始摘要、项目说明及注明的评测章节；未独立复现

因果短时视觉记忆加事件级长期记忆，检索历史增强规划；ManipEvent-5M支持文本、目标图像和视频上下文控制。

**解释边界。** 自动模式和交互式视觉目标模式需单独比较；此模型维护有版本更新。

- **robotwin / WorldScape Policy 2.0**：61.71 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 84.92%，C2R 38.5%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2607.18840) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/WorldScape_Policy_2/README.md) · [来源 3](https://manifoldai-research.github.io/WorldScape-Policy/)

## RynnBrain 1.1

[RynnBrain 1.1: Towards More Capable and Generalizable Embodied Foundation Model](https://arxiv.org/abs/2607.17977) · 2026-07-20 · 原始摘要、项目说明及注明的评测章节；未独立复现

进一步加入接触点预测、三维 grounding 和跨本体动作掩码，连接具身理解与可执行动作。

**解释边界。** 122B-A10B 与较小模型的原生能力配置不同；VLM 与 VLA 的评测不得混排。


[来源 1](https://arxiv.org/abs/2607.17977) · [来源 2](https://github.com/alibaba-damo-academy/RynnBrain)

## Xiaomi-Robotics-1

[Xiaomi-Robotics-1: Scaling Vision-Language-Action Models with over 100K Hours of Real-World Trajectories](https://arxiv.org/abs/2607.15330) · 2026-07-16 · 原始摘要、项目说明及注明的评测章节；未独立复现

把真实机器人轨迹扩展至十万小时以上，研究数据规模增长对视觉语言动作策略与泛化能力的影响。

**解释边界。** 需同时核对预训练覆盖、下游适配量和实际控制频率，不能仅按数据小时数判断能力。

- **robodojo / Xiaomi-Robotics-1**：20.07 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 13.93%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2607.15330) · [来源 2](https://robotics.xiaomi.com/xiaomi-robotics-1.html)

## RoboTTT

[RoboTTT: Context Scaling for Robot Policies](https://arxiv.org/abs/2607.15275) · 2026-07-16 · 原始摘要、项目说明及注明的评测章节；未独立复现

递归快速权重状态配合 sequence action forcing 和截断反向传播；探索视频示范上下文模仿与在线策略改善。

**解释边界。** 87% 是相对于单步上下文基线的相对性能改善，不是绝对成功率；长时组装结论限定于作者任务和试验数。


[来源 1](https://arxiv.org/abs/2607.15275) · [来源 2](https://research.nvidia.com/labs/gear/robottt/)

## Hy-Embodied-VLM 1.0

[Hy-Embodied-VLM-1.0: Efficient Physical-World Agents](https://arxiv.org/abs/2607.12894) · 2026-07-14 · 原始摘要、项目说明及注明的评测章节；未独立复现

围绕状态理解、动作转移与序列决策组织具身推理能力，支持物理世界 agent。

**解释边界。** VLM 推理能力与低层动作执行分开；静态问答提升不能证明闭环成功率提升。


[来源 1](https://arxiv.org/abs/2607.12894) · [来源 2](https://github.com/Tencent-Hunyuan/HY-Embodied)

## Xiaomi-Robotics-U0

[Xiaomi-Robotics-U0: Unified Embodied Synthesis with World Foundation Model](https://arxiv.org/abs/2607.11643) · 2026-07-13 · 原始摘要、项目说明及注明的评测章节；未独立复现

以统一多模态世界模型合成机器人场景，强调多视角一致性、几何关系与机器人本体约束。

**解释边界。** 合成质量与策略训练收益是两层证据；该模型本身不等于闭环动作策略。


[来源 1](https://arxiv.org/abs/2607.11643) · [来源 2](https://robotics.xiaomi.com/xiaomi-robotics-u0.html)

## LingBot-VA 2.0

[Native Video-Action Pretraining for Generalizable Robot Control](https://arxiv.org/abs/2607.08639) · 2026-07-09 · 原始摘要、项目说明及注明的评测章节；未独立复现

从头进行因果视频动作预训练，使用语义动作 tokenizer、稀疏 MoE 和异步未来推理，并以最新观察重新校准。

**解释边界。** 上下文示范和已有任务后训练不能混同无训练的新任务能力；推理服务频率与动作执行频率分别记录。


[来源 1](https://arxiv.org/abs/2607.08639) · [来源 2](https://technology.robbyant.com/lingbot-va-v2)

## FlowDAgger

[FlowDAgger: Human-in-the-Loop Adaptation of Generative Robot Policies in Latent Space](https://arxiv.org/abs/2607.08877) · 2026-07-09 · 原始摘要、项目说明及注明的评测章节；未独立复现

逆时间积分加局部优化求解 action inversion，潜在策略回归噪声目标以引导流匹配/扩散策略。

**解释边界。** 仿真与单臂/双臂实机的少量干预协议；需要人类及时纠正，保留能力结论限定于所测held-out任务。


[来源 1](https://arxiv.org/abs/2607.08877) · [来源 2](https://microsoft.github.io/FlowDAgger/) · [来源 3](https://github.com/microsoft/FlowDAgger)

## LingBot-World 2.0

[Infinite Worlds with Versatile Interactions](https://arxiv.org/abs/2607.07534) · 2026-07-08 · 原始摘要、项目说明及注明的评测章节；未独立复现

用因果预训练与蒸馏扩大交互时长和响应速度，并通过 agent 调度角色行为与环境元素。

**解释边界。** 开放式视觉世界的交互能力与真实机器人可执行动作空间不同。


[来源 1](https://arxiv.org/abs/2607.07534) · [来源 2](https://technology.robbyant.com/lingbot-world-v2)

## LingBot-Video

[Scaling Mixture-of-Experts Video Pretraining for Embodied Intelligence](https://arxiv.org/abs/2607.07675) · 2026-07-08 · 原始摘要、项目说明及注明的评测章节；未独立复现

采用稀疏 MoE 视频主干、机器人导向的数据筛选和物理合理性奖励，将生成预训练向具身任务靠拢。

**解释边界。** 视频基础模型的生成指标不能替代下游控制成功率；需要单独验证适配收益。


[来源 1](https://arxiv.org/abs/2607.07675) · [来源 2](https://technology.robbyant.com/lingbot-video)

## LingBot-VLA 2.0

[From Foundation to Application: Improving VLA Models in Practice](https://arxiv.org/abs/2607.06403) · 2026-07-07 · 原始摘要、项目说明及注明的评测章节；未独立复现

扩大到机器人与人类视频混合训练，扩展头腰底盘与灵巧手动作空间，用未来语义和深度辅助学习动态。

**解释边界。** GM-100 的具体评测子集和 generalist 设置需要与前代区分；行动自由度增加不自动证明跨本体零样本。


[来源 1](https://arxiv.org/abs/2607.06403) · [来源 2](https://technology.robbyant.com/lingbot-vla-v2)

## LingBot-Vision

[Vision Pretraining for Dense Spatial Perception](https://arxiv.org/abs/2607.05247) · 2026-07-06 · 原始摘要、项目说明及注明的评测章节；未独立复现

通过自监督边界建模学习稠密空间视觉 token，使表征保留几何细节并服务深度、分割等任务。

**解释边界。** 发布的视觉骨干与下游任务头不是同一产物；需分别检查各任务适配与权重。


[来源 1](https://arxiv.org/abs/2607.05247) · [来源 2](https://technology.robbyant.com/lingbot-vision)

## InternVLA-A1.5

[InternVLA-A1.5: Unifying Understanding, Latent Foresight, and Action for Compositional Generalization](https://arxiv.org/abs/2607.04988) · 2026-07-06 · 原始摘要、项目说明及注明的评测章节；未独立复现

理解、潜在未来预测和动作联合训练；通过视频教师蒸馏潜在预见能力，推理时移除视频分支。

**解释边界。** 教师蒸馏与在线生成视频不同；不能把训练时视频监督描述为每步部署视频 rollout。

- **robodojo / InternVLA-A1.5**：11.15 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 7.14%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2607.04988) · [来源 2](https://robodojo-benchmark.com/data/leaderboard.generated.json) · [来源 3](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/InternVLA_A1_5/README.md) · [来源 4](https://github.com/InternRobotics/InternVLA-A-series)

## RoboDojo

[RoboDojo: A Unified Sim-and-Real Benchmark for Comprehensive Evaluation of Generalist Robot Manipulation Policies](https://arxiv.org/abs/2607.04434) · 2026-07-05 · 原始摘要、项目说明及注明的评测章节；未独立复现

统一仿真与真实机器人评测，覆盖泛化、精度、长时任务、记忆与开放词汇，并提供统一策略接口。

**解释边界。** 仿真、真实、Agent 和不同平均方式不可混排；榜单快照与原论文试验日期不同。


[来源 1](https://arxiv.org/abs/2607.04434) · [来源 2](https://robodojo-benchmark.com/)

## ABot-M0.5

[ABot-M0.5: Unified Mobility-and-Manipulation World Action Model](https://arxiv.org/abs/2607.00678) · 2026-07-01 · 原始摘要及官方技术报告发布说明；未独立复现

用中间潜在动作对齐局部视觉变化，以双层 MoT 分离底盘与机械臂控制，并通过 dream-forcing 在模型预测的视频上训练逆动力学。

**解释边界。** 移动和操作子空间、训练与推理分布均需对齐。作者全数据基准结果不能替换 Clean50 榜单中的 ABot-M0 前代成绩。


[来源 1](https://arxiv.org/abs/2607.00678) · [来源 2](https://github.com/amap-cvlab/ABot-Manipulation)

## Behavior Prompting Policy

[What Enables In-Context Behavior Prompting for Manipulation?](https://arxiv.org/abs/2606.30457) · 2026-06-29 · 原始摘要、项目说明及注明的评测章节；未独立复现

把带动作的机器人示范作为上下文提示，分析任务多样性和细粒度示范对新任务适应的作用。

**解释边界。** 任务多样性不足时提示可能弱于语言条件；LIBERO-90 训练与普通四套训练不同。

- **libero / Behavior Prompting Policy (BPP)**：97.48 Success (%)；Community · 4 suites · verification pending；source-conflict；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2606.30457)

## EventVLA

[EventVLA: Event-Driven Visual Evidence Memory for Long-Horizon Vision-Language-Action Policies](https://arxiv.org/abs/2606.20092) · 2026-06-18 · 原始摘要、项目说明及注明的评测章节；未独立复现

用基础视觉锚点和未来关键帧概率建立稀疏证据记忆，保留随后可能被遮挡的任务线索。

**解释边界。** RoboTwin-MeM记忆任务和普通50任务榜单不同。

- **robodojo / EventVLA**：4.97 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 2.81%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / EventVLA**：40.66 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 65.58%，C2R 15.74%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2606.20092) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/EventVLA/README.md) · [来源 3](https://ganlin-yang.github.io/EventVLA.github.io/)

## ImageWAM

[ImageWAM: Do World Action Models Really Need Video Generation, or Just Image Editing?](https://arxiv.org/abs/2606.19531) · 2026-06-17 · 原始摘要、项目说明及注明的评测章节；未独立复现

从图像编辑主干取得当前到目标变化的 KV 特征，供流匹配动作专家使用，推理时不解码目标图像。

**解释边界。** 论文 RoboTwin 主结果含随机训练数据；不能和只用 clean 示范的官方榜单比较。LIBERO-Plus 与原始 LIBERO 分开。

- **libero / ImageWAM**：98.4 Success (%)；Primary · ImageWAM；primary-table-checked；快照 2026-11-30。 [原始结果](https://arxiv.org/html/2606.19531#S4.T2)

[来源 1](https://arxiv.org/abs/2606.19531) · [来源 2](https://arxiv.org/html/2606.19531)

## Qwen-RobotNav

[Qwen-RobotNav Technical Report: A Scalable Navigation Model Designed for an Agentic Navigation System](https://arxiv.org/abs/2606.18112) · 2026-06-16 · 原始摘要、项目说明及注明的评测章节；未独立复现

为上层 agent 暴露任务模式、视觉历史和相机预算接口，以共享导航主干支持指令、找物与跟随。

**解释边界。** 参数化观察策略与高层规划器共同影响结果；导航成功率与机器人操作成功率不同。


[来源 1](https://arxiv.org/abs/2606.18112) · [来源 2](https://github.com/QwenLM/Qwen-RobotNav)

## Qwen-RobotManip

[Qwen-RobotManip Technical Report: Alignment Unlocks Scale for Robotic Manipulation Foundation Models](https://arxiv.org/abs/2606.17846) · 2026-06-16 · 原始摘要、项目说明及注明的评测章节；未独立复现

对齐表示、运动和行为，将公开机器人数据与人类手部视频合成为多本体轨迹，扩大可一致学习的训练语料。

**解释边界。** 报告重点为 OOD 泛化；公开报告和演示不等于已发布完整权重，不能把作者 OOD 数字替代官方榜单。


[来源 1](https://arxiv.org/abs/2606.17846) · [来源 2](https://github.com/QwenLM/Qwen-RobotManip)

## Qwen-RobotWorld

[Qwen-RobotWorld Technical Report: Unifying Embodied World Modeling through Language-Conditioned Video Generation](https://arxiv.org/abs/2606.17030) · 2026-06-15 · 原始摘要、项目说明及注明的评测章节；未独立复现

以语言作为动作接口，通过双流扩散主干耦合视觉语言语义与视频潜变量，统一多类具身未来生成。

**解释边界。** 生成模型的榜单成绩不能直接解释为控制成绩；策略训练、虚拟评估和规划应用需要分别验证。


[来源 1](https://arxiv.org/abs/2606.17030) · [来源 2](https://qwen.ai/blog?id=qwen-robotworld)

## Hy-Embodied-0.5-VLA

[Hy-Embodied-0.5-VLA: From Vision-Language-Action Models to a Real-World Robot Learning Stack](https://arxiv.org/abs/2606.14409) · 2026-06-12 · 原始摘要、项目说明及注明的评测章节；未独立复现

把 VLA 放入包含数据采集、训练、记忆和实机部署的机器人学习流程，强调完整系统可用性。

**解释边界。** UMI 数据与部署栈配置会影响成绩；不能用模型名替代执行频率和输入配置。

- **robodojo / Hy-Embodied-0.5-VLA**：13.07 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 8.8%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2606.14409) · [来源 2](https://github.com/Tencent-Hunyuan/Hy-Embodied-0.5-VLA)

## AHA-WAM

[AHA-WAM:Asynchronous Horizon-Adaptive World-Action Modeling with Observation-Guided Context Routing](https://arxiv.org/abs/2606.09811) · 2026-06-08 · 原始摘要、项目说明及注明的评测章节；未独立复现

低频视频规划器保留滚动KV记忆，高频动作DiT查询上下文；偏移训练和观察引导路由支持异步执行。

**解释边界。** 论文92.8%不是本榜Clean50协议结果；当前clean64.32/random3.2呈大幅外观泛化落差。

- **robodojo / AHA-WAM**：4.82 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 2.39%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / AHA-WAM**：33.76 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 64.32%，C2R 3.2%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2606.09811) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/AHA_WAM/README.md) · [来源 3](https://github.com/serene-sivy/AHA-WAM)

## Cosmos 3

[Cosmos 3: Omnimodal World Models for Physical AI](https://arxiv.org/abs/2606.02800) · 2026-06-01 · 原始摘要、项目说明及注明的评测章节；未独立复现

共享全模态主干支撑理解、生成、仿真和动作任务；发布多种模态能力与机器人策略评测。

**解释边界。** 不同任务有不同后训练与评估协议；开放模型榜单表述应注明报告时间及基准范围，不能直接概括真实机器人通用可靠性。


[来源 1](https://arxiv.org/abs/2606.02800) · [来源 2](https://research.nvidia.com/labs/cosmos-lab/cosmos3/)

## Qwen-VLA

[Qwen-VLA: Unifying Vision-Language-Action Modeling across Tasks, Environments, and Robot Embodiments](https://arxiv.org/abs/2605.30280) · 2026-05-28 · 原始摘要、项目说明及注明的评测章节；未独立复现

通过本体提示、统一动作布局和分阶段训练，将操作、导航与语言理解统一在一个通用模型中。

**解释边界。** LIBERO 97.9 为跨本体联合训练后的 Instruct 模型，不是各套独立微调；没有四套分项就保留为空。

- **libero / Qwen-VLA-Instruct**：97.9 Success (%)；Primary · Qwen-VLA-Instruct；primary-table-checked；快照 2026-11-30。 [原始结果](https://arxiv.org/html/2605.30280v1#S5.T4)

[来源 1](https://arxiv.org/abs/2605.30280) · [来源 2](https://github.com/QwenLM/Qwen-VLA)

## Dexora

[Dexora: Open-source VLA for High-DoF Bimanual Dexterity](https://arxiv.org/abs/2605.18722) · 2026-05-18 · 原始摘要、项目说明及注明的评测章节；未独立复现

结合双臂双手遥操作、匹配本体的仿真数据与示范质量判别，对高自由度扩散策略进行加权训练。

**解释边界。** 灵巧双手与低维夹爪任务复杂度不同；仿真与实机数据贡献需要独立消融。

- **robodojo / Dexora-1B**：0.38 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 0.02%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2605.18722)

## SANA-WM

[SANA-WM: Efficient Minute-Scale World Modeling with Hybrid Linear Diffusion Transformer](https://arxiv.org/abs/2605.15178) · 2026-05-14 · 原始摘要、项目说明及注明的评测章节；未独立复现

Gated DeltaNet 与 softmax 注意力结合；从公开视频恢复尺度一致的 6-DoF 相机姿态，配合长视频精修和蒸馏。

**解释边界。** 核心验证为相机控制和视觉生成；相机轨迹遵循不等于已验证机器人接触动力学或闭环操作成功率。


[来源 1](https://arxiv.org/abs/2605.15178) · [来源 2](https://nvlabs.github.io/Sana/WM/)

## RotVLA

[RotVLA: Rotational Latent Action for Vision-Language-Action Model](https://arxiv.org/abs/2605.13403) · 2026-05-13 · 原始摘要、项目说明及注明的评测章节；未独立复现

通过旋转潜在动作表示将视频中的变化与机器人策略学习联系起来，探索动作抽象的迁移。

**解释边界。** 四套共同微调与数据过滤影响结果，需保持原文训练协议。

- **libero / RotVLA**：98.2 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2605.13403)

## Realtime-VLA FLASH

[Realtime-VLA FLASH: Speculative Inference Framework for Diffusion-based VLAs](https://arxiv.org/abs/2605.13778) · 2026-05-13 · 原始摘要、项目说明及注明的评测章节；未独立复现

利用动作推测与高效推理实现加速，减少扩散类 VLA 的动作生成等待。

**解释边界。** 这是推理系统变体；平均延迟、硬件和动作执行长度需一起比较。

- **libero / FLASH + Triton-π0**：93.8 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2605.13778) · [来源 2](https://dexmal.github.io/realtime-vla-flash)

## Kairos

[Kairos: A Scalable Serving System for Physical AI](https://arxiv.org/abs/2605.11381) · 2026-05-12 · 原始摘要、项目说明及注明的评测章节；未独立复现

服务系统主动参与执行阶段，利用机器人执行期间的推理安排和集群资源共享。

**解释边界。** 31.8–66.5%是作者负载下相对既有数字AI服务方案的延迟下降，不代表策略成功率增幅。


[来源 1](https://arxiv.org/abs/2605.11381) · [来源 2](https://www.microsoft.com/en-us/research/publication/kairos-a-scalable-serving-system-for-physical-ai/)

## MolmoAct2

[MolmoAct2: Action Reasoning Models for Real-world Deployment](https://arxiv.org/abs/2605.02881) · 2026-05-04 · 原始摘要、项目说明及注明的评测章节；未独立复现

以具身推理骨干、开放动作 tokenizer 和 KV 条件化连续动作专家组织控制，并增量更新发生变化区域的深度推理。

**解释边界。** 开放数据、模型和训练栈要分别核对；几何推理时间与动作专家时间不能相互替代。

- **robodojo / MolmoAct2**：8.99 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 5.03%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2605.02881)

## Being-H0.7

[Being-H0.7: A Latent World-Action Model from Egocentric Videos](https://arxiv.org/abs/2605.00078) · 2026-04-30 · 原始摘要、项目说明及注明的评测章节；未独立复现

训练时用未来观测后验分支监督当前观测先验的潜在推理 token，部署仅保留先验而不生成未来帧。

**解释边界。** 要检验收益来自未来对齐还是数据与主干扩展；低成本潜在推理不等于已证明正确的物理动力学。


[来源 1](https://arxiv.org/abs/2605.00078) · [来源 2](https://beingbeyond.com/research/being-h07/)

## X-WAM

[Unified 4D World Action Modeling from Video Priors with Asynchronous Denoising](https://arxiv.org/abs/2604.26694) · 2026-04-29 · 原始摘要、项目说明及注明的评测章节；未独立复现

联合多视角RGB-D未来和动作；异步去噪让动作分支少步输出、视频分支保留更多采样。

**解释边界。** 论文原始RoboTwin分数和当前Clean50榜单不应互换；深度预测并不等于实测深度输入。

- **robodojo / X-WAM**：7.69 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 3.83%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / X-WAM**：47.91 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 69.98%，C2R 25.84%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2604.26694) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/X_WAM/README.md) · [来源 3](https://sharinka0715.github.io/X-WAM/)

## RLT

[RL Token: Bootstrapping Online RL with Vision-Language-Action Models](https://arxiv.org/abs/2604.23073) · 2026-04-24 · 原始摘要、项目说明及注明的评测章节；未独立复现

先训练编码器解码器瓶颈，冻结后用小策略头改写 VLA 参考动作块并约束探索。

**解释边界。** 四项实机接触密集任务的关键阶段加速最高3倍；15分钟指实际机器人数据，示例总训练含复位开销约2小时。官方PDF本轮web解析失败，正式题名由arXiv核验。


[来源 1](https://arxiv.org/abs/2604.23073) · [来源 2](https://www.pi.website/research/rlt) · [来源 3](https://www.pi.website/download/rlt.pdf)

## UniT

[UniT: Toward a Unified Physical Language for Human-to-Humanoid Policy Learning and World Modeling](https://arxiv.org/abs/2604.19734) · 2026-04-21 · 原始摘要、项目说明及注明的评测章节；未独立复现

探索统一物理语言，将人类动作、机器人策略学习和世界建模连接起来以支持人形控制。

**解释边界。** 人类到机器人映射依赖本体与动作表示，需区分运动先验和直接可执行的控制命令。


[来源 1](https://arxiv.org/abs/2604.19734) · [来源 2](https://xpeng-robotics.github.io/unit/)

## π0.7

[$π_{0.7}$: a Steerable Generalist Robotic Foundation Model with Emergent Capabilities](https://arxiv.org/abs/2604.15483) · 2026-04-16 · 原始摘要、项目说明及注明的评测章节；未独立复现

以详细语言、子目标图像、策略/质量元数据消解混合数据歧义，同时学习示范、自主成功和失败轨迹、人类视频与网络多模态数据。

**解释边界。** 论文多机器人与灵巧、语言遵循、组合泛化任务表现不能等同所有家务零样本解决；应区分外部高层策略/世界模型提供的引导与底层自主能力。


[来源 1](https://arxiv.org/abs/2604.15483) · [来源 2](https://www.pi.website/download/pi07.pdf) · [来源 3](https://www.pi.website/pi07)

## LingBot-Map

[LingBot-Map: Geometric Context Transformer for Streaming 3D Reconstruction](https://arxiv.org/abs/2604.14141) · 2026-04-15 · 原始摘要、项目说明及注明的评测章节；未独立复现

用几何上下文变换器持续聚合视频，进行流式三维重建，为空间记忆与具身定位提供地图。

**解释边界。** 长序列漂移和在线延迟是部署约束；重建结果不能作为导航到达率。


[来源 1](https://arxiv.org/abs/2604.14141) · [来源 2](https://technology.robbyant.com/lingbot-map)

## HY-Embodied 0.5

[HY-Embodied-0.5: Embodied Foundation Models for Real-World Agents](https://arxiv.org/abs/2604.07430) · 2026-04-08 · 原始摘要、项目说明及注明的评测章节；未独立复现

训练面向物理世界的多模态基础模型，强化空间、时间与具身推理，作为机器人 agent 的认知组件。

**解释边界。** 这篇基础模型报告不是随后发布的 0.5-VLA 控制策略报告。


[来源 1](https://arxiv.org/abs/2604.07430) · [来源 2](https://github.com/Tencent-Hunyuan/HY-Embodied)

## A1

[A1: A Fully Transparent Open-Source, Adaptive and Efficient Truncated Vision-Language-Action Model](https://arxiv.org/abs/2604.05672) · 2026-04-07 · 原始摘要、项目说明及注明的评测章节；未独立复现

根据中间层动作一致性提前停止视觉语言计算，并跨层复用流匹配去噪过程以降低端到端推理成本。

**解释边界。** 提前停止策略和硬件改变速度成功率权衡，不能将最大加速值视为所有任务常数。

- **robodojo / A1**：0.28 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 0.02%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2604.05672)

## starVLA

[StarVLA: A Lego-like Codebase for Vision-Language-Action Model Developing](https://arxiv.org/abs/2604.05014) · 2026-04-06 · 原始摘要、项目说明及注明的评测章节；未独立复现

模块化骨干—动作头基础设施，可组合VLM/WAM与不同动作解码及跨本体训练方案。

**解释边界。** 技术报告描述框架；榜单未明确OFT/GR00T/pi分支，不能按某个分支解释全部成绩。

- **robodojo / StarVLA-PI_v3**：10.81 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 7.51%。仅系列参考，不代表本论文精确 checkpoint。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / VLAct**：10.65 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 7.58%。仅系列参考，不代表本论文精确 checkpoint。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / StarVLA-GR00T**：8.25 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 4.67%。仅系列参考，不代表本论文精确 checkpoint。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / StarVLA-OFT**：8.18 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 4.82%。仅系列参考，不代表本论文精确 checkpoint。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / StarVLA**：6.4 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 3.24%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / StarVLA**：4.1 Task progress score；realworld · Policy；official-snapshot；快照 2026-12-05。完整成功率 1.7%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=realworld)
- **robotwin / starVLA**：24.84 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 46.52%，C2R 3.16%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2604.05014) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/StarVLA/README.md) · [来源 3](https://github.com/starVLA/starVLA)

## The Compression Gap

[The Compression Gap: Why Discrete Tokenization Limits Vision-Language-Action Model Scaling](https://arxiv.org/abs/2604.03191) · 2026-04-03 · 原始摘要、项目说明及注明的评测章节；未独立复现

研究离散动作压缩如何限制 VLA 扩展，比较不同动作表示与模型配置的训练和控制表现。

**解释边界。** OAT-L-SigLIP 的 LIBERO-10 峰值不是四套平均，也不是整个方法所有配置的代表。

- **libero / OAT (L, SigLIP)**：58.4 Success (%)；Community · 1 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2604.03191) · [来源 2](https://shibattic.github.io/compression-gap)

## SV-VLA

[Open-Loop Planning, Closed-Loop Verification: Speculative Verification for VLA](https://arxiv.org/abs/2604.02965) · 2026-04-03 · 原始摘要、项目说明及注明的评测章节；未独立复现

让重模型生成较长动作块，再用轻量验证器闭环检查并在需要时修正，以平衡反应性与计算开销。

**解释边界。** 仅报告三套 LIBERO 的该行不能放进四套均值排名；验证器调用频率影响速度。

- **libero / SV-VLA**：90.9 Success (%)；Community · 3 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2604.02965) · [来源 2](https://github.com/edsad122/SV-VLA)

## GigaWorld-Policy

[GigaWorld-Policy: An Efficient Action-Centered World--Action Model](https://arxiv.org/abs/2603.17240) · 2026-03-18 · 原始摘要、项目说明及注明的评测章节；未独立复现

围绕动作组织世界动作模型，把未来视觉信息用于动作预测并降低控制推理开销。

**解释边界。** 动作中心结构的效率收益要与视频主干、采样步数和硬件共同评估。

- **robodojo / GigaWorld-Policy-0**：6.2 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 3.27%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2603.17240)

## FastWAM

[Fast-WAM: Do World Action Models Need Test-time Future Imagination?](https://arxiv.org/abs/2603.16666) · 2026-03-17 · 原始摘要、项目说明及注明的评测章节；未独立复现

训练保留视频共同建模，推理省去未来视频生成，研究世界表示与显式想象的作用。

**解释边界。** 本榜clean77.76/random1.92，干净场景强不代表随机外观鲁棒；190ms来自论文条件。

- **robodojo / Fast-WAM**：3.48 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 2.03%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / FastWAM**：39.84 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 77.76%，C2R 1.92%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2603.16666) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/FastWAM/README.md) · [来源 3](https://github.com/yuantianyuan01/FastWAM)

## SaiVLA-0

[SaiVLA-0: Cerebrum--Pons--Cerebellum Tripartite Architecture for Compute-Aware Vision-Language-Action](https://arxiv.org/abs/2603.08124) · 2026-03-09 · 原始摘要、项目说明及注明的评测章节；未独立复现

用分层架构协调理解、传递和动作执行，并考虑机器人控制的计算预算。

**解释边界。** 榜单模型身份由原始论文核对，具体实现与独立复现仍分开。

- **libero / SaiVLA-0**：98.95 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2603.08124)

## MEM

[MEM: Multi-Scale Embodied Memory for Vision Language Action Models](https://www.pi.website/download/Mem.pdf) · 2026-03-03 · 已核查报告与官方说明中的方法及评测范围；未独立复现

短时视频编码器保留精细动态，语言记忆压缩语义事件；集成 π0.6，结合机器人与非机器人数据训练。

**解释边界。** 展示最长约15分钟任务的记忆需求；不能把视频演示理解为无限长期可靠性或跨家庭统一评测。


[来源 1](https://www.pi.website/download/Mem.pdf) · [来源 2](https://www.pi.website/research/memory)

## Offload or Overload

[Offload or Overload: A Platform Measurement Study of Mobile Robotic Manipulation Workloads](https://www.microsoft.com/en-us/research/wp-content/uploads/2026/03/Robotics_offloading.pdf) · 2026-03 · 已核查报告与官方说明中的方法及评测范围；未独立复现

使用SO-101、TurtleBot4、Stretch3及多种GPU/无线连接，覆盖感知、规划、导航和操作工作负载。

**解释边界。** 硬件与网络选择必须结合负载；报告只有公开月份不能虚构首发日。DreamZero计算评估部分使用视频仿真而非完整机载运行。


[来源 1](https://www.microsoft.com/en-us/research/wp-content/uploads/2026/03/Robotics_offloading.pdf) · [来源 2](https://www.microsoft.com/en-us/research/publication/offload-or-overload-a-platform-measurement-study-of-mobile-robotic-manipulation-workloads/)

## DreamZero

[World Action Models are Zero-shot Policies](https://arxiv.org/abs/2602.15922) · 2026-02-17 · 原始摘要、项目说明及注明的评测章节；未独立复现

14B 自回归视频扩散模型经模型与系统优化进行闭环控制，利用异构机器人数据和少量跨本体视频适配。

**解释边界。** 7 Hz 与跨本体收益来自论文特定系统和任务；zero-shot 指目标任务/环境协议，不等于无机器人训练数据。


[来源 1](https://arxiv.org/abs/2602.15922) · [来源 2](https://research.nvidia.com/labs/gear/publications/) · [来源 3](https://dreamzero0.github.io/)

## Xiaomi-Robotics-0

[Xiaomi-Robotics-0: An Open-Sourced Vision-Language-Action Model with Real-Time Execution](https://arxiv.org/abs/2602.12684) · 2026-02-13 · 原始摘要、项目说明及注明的评测章节；未独立复现

视觉语言与跨本体机器人数据共同预训练，后训练适配异步动作块，再对齐连续块的执行时刻以减少等待与抖动。

**解释边界。** 实时性来自训练和部署共同设计；两项实机精细双臂任务不等于所有任务都能零样本完成。

- **robodojo / Xiaomi-Robotics-0**：6.93 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 4.18%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / Xiaomi-Robotics-0**：7.9 Task progress score；realworld · Policy；official-snapshot；快照 2026-12-05。完整成功率 3.9%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=realworld)
- **robotwin / Xiaomi Robotics-0**：40.54 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 62.86%，C2R 18.22%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2602.12684) · [来源 2](https://robotics.xiaomi.com/xiaomi-robotics-0.html)

## RynnBrain

[RynnBrain: Open Embodied Foundation Models](https://arxiv.org/abs/2602.14979) · 2026-02-13 · 原始摘要、项目说明及注明的评测章节；未独立复现

把第一视角理解、时空定位、物理推理和规划汇入具身基础模型，再适配导航、规划或 VLA。

**解释边界。** 基础模型的认知成绩与动作版本的机器人结果应分别标记，避免把整个系列当同一策略。


[来源 1](https://arxiv.org/abs/2602.14979) · [来源 2](https://github.com/alibaba-damo-academy/RynnBrain)

## Abot-M0

[ABot-M0: VLA Foundation Model for Robotic Manipulation with Action Manifold Learning](https://arxiv.org/abs/2602.11236) · 2026-02-11 · 原始摘要、项目说明及注明的评测章节；未独立复现

统一六个数据源构建UniACT；动作流形学习用DiT直接预测干净连续动作，并结合语义与几何感知。

**解释边界。** ABot-M0和后续M0.5应分别记载；当前模型非M0.5。

- **robodojo / ABot-M0**：3.67 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 1.73%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / Abot-M0**：43.88 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 57.4%，C2R 30.36%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2602.11236) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/Abot_M0/README.md) · [来源 3](https://github.com/amap-cvlab/ABot-Manipulation)

## Interpreting Physics

[Interpreting Physics in Video World Models](https://arxiv.org/abs/2602.07050) · 2026-02-04 · 原始摘要、项目说明及注明的评测章节；未独立复现

逐层探针、子空间几何、图块解码与定向注意力消融分析大型视频编码器。

**解释边界。** 可解码和可干预的物理表征不等于真实机器人控制能力；观察到的是特定架构/任务分布的机制。


[来源 1](https://arxiv.org/abs/2602.07050) · [来源 2](https://www.soniajoseph.ai/interpreting-ph/)

## LaRA-VLA

[Latent Reasoning VLA: Latent Thinking and Prediction for Vision-Language-Action Models](https://arxiv.org/abs/2602.01166) · 2026-02-01 · 原始摘要、项目说明及注明的评测章节；未独立复现

在 VLA 中加入潜在思考与未来预测，以隐藏状态承载与动作有关的推理。

**解释边界。** 使用论文定义的 LIBERO-LaRA 数据，不能默认为与基础 LIBERO 配方完全相同。

- **libero / LaRA-VLA**：97.9 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2602.01166) · [来源 2](https://loveju1y.github.io/Latent-Reasoning-VLA/)

## LingBot-VA

[Causal World Modeling for Robot Control](https://arxiv.org/abs/2601.21998) · 2026-01-29 · 原始摘要、项目说明及注明的评测章节；未独立复现

视频和动作通过混合变换器联合建模，闭环持续引入真实观察，并并行执行动作预测和机器人运动。

**解释边界。** 视频生成的误差会影响动作；必须区分作者实验与统一榜单重新训练的模型。


[来源 1](https://arxiv.org/abs/2601.21998) · [来源 2](https://technology.robbyant.com/lingbot-va)

## LingBot-World

[Advancing Open-source World Models](https://arxiv.org/abs/2601.20540) · 2026-01-28 · 原始摘要、项目说明及注明的评测章节；未独立复现

从视频生成构建可交互世界模拟器，支持连续场景生成、上下文保持与实时用户控制。

**解释边界。** 画面连贯和交互速度并不证明接触动力学准确，不能直接作为机器人策略排名。


[来源 1](https://arxiv.org/abs/2601.20540) · [来源 2](https://technology.robbyant.com/lingbot-world)

## LingBot-VLA

[A Pragmatic VLA Foundation Model](https://arxiv.org/abs/2601.18692) · 2026-01-26 · 原始摘要、项目说明及注明的评测章节；未独立复现

用约两万小时、多种双臂配置的真实数据预训练通用策略，并配套面向适配效率的训练框架。

**解释边界。** 摘要与项目版本的实机平台数量存在差异；下游每任务有后训练示范，不能当作完全零样本。

- **robodojo / LingBot-VLA**：5.5 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 2.96%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2601.18692) · [来源 2](https://technology.robbyant.com/lingbot-vla)

## LingBot-Depth

[Masked Depth Modeling for Spatial Perception](https://arxiv.org/abs/2601.17895) · 2026-01-25 · 原始摘要、项目说明及注明的评测章节；未独立复现

把深度传感器缺失与误差建模为掩码，用 RGB 上下文补全深度，并建立真实和仿真 RGB-D 数据流程。

**解释边界。** 深度补全依赖传感器与场景分布，不能据感知指标直接宣称操作策略更优。


[来源 1](https://arxiv.org/abs/2601.17895) · [来源 2](https://technology.robbyant.com/lingbot-depth)

## Cosmos Policy

[Cosmos Policy: Fine-Tuning Video Models for Visuomotor Control and Planning](https://arxiv.org/abs/2601.16163) · 2026-01-22 · 原始摘要、项目说明及注明的评测章节；未独立复现

不修改 Cosmos-Predict2 架构；目标机器人示范训练后可用 rollout 数据改进世界模型和值函数并做测试时规划。

**解释边界。** 作者报告 LIBERO 98.5%、RoboCasa 67.1%；须保留具体基准和微调协议，不能直接与其它数据预算或 LIBERO-Plus 分数横比。


[来源 1](https://arxiv.org/abs/2601.16163) · [来源 2](https://research.nvidia.com/labs/dir/cosmos-policy/) · [来源 3](https://github.com/NVlabs/cosmos-policy)

## PointWorld

[PointWorld: Scaling 3D World Models for In-The-Wild Robotic Manipulation](https://arxiv.org/abs/2601.03782) · 2026-01-07 · 原始摘要、项目说明及注明的评测章节；未独立复现

约 200 万条、500 小时真实和仿真轨迹训练；通过几何动作表示减少对特定关节空间的依赖。

**解释边界。** 论文展示推物、可变形/关节物体及工具操作；MPC 依赖观测与目标定义，不能据此视作自然语言通用策略。0.1 秒推理是作者设置下的数值。


[来源 1](https://arxiv.org/abs/2601.03782) · [来源 2](https://point-world.github.io/)

## CLAP

[CLAP: Contrastive Latent Action Pretraining for Learning Vision-Language-Action Models from Human Videos](https://arxiv.org/abs/2601.04061) · 2026-01-07 · 原始摘要、项目说明及注明的评测章节；未独立复现

用对比潜在动作预训练对齐人类视频与动作，再通过流匹配动作头和 Knowledge Matching 适配机器人控制。

**解释边界。** 97.2 是四套共同训练的单策略成绩，不能无条件与每套专用模型比较。

- **libero / CLAP-RF**：97.2 Success (%)；Primary · CLAP-RF；primary-table-checked；快照 2026-11-30。 [原始结果](https://arxiv.org/html/2601.04061v2#S5.T4)

[来源 1](https://arxiv.org/abs/2601.04061) · [来源 2](https://lin-shan.com/CLAP/)

## InternVLA-A1

[InternVLA-A1: Unifying Understanding, Generation and Action for Robotic Manipulation](https://arxiv.org/abs/2601.02456) · 2026-01-05 · 原始摘要、项目说明及注明的评测章节；未独立复现

协调场景理解、视觉未来和动作三个专家，以共享掩码注意力结合语义与动态先验。

**解释边界。** 联合预测不意味着所有专家在各阶段都使用相同数据；静态、动态与仿真评测分开。

- **robodojo / InternVLA-A1**：2.48 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 1.08%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / InternVLA-A1**：12 Task progress score；realworld · Policy；official-snapshot；快照 2026-12-05。完整成功率 7.2%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=realworld)

[来源 1](https://arxiv.org/abs/2601.02456)

## Motubrain 2.0

[Motubrain 2.0: An Agentic World Action Model with Aligned and Scaled Data](https://www.motubrain.com/assets/motubrain-2-tech-report.pdf) · 2026 · 已核查正式 PDF 摘要、方法概述与对应评测条件；非全文精读或独立复现

将文本、视频、动作和几何联合建模，通过多源动作对齐、四步蒸馏与可编辑 agent 工具层连接控制和长期任务。

**解释边界。** 所谓自改进主要修改工具、技能与指令，WAM 权重保持冻结。PDF 署名 GensPI Technology，与仓库组织名不同；首发日期尚待核验，暂不进入公司 News。

- **robodojo / Motubrain 2.0**：41.28 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 33.91%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / Motubrain 2.0**：87.29 Mean success (%)；cotrain · RGB-D；official-snapshot；快照 2026-12-02。C2C 91.42%，C2R 83.16%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://www.motubrain.com/assets/motubrain-2-tech-report.pdf) · [来源 2](https://github.com/shengshu-ai/Motubrain-2.0)

## CloudRobo-WM

[CloudRobo-WM: A Simple Multi-Modal World Model for Robotic Manipulation](https://github.com/Barry-Liang/CloudRobo-WM/blob/main/Cloudrobo_WM_20261113.pdf) · 2026 · 已核查正式 PDF 摘要、方法概述与对应评测条件；非全文精读或独立复现

共享生成器预测 RGB、几何、语义与原生动作，用缺失模态掩码容纳异构数据；可选动作专家提供第二种动作路径。

**解释边界。** 报告的全数据训练与 Clean-only 结果分别保留；95.28/82.68 对应榜单 Clean50，不能用全数据 95.64/94.44 替代。机构和首发日期仍待核验。

- **robotwin / CloudRobo-WM**：88.98 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 95.28%，C2R 82.68%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://github.com/Barry-Liang/CloudRobo-WM/blob/main/Cloudrobo_WM_20261113.pdf) · [来源 2](https://github.com/Barry-Liang/CloudRobo-WM)

## Awomo-0.5

[Awomo-0.5 Technical Report](https://awomo-westlakedi.github.io/Awomo-0.5-page/assets/awomo-0.5-report.pdf) · 2026 · 已核查正式 PDF 摘要、方法概述与对应评测条件；非全文精读或独立复现

将动作写成图像 patch，直接复用图像生成主干的输入输出接口联合预测未来与动作；另有视频变体。

**解释边界。** 按原子技能组织跨来源数据，各基准分别后训练；Awomo-0.6 不能挂到这份 0.5 报告。原仓库误引的 2609.25961 属于 PatchWAM。

- **robodojo / Awomo-0.5**：35.34 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 29.64%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://awomo-westlakedi.github.io/Awomo-0.5-page/assets/awomo-0.5-report.pdf) · [来源 2](https://awomo-westlakedi.github.io/Awomo-0.5-page/)

## Mixture of Horizons

[Mixture of Horizons in Action Chunking](https://arxiv.org/abs/2511.19433) · 2025-11-24 · 原始摘要、项目说明及注明的评测章节；未独立复现

通过组合不同动作块时域平衡长段规划效率与及时反馈，改善动作序列控制。

**解释边界。** 动作块长度与执行步数直接影响评测结果，必须保留。

- **libero / Mixture of Horizons**：99 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2511.19433)

## Probe, Learn, Distill

[Self-Improving Vision-Language-Action Models with Data Generation via Residual RL](https://arxiv.org/abs/2511.00091) · 2025-10-30 · 原始摘要、项目说明及注明的评测章节；未独立复现

先通过残差强化学习探索，再把有效经验蒸馏回 VLA，用新生成数据改善策略。

**解释边界。** 三套 LIBERO 的平均不含 Long，且在线交互数据预算不同。

- **libero / π0-PLD**：97.2 Success (%)；Community · 3 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2511.00091)

## π-RL

[$π_\texttt{RL}$: Online RL Fine-tuning for Flow-based Vision-Language-Action Models](https://arxiv.org/abs/2510.25889) · 2025-10-29 · 原始摘要、项目说明及注明的评测章节；未独立复现

研究流匹配动作策略的在线强化学习微调，构造适合连续生成动作的随机探索与优化方式。

**解释边界。** Flow-Noise 和 Flow-SDE 是不同训练配置，应分别记录。

- **libero / pi0.5(Flow-Noise)**：98.3 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2510.25889)

## SEAL

[Do What You Say: Steering Vision-Language-Action Models via Runtime Reasoning-Action Alignment Verification](https://arxiv.org/abs/2510.16281) · 2025-10-18 · 原始摘要、项目说明及注明的评测章节；未独立复现

在运行时检查推理与动作的一致性，并据此调整已有 VLA 的执行过程。

**解释边界。** LIBERO-10 单套成功率不能当作四套均值。

- **libero / SEAL**：96 Success (%)；Community · 1 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2510.16281)

## VLA-0

[VLA-0: Building State-of-the-Art VLAs with Zero Modification](https://arxiv.org/abs/2510.13054) · 2025-10-15 · 原始摘要、项目说明及注明的评测章节；未独立复现

研究尽量保持基础视觉语言架构的动作学习配方，减少专用模型结构修改。

**解释边界。** 较少架构修改不代表不需要机器人数据和任务微调。

- **libero / VLA-0**：94.7 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2510.13054)

## Spatial Forcing

[Spatial Forcing: Implicit Spatial Representation Alignment for Vision-language-action Model](https://arxiv.org/abs/2510.12276) · 2025-10-14 · 原始摘要、项目说明及注明的评测章节；未独立复现

训练时将VLA中间视觉特征对齐冻结3D模型的几何表示，推理无需显式3D输入。

**解释边界。** 首发2025；training-only深度/几何监督不能标为推理depth=true。

- **robodojo / Spatial Forcing**：12.38 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 8.04%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / Spatial Forcing**：51.96 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 77.18%，C2R 26.74%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2510.12276) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/Spatial_Forcing/README.md) · [来源 3](https://spatial-forcing.github.io/)

## X-VLA

[X-VLA: Soft-Prompted Transformer as Scalable Cross-Embodiment Vision-Language-Action Model](https://arxiv.org/abs/2510.10274) · 2025-10-11 · 原始摘要、项目说明及注明的评测章节；未独立复现

各数据源使用可学习软提示，以标准Transformer和flow matching建模跨本体动作。

**解释边界。** 2025年首发；跨本体能力不能仅由单一Aloha榜单证明。

- **robodojo / X-VLA**：10.13 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 6.52%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / X-VLA**：7.6 Task progress score；realworld · Policy；official-snapshot；快照 2026-12-05。完整成功率 3.3%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=realworld)
- **robotwin / X-VLA**：44.45 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 67.96%，C2R 20.95%。 [原始结果](https://robotwin-platform.github.io/leaderboard)
- **libero / x-VLA**：98.1 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2510.10274) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/X_VLA/README.md) · [来源 3](https://thu-air-dream.github.io/X-VLA/)

## RLinf-VLA

[RLinf-VLA: A Unified and Efficient Framework for Reinforcement Learning of Vision-Language-Action Models](https://arxiv.org/abs/2510.06710) · 2025-10-08 · 原始摘要、项目说明及注明的评测章节；未独立复现

将 VLA 的交互采样、训练和分布式执行整合为统一强化学习框架。

**解释边界。** 框架成绩依赖所用基础策略、奖励和交互预算，不能当作固定模型分数。

- **libero / OpenVLA-OFT (RLinf-GRPO)**：98.1 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2510.06710)

## VLA-Adapter

[VLA-Adapter: An Effective Paradigm for Tiny-Scale Vision-Language-Action Model](https://arxiv.org/abs/2509.09372) · 2025-09-11 · 原始摘要、项目说明及注明的评测章节；未独立复现

通过轻量适配结构连接视觉语言表征与动作学习，研究小规模模型的控制能力。

**解释边界。** Adapter-Pro 是榜单变体，论文与权重版本的对应需明确。

- **libero / vla-adapter pro**：98.5 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2509.09372)

## SimpleVLA-RL

[SimpleVLA-RL: Scaling VLA Training via Reinforcement Learning](https://arxiv.org/abs/2509.09674) · 2025-09-11 · 原始摘要、项目说明及注明的评测章节；未独立复现

以可交互环境与结果奖励对 VLA 做强化学习，结合探索和训练设计从示范初始化继续提升成功率。

**解释边界。** 99.1 是特定四套 LIBERO 均值；在线环境交互预算与只用示范的行为克隆不同。

- **libero / SimpleVLA-RL (OpenVLA-OFT)**：99.1 Success (%)；Primary · SimpleVLA-RL (OpenVLA-OFT)；primary-table-checked；快照 2026-11-30。 [原始结果](https://arxiv.org/html/2509.09674v1#S4.T2)

[来源 1](https://arxiv.org/abs/2509.09674) · [来源 2](https://github.com/PRIME-RL/SimpleVLA-RL)

## FLOWER

[FLOWER: Democratizing Generalist Robot Policies with Efficient Vision-Language-Action Flow Policies](https://arxiv.org/abs/2509.04996) · 2025-09-05 · 原始摘要、项目说明及注明的评测章节；未独立复现

以高效视觉语言动作流策略降低通用机器人学习的训练与部署成本。

**解释边界。** 具体效率受模型尺寸与评估平台影响。

- **libero / Flower**：96.9 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2509.04996)

## H-RDT

[H-RDT: Human Manipulation Enhanced Bimanual Robotic Manipulation](https://arxiv.org/abs/2507.23523) · 2025-07-31 · 原始摘要、项目说明及注明的评测章节；未独立复现

将人类操作经验用于双臂机器人扩散策略学习，以人类数据补充昂贵的机器人示范。

**解释边界。** 人类和机器人动作之间的映射及后训练量需要保持可追溯。

- **robodojo / H-RDT**：0.67 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 0.12%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2507.23523)

## ThinkAct

[ThinkAct: Vision-Language-Action Reasoning via Reinforced Visual Latent Planning](https://arxiv.org/abs/2507.16815) · 2025-07-22 · 原始摘要、项目说明及注明的评测章节；未独立复现

用强化学习支持视觉潜在规划，将高层推理与机器人动作生成联系起来。

**解释边界。** 推理质量、执行成功率和计算成本是不同指标。

- **libero / ThinkAct**：84.4 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2507.16815)

## SmolVLA

[SmolVLA: A Vision-Language-Action Model for Affordable and Efficient Robotics](https://arxiv.org/abs/2506.01844) · 2025-06-02 · 原始摘要、项目说明及注明的评测章节；未独立复现

探索紧凑、易训练的视觉语言动作策略与异步执行，用较低部署门槛支持机器人学习。

**解释边界。** RoboDojo Single Task 行需与多任务策略分开。

- **robodojo / SmolVLA (Single Task)**：1.82 Task progress score；sim · Policy · task-specific；official-snapshot；快照 2026-12-05。完整成功率 0.85%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **libero / smolVLA(0.45b)**：87.3 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2506.01844)

## Knowledge Insulation

[Knowledge Insulating Vision-Language-Action Models: Train Fast, Run Fast, Generalize Better](https://arxiv.org/abs/2505.23705) · 2025-05-29 · 原始摘要、项目说明及注明的评测章节；未独立复现

在视觉语言骨干和动作专家之间控制训练梯度，降低动作学习对已有视觉语义知识的破坏。

**解释边界。** 首发为 2025 年，作为基础论文补录，不计入 2026 News。


[来源 1](https://arxiv.org/abs/2505.23705) · [来源 2](https://www.pi.website/download/pi05_KI.pdf)

## π0.5

[$π_{0.5}$: a Vision-Language-Action Model with Open-World Generalization](https://arxiv.org/abs/2504.16054) · 2025-04-22 · 原始摘要、项目说明及注明的评测章节；未独立复现

异构机器人、网络和高层语义任务共同训练，兼顾子任务语义预测与连续动作。

**解释边界。** 2025年首发；不作为2026新论文。

- **robodojo / Pi-05**：11.44 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 6.93%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / Pi-05**：22.9 Task progress score；realworld · Policy；official-snapshot；快照 2026-12-05。完整成功率 12.8%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=realworld)
- **robotwin / π0.5**：58.33 Mean success (%)；cotrain · RGB；official-snapshot；快照 2026-12-02。C2C 70.66%，C2R 46.0%。 [原始结果](https://robotwin-platform.github.io/leaderboard)
- **libero / Pi0.5**：96.85 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2504.16054) · [来源 2](https://github.com/XPolicyLab/XPolicyLab/blob/main/policy/Pi_05/README.md) · [来源 3](https://github.com/Physical-Intelligence/openpi)

## CoT-VLA

[CoT-VLA: Visual Chain-of-Thought Reasoning for Vision-Language-Action Models](https://arxiv.org/abs/2503.22020) · 2025-03-27 · 原始摘要、项目说明及注明的评测章节；未独立复现

以视觉未来作为链式推理中间步骤，连接当前观察和后续动作生成。

**解释边界。** 视觉子目标正确性和闭环控制表现需分别验证。

- **libero / CoT-VLA**：81.13 Success (%)；Community · 4 suites · verification pending；source-conflict；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2503.22020)

## AgiBot World / GO-1

[AgiBot World Colosseo: A Large-scale Manipulation Platform for Scalable and Intelligent Embodied Systems](https://arxiv.org/abs/2503.06669) · 2025-03-09 · 原始摘要、项目说明及注明的评测章节；未独立复现

构建大规模机器人操作数据和训练评测平台，研究跨任务和跨场景的通用操作学习。

**解释边界。** GO-3 Nano 引用 GE-Act 方法也不能反推其独立报告；各版本单独登记。

- **robodojo / GO-1**：0.99 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 0.53%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2503.06669)

## OpenVLA-OFT

[Fine-Tuning Vision-Language-Action Models: Optimizing Speed and Success](https://arxiv.org/abs/2502.19645) · 2025-02-27 · 原始摘要、项目说明及注明的评测章节；未独立复现

围绕动作表示、输出头与训练方式优化 OpenVLA 的推理速度和任务成功率，形成高效微调配方。

**解释边界。** 后续 RL 方法基于同一模型但重新训练，不能把所有 OpenVLA-OFT 成绩视为同一个 checkpoint。

- **robodojo / OpenVLA-OFT**：0.21 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 0.02%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **libero / OpenVLA-OFT**：97.1 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2502.19645) · [来源 2](https://openvla-oft.github.io/)

## π0

[$π_0$: A Vision-Language-Action Flow Model for General Robot Control](https://arxiv.org/abs/2410.24164) · 2024-10-31 · 原始摘要、项目说明及注明的评测章节；未独立复现

在预训练VLM上增加flow matching动作生成，跨机器人数据训练后可按任务微调。

**解释边界。** 首发2024；2026修订不能自动当作2026新模型。榜单是每任务独立SFT。

- **robodojo / Pi-0**：3.48 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 1.53%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robodojo / Pi-0**：5.8 Task progress score；realworld · Policy；official-snapshot；快照 2026-12-05。完整成功率 1.7%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=realworld)
- **robotwin / π0**：31.38 Mean success (%)；sft · RGB；official-snapshot；快照 2026-12-02。C2C 46.42%，C2R 16.34%。 [原始结果](https://robotwin-platform.github.io/leaderboard)
- **libero / Pi0**：94.15 Success (%)；Community · 4 suites · verification pending；community-unverified；快照 2026-11-30。 [原始结果](https://vlaleaderboard.com/benchmark/libero)

[来源 1](https://arxiv.org/abs/2410.24164) · [来源 2](https://github.com/Physical-Intelligence/openpi)

## RDT

[RDT-1B: a Diffusion Foundation Model for Bimanual Manipulation](https://arxiv.org/abs/2410.07864) · 2024-10-10 · 原始摘要、项目说明及注明的评测章节；未独立复现

扩散Transformer和物理可解释统一动作空间融合异构机器人数据，建模双臂多模态动作分布。

**解释边界。** 当前榜单为每任务单独SFT checkpoint，应与cotrain分开。

- **robodojo / RDT**：0.51 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 0.13%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / RDT**：24.11 Mean success (%)；sft · RGB；official-snapshot；快照 2026-12-02。C2C 34.5%，C2R 13.72%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2410.07864) · [来源 2](https://rdt-robotics.github.io/rdt-robotics/)

## TinyVLA

[TinyVLA: Towards Fast, Data-Efficient Vision-Language-Action Models for Robotic Manipulation](https://arxiv.org/abs/2409.12514) · 2024-09-19 · 原始摘要、项目说明及注明的评测章节；未独立复现

通过紧凑视觉语言动作设计研究低延迟、少数据的机器人操作策略。

**解释边界。** 小模型的速度与数据效率不能脱离任务、硬件和预训练量比较。

- **robodojo / TinyVLA**：0.22 Task progress score；sim · Policy；official-snapshot；快照 2026-12-05。完整成功率 0.07%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)

[来源 1](https://arxiv.org/abs/2409.12514)

## DP3

[3D Diffusion Policy: Generalizable Visuomotor Policy Learning via Simple 3D Representations](https://arxiv.org/abs/2403.03954) · 2024-03-06 · 原始摘要、项目说明及注明的评测章节；未独立复现

高效点编码器从稀疏点云得到紧凑3D表征，再条件生成扩散动作。

**解释边界。** 本榜depth=true且每任务SFT，不能和纯RGB cotrain混排名。

- **robotwin / DP3**：30.1 Mean success (%)；sft · RGB-D；official-snapshot；快照 2026-12-02。C2C 55.24%，C2R 4.96%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2403.03954) · [来源 2](https://3d-diffusion-policy.github.io/)

## ACT

[Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware](https://arxiv.org/abs/2304.13705) · 2023-04-23 · 原始摘要、项目说明及注明的评测章节；未独立复现

Transformer生成动作序列块，以模仿学习减轻高精度长序列误差累积。

**解释边界。** 2023基线；本榜每任务独立训练，与多任务基础模型协议分开。

- **robodojo / ACT (Single Task)**：1.08 Task progress score；sim · Policy · task-specific；official-snapshot；快照 2026-12-05。完整成功率 0.47%。 [原始结果](https://robodojo-benchmark.com/leaderboard?bench=sim)
- **robotwin / ACT**：15.74 Mean success (%)；sft · RGB；official-snapshot；快照 2026-12-02。C2C 29.74%，C2R 1.74%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2304.13705) · [来源 2](https://tonyzhaozh.github.io/aloha/)

## DP

[Diffusion Policy: Visuomotor Policy Learning via Action Diffusion](https://arxiv.org/abs/2303.04137) · 2023-03-07 · 原始摘要、项目说明及注明的评测章节；未独立复现

条件去噪扩散生成动作序列，并结合滚动时域控制与视觉条件。

**解释边界。** 2023基线；本榜每任务独立训练。

- **robotwin / DP**：14.34 Mean success (%)；sft · RGB；official-snapshot；快照 2026-12-02。C2C 28.04%，C2R 0.64%。 [原始结果](https://robotwin-platform.github.io/leaderboard)

[来源 1](https://arxiv.org/abs/2303.04137) · [来源 2](https://diffusion-policy.cs.columbia.edu/)
