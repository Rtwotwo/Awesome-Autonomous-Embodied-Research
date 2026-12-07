# 具身模型技术路线与公开评测解读

核验日期：2026-12-07。本页结合原始论文、正式报告与公开榜单，分析技术机制和评测边界。具体模型的来源、方法和条件见 [133 篇阅读要点](model-notes.md)；全部模型版本映射见 [三榜索引](../benchmark/leaderboard.md)。没有独立复现这些实验。

## 如何读三组榜单

| 评测 | 能回答的问题 | 必须保留的条件 |
|---|---|---|
| [RoboDojo](https://robodojo-benchmark.com/leaderboard) | 泛化、精度、长任务、记忆、开放指令分别有多强；仿真与实机差距 | Score 是部分任务进度，SR 是完整成功；Sim / Real、Agent / policy、Single Task、官方星标分开。Agent 均值不含 Open。 |
| [RoboTwin 2.0](https://robotwin-platform.github.io/leaderboard) | 只用干净示范后，是否能适应随机外观及场景 | 50 个任务、每任务 50 条 clean 示范、每条件 100 次试验；cotrain 与每任务 SFT、RGB 与 RGB-D 分开，提交者例外单列。 |
| [LIBERO](https://libero-project.github.io/main.html) | 空间、物体、目标、长时四套任务上的控制效果 | 本仓库发现用的[社区汇总](https://vlaleaderboard.com/benchmark/libero)不是 LIBERO 官方总榜。四套、三套、Long 单套、Plus，以及不同训练配方不能共享排名。 |

截至本次快照，RoboTwin 的 Noe-0-Preview 报告平均 90.87%，但目前查到的是研究预览博客，尚未核实对应正式论文。HumanWAM-Goal 的 89.58% 需要外部目标图像和任务参考标注；CloudRobo-WM 的 88.98% 是其 clean-only 结果。这三行都保留，但不能仅据平均值推断哪一种基础模型更强。[官方数据](https://robotwin-platform.github.io/data/robotwin_leaderboard.json)

Fast-WAM 在本次 RoboTwin 快照的 C2C 为 77.76%、C2R 为 1.92%，AHA-WAM 为 64.32% / 3.20%。这说明 **检查分布变化下的落差，比只看干净场景成功率更有用**。这些是该榜单适配后的结果，不是否定作者论文其他训练设置的结论。[官方数据](https://robotwin-platform.github.io/data/robotwin_leaderboard.json)

LIBERO 已直接核对四个代表性原文表格：SimpleVLA-RL 99.1%（SFT 后在线 RL）、ImageWAM 98.4%（无额外策略预训练）、Qwen-VLA-Instruct 97.9%（跨本体通用策略）、CLAP-RF 97.2%（四套共同训练）。数值相近，训练经验、监督来源和模型数量仍不同，不能当作公平竞赛。[SimpleVLA-RL Table 2](https://arxiv.org/html/2509.09674v1#S4.T2)、[ImageWAM Table 2](https://arxiv.org/html/2606.19531#S4.T2)、[Qwen-VLA Table 4](https://arxiv.org/html/2605.30280v1#S5.T4)、[CLAP Table IV](https://arxiv.org/html/2601.04061v2#S5.T4)

## 当前模型的主要分化

| 路线 | 代表论文 | 核心机制 | 重点核查 |
|---|---|---|---|
| 扩大直接 VLA 的数据与部署能力 | [Xiaomi-Robotics-1](https://arxiv.org/abs/2607.15330)、[LingBot-VLA 2.0](https://arxiv.org/abs/2607.06403)、[Meituan-Robotics-0](https://arxiv.org/abs/2611.08577) | 对齐多本体数据，统一动作布局；联合视觉语言训练保留语义能力，并处理异步动作块 | 预训练覆盖、后训练示范量、执行延迟和动作块衔接共同决定性能。 |
| 用更多条件引导通用策略 | [π0.7](https://arxiv.org/abs/2604.15483)、[Qwen-VLA](https://arxiv.org/abs/2605.30280) | 利用语言、视觉子目标、本体或质量提示消解混合数据歧义 | 区分底层自主能力与外部高层规划、目标图像所提供的信息。 |
| 统一生成未来与动作 | [DreamZero](https://arxiv.org/abs/2602.15922)、[LingBot-VA 2.0](https://arxiv.org/abs/2607.08639)、[GR00T 2](https://research.nvidia.com/labs/gear/gr00t-2/assets/gr00t2_whitepaper.pdf) | 复用生成模型先验，联合视频和动作，异步推理并用新观测校准 | 世界预测质量、任务成功、动作调用延迟分别评测；视频好看不等于动作正确。 |
| 保留世界监督，减少在线想象 | [Being-H0.7](https://arxiv.org/abs/2605.00078)、[InternW0-Δ](https://arxiv.org/abs/2609.31394)、[Fast-WAM](https://arxiv.org/abs/2603.16666) | 训练时利用未来或教师监督，部署时让潜在表征直接服务动作 | 应在相同数据、骨干和后训练预算下消融未来监督，不能把数据收益归因于结构。 |
| 稀疏视觉规划与图像编辑 | [ProWAM](https://arxiv.org/abs/2610.02508)、[ImageWAM](https://arxiv.org/abs/2606.19531)、[PatchWAM](https://arxiv.org/abs/2609.25961) | 用子目标、编辑缓存或统一 patch 接口代替密集视频与专用动作分支 | 检查视觉主干是否在每次动作调用重跑，区分服务端调用与摊到每步动作的延迟。 |
| 显式空间、触觉及结构表征 | [ME-Dex](https://arxiv.org/abs/2609.21449)、[Phoenix](https://arxiv.org/abs/2611.24938)、[PrismWAM](https://arxiv.org/abs/2610.26564)、[LingBot-Touch](https://arxiv.org/abs/2611.12806) | 通过几何教师、场景结构、深度或触觉补充语义与视频监督 | 训练用深度不等于推理输入深度；ME-Dex 榜单训练用触觉回放，但推理没有实测触觉。 |
| 记忆与动态规划 | [MEM](https://www.pi.website/download/Mem.pdf)、[RoboTTT](https://arxiv.org/abs/2607.15275)、[SimpleMemVLA](https://arxiv.org/abs/2609.05533)、[τ0-VLA](https://arxiv.org/abs/2608.16885) | 短视频与语言记忆、快速权重、原生视频历史或世界模型搜索 | 比较记忆干预、历史长度、缓存成本和决策延迟；长上下文不自动等于可靠长任务。 |
| RL 与可编辑工具系统 | [RLT](https://arxiv.org/abs/2604.23073)、[FlowDAgger](https://arxiv.org/abs/2607.08877)、[EmbodiedSWE](https://arxiv.org/abs/2609.27308)、[ATLAS](https://arxiv.org/abs/2611.39194) | 在线动作细化、人类纠正、编程求解或执行时纠偏 | 分清权重更新、潜在策略更新、程序修改和固定技能调用；交互次数、复位成本和特权状态都影响结论。 |

## 对研究选型的具体含义

**先找可复现的数据与部署路径。** 基础模型预训练成本通常远大于适配成本；论文的公开代码、训练数据、权重和实际部署接口是不同层次。GR00T 2 本次项目页仍提示代码后续发布；把“有报告”标成“已完整开源”会误导选型。[GR00T 2 官方项目](https://research.nvidia.com/labs/gear/gr00t-2/)

**世界模型路线应追问控制到底使用什么。** Being-H0.7 在部署时没有未来帧生成；ImageWAM 使用编辑主干缓存但不解码目标帧；PrismWAM 将 RGB 未来监督和推理时深度/动作路径区分。这些机制比统一称为 WAM 更能解释实时性与数据效率。[Being-H0.7](https://arxiv.org/abs/2605.00078)、[ImageWAM](https://arxiv.org/abs/2606.19531)、[PrismWAM](https://arxiv.org/abs/2610.26564)

**人形全身控制单独建立评价轴。** Being-M0.7 学习混合人类视频运动先验后再落到机器人动作；ATLAS 用视频参考、冻结跟踪器和在线纠偏连接全身执行。它们的站立、行走、接触稳定性与桌面操作平均成功率不是同一能力。[Being-M0.7](https://arxiv.org/abs/2610.11283)、[ATLAS](https://arxiv.org/abs/2611.39194)

**报告的能力范围也要分类。** FAR-1 的主要实证集中在感知、理解和生成；Gemini Robotics 2 Safety 聚焦语义安全及停止调度。二者都应收录，但不能把前者当作完整闭环策略排行榜，把后者当作底层功能安全认证。[FAR-1 报告](https://far.amazon/FAR_1_tech_report.pdf)、[Gemini Robotics 2 Safety](https://storage.googleapis.com/deepmind-media/gemini-robotics/Gemini-Robotics-2-Safety.pdf)

## 已发现的证据问题

- Awomo-0.5 仓库引用的 `2609.25961` 实际是 PatchWAM。已改用 [Awomo 官方 PDF](https://awomo-westlakedi.github.io/Awomo-0.5-page/assets/awomo-0.5-report.pdf)，保留单独模型身份。
- 社区 LIBERO 的 CoT-VLA 聚合值与四个分项算术均值不一致，标记 `source-conflict`，不悄悄改数或参与排名。
- CloudRobo-WM、Motubrain 2.0、Awomo-0.5 的正式 PDF 已收录，但确切首发日未核实；只记录文件元数据可确认的年份，暂不进入按发布日期组织的公司 News。
- Noe-0-Preview、Awomo-0.6 等精确版本仍有论文映射缺口。家族、前代或方法参考不会自动升级成精确版本报告。

后续每日维护优先解决这些缺口，并检查模型版本、原始论文修订与官方榜单是否变化。完整待核验原因位于 [model-registry.json](../data/model-registry.json)。
