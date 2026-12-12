# Public Benchmark Results and Paper Registry

Checked: 2026-12-12. RoboDojo: 85 simulation / 14 real-world records; RoboTwin: 39; LIBERO community index: 31 records. LIBERO-family results checked against primary paper tables: 52.

**Evidence levels.** RoboDojo and RoboTwin records are official data snapshots, not results reproduced by this repository. The LIBERO community model index used here is not an official LIBERO leaderboard. Primary-table checks, unverified community values, and source conflicts are labeled separately.

**Comparability.** Separate simulation/real-world, Agent/policy, single-task/cotraining, RGB/RGB-D, external goal images, and tactile replay. Preserve RoboDojo Score and SR separately; Agent averages exclude Open. Four-suite, three-suite, Long-only LIBERO, LIBERO-Plus and LIBERO-Occ results remain distinct. No aggregate ranking across incompatible protocols is constructed.

## RoboDojo

### sim · Policy

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| GigaBrain-0.8-WAM-Preview | [45.38 Score / 39.43% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; The Policy track includes Open. Task progress and full-task success are separate metrics. No full report for this exact preview was verified. |
| WALL-OSS-1.0-lite | [37.78 Score / 30.42% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| VPP2 | [39.26 Score / 32.26% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [VPP2](https://arxiv.org/abs/2610.10270) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Awomo-0.5 | [35.34 Score / 29.64% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Awomo-0.5](https://awomo-westlakedi.github.io/Awomo-0.5-page/assets/awomo-0.5-report.pdf) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Simate-beta | [33.95 Score / 27.96% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Rex-M1 Preview | [33.79 Score / 27.44% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| VPP2-Preview | [31.4 Score / 25.62% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [VPP2](https://arxiv.org/abs/2610.10270) (family reference) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| InternW0-Δ | [30.77 Score / 23.91% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [InternW0-Δ](https://arxiv.org/abs/2609.31394) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Liber-0 Preview | [30.74 Score / 25.52% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Liber-0 Lite | [29.24 Score / 24.23% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| DM0.5 | [24.9 Score / 19.34% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| ME-Brain-1.0 | [21.67 Score / 15.99% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [ME-Brain-1.0](https://arxiv.org/abs/2609.24271) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| GalaxeaVLA (G0.5) | [20.23 Score / 14.88% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [G0.5](https://arxiv.org/abs/2608.11739) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Xiaomi-Robotics-1 | [20.07 Score / 13.93% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Xiaomi-Robotics-1](https://arxiv.org/abs/2607.15330) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| MachEmbodied-U0 | [17.78 Score / 11.51% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [MachEmbodied-U0](https://arxiv.org/abs/2609.25627) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| OpenWAM-α | [17.18 Score / 11.92% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [OpenWAM-α](https://arxiv.org/abs/2609.07398) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Meituan-Robotics-0 | [21.68 Score / 15.73% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Meituan-Robotics-0](https://arxiv.org/abs/2611.08577) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| HWM-CogWAM | [14.34 Score / 10.34% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Hy-Embodied-0.5-VLA | [13.07 Score / 8.8% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Hy-Embodied-0.5-VLA](https://arxiv.org/abs/2606.14409) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| KinRT | [13.02 Score / 8.8% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [KinRT](https://arxiv.org/abs/2607.26807) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| SimpleMemVLA | [12.58 Score / 9.27% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [SimpleMemVLA](https://arxiv.org/abs/2609.05533) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Spatial Forcing | [12.38 Score / 8.04% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Spatial Forcing](https://arxiv.org/abs/2510.12276) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Pi-05 | [11.44 Score / 6.93% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [π0.5](https://arxiv.org/abs/2504.16054) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| InternVLA-A1.5 | [11.15 Score / 7.14% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [InternVLA-A1.5](https://arxiv.org/abs/2607.04988) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| StarVLA-PI_v3 | [10.81 Score / 7.51% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [starVLA](https://arxiv.org/abs/2604.05014) (family reference) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| VLAct | [10.65 Score / 7.58% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [starVLA](https://arxiv.org/abs/2604.05014) (family reference) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| X-VLA | [10.13 Score / 6.52% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [X-VLA](https://arxiv.org/abs/2510.10274) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| MolmoAct2 | [8.99 Score / 5.03% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [MolmoAct2](https://arxiv.org/abs/2605.02881) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| StarVLA-GR00T | [8.25 Score / 4.67% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [starVLA](https://arxiv.org/abs/2604.05014) (family reference) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| StarVLA-OFT | [8.18 Score / 4.82% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [starVLA](https://arxiv.org/abs/2604.05014) (family reference) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| X-WAM | [7.69 Score / 3.83% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [X-WAM](https://arxiv.org/abs/2604.26694) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Xiaomi-Robotics-0 | [6.93 Score / 4.18% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Xiaomi-Robotics-0](https://arxiv.org/abs/2602.12684) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| StarVLA | [6.4 Score / 3.24% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [starVLA](https://arxiv.org/abs/2604.05014) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| GigaWorld-Policy-0 | [6.2 Score / 3.27% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [GigaWorld-Policy](https://arxiv.org/abs/2603.17240) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| GalaxeaVLA (G0) | [5.82 Score / 2.96% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Galaxea G0](https://arxiv.org/abs/2509.00576) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| LingBot-VLA | [5.5 Score / 2.96% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [LingBot-VLA](https://arxiv.org/abs/2601.18692) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| EventVLA | [4.97 Score / 2.81% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [EventVLA](https://arxiv.org/abs/2606.20092) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| AHA-WAM | [4.82 Score / 2.39% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [AHA-WAM](https://arxiv.org/abs/2606.09811) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| ABot-M0 | [3.67 Score / 1.73% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Abot-M0](https://arxiv.org/abs/2602.11236) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Fast-WAM | [3.48 Score / 2.03% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [FastWAM](https://arxiv.org/abs/2603.16666) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Pi-0 | [3.48 Score / 1.53% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [π0](https://arxiv.org/abs/2410.24164) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| GROOT-N1.7 | [2.85 Score / 1.31% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| InternVLA-A1 | [2.48 Score / 1.08% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [InternVLA-A1](https://arxiv.org/abs/2601.02456) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| LDA-1B | [1.66 Score / 0.54% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [LDA-1B](https://arxiv.org/abs/2602.12215) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| GO-1 | [0.99 Score / 0.53% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [AgiBot World / GO-1](https://arxiv.org/abs/2503.06669) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| H-RDT | [0.67 Score / 0.12% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [H-RDT](https://arxiv.org/abs/2507.23523) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| RDT | [0.51 Score / 0.13% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [RDT](https://arxiv.org/abs/2410.07864) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| DM0 | [0.45 Score / 0.05% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [DM0](https://arxiv.org/abs/2602.14974) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Dexora-1B | [0.38 Score / 0.02% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Dexora](https://arxiv.org/abs/2605.18722) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| A1 | [0.28 Score / 0.02% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [A1](https://arxiv.org/abs/2604.05672) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Spirit v1.5 | [0.23 Score / 0.14% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| TinyVLA | [0.22 Score / 0.07% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [TinyVLA](https://arxiv.org/abs/2409.12514) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| OpenVLA-OFT | [0.21 Score / 0.02% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [OpenVLA-OFT](https://arxiv.org/abs/2502.19645) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| EWAM | [15.2 Score / 9.37% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [EWAM](https://arxiv.org/abs/2609.39973) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| HWM-0 Preview | [32.81 Score / 27.17% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Era0-Preview | [38.63 Score / 33.52% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Bagel-Robotics-1 | [38.65 Score / 31.91% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| SANA-Robot | [34.31 Score / 27.09% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [SANA-Robot](https://arxiv.org/abs/2611.28943) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Motubrain 2.0 | [41.28 Score / 33.91% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Motubrain 2.0](https://www.motubrain.com/assets/motubrain-2-tech-report.pdf) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| WorldScape Policy 2.5-Preview | [42.45 Score / 36.05% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Era0 | [43.8 Score / 38.58% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| ResWAM | [12.67 Score / 8.87% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [ResWAM](https://arxiv.org/abs/2611.19559) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| Logic-S0.5 | [48.4 Score / 42.35% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |
| WALL-WM-2.0-Preview | [44.8 Score / 38.51% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Score measures task progress; SR measures complete-task success. |

### sim · Agent · official exception

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| GO-3 Nano Preview | [61.95 Score / 56.71% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |
| EmbodiedEvo | [43.4 Score / 36.38% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [EmbodiedEvo](https://arxiv.org/abs/2610.18867) | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |
| PhysicalRSI | [38.12 Score / 33% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |
| HexaShell-Preview | [51.98 Score / 44.75% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [HexaShell](https://arxiv.org/abs/2610.23479v2) | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |
| PyRUA-Lean | [53.93 Score / 48.37% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [PyRUA-Lean](https://arxiv.org/abs/2610.01939) | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |
| Q0-Preview | [73.2 Score / 67.34% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |
| SOLVE | [79.5 Score / 74.96% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [SOLVE](https://arxiv.org/abs/2611.34750) | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |
| Agent-as-Policy | [63.46 Score / 54.42% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [Agent-as-Policy](https://arxiv.org/abs/2609.12541) | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |
| SenseNova-RoboRSI | [57.1 Score / 49.17% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |
| JoyAI-VL | [48.67 Score / 41.21% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |
| Mibot-RUA | [83.94 Score / 79.33% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |
| HexaShell | [89.8 Score / 87.52% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [HexaShell](https://arxiv.org/abs/2610.23479v3) | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |
| BennuFork | [80.09 Score / 73.38% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [BennuFork](https://arxiv.org/abs/2612.07080) | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |
| ME_Brain_RSI | [77.15 Score / 68.71% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |
| PyRUA-REAL | [81.41 Score / 76.75% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [PyRUA-REAL](https://arxiv.org/abs/2611.06768) | official-snapshot; Official asterisk: additional programs, information, or task experience create protocol exceptions; see the source audit. Agent averages exclude Open, whereas standard policy averages include Open. |

### realworld · Policy

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| InternW0-Δ | [38.9 Score / 31.7% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [InternW0-Δ](https://arxiv.org/abs/2609.31394) | official-snapshot;  |
| OpenWAM-α | [37.6 Score / 24.4% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [OpenWAM-α](https://arxiv.org/abs/2609.07398) | official-snapshot;  |
| Pi-05 | [22.9 Score / 12.8% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [π0.5](https://arxiv.org/abs/2504.16054) | official-snapshot;  |
| X-VLA | [7.6 Score / 3.3% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [X-VLA](https://arxiv.org/abs/2510.10274) | official-snapshot;  |
| Xiaomi-Robotics-0 | [7.9 Score / 3.9% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [Xiaomi-Robotics-0](https://arxiv.org/abs/2602.12684) | official-snapshot;  |
| StarVLA | [4.1 Score / 1.7% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [starVLA](https://arxiv.org/abs/2604.05014) | official-snapshot;  |
| GalaxeaVLA (G0) | [9 Score / 4.4% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [Galaxea G0](https://arxiv.org/abs/2509.00576) | official-snapshot;  |
| Pi-0 | [5.8 Score / 1.7% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [π0](https://arxiv.org/abs/2410.24164) | official-snapshot;  |
| GROOT-N1.7 | [5.9 Score / 1.7% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | Exact paper unverified / see mapping below | official-snapshot;  |
| InternVLA-A1 | [12 Score / 7.2% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [InternVLA-A1](https://arxiv.org/abs/2601.02456) | official-snapshot;  |
| DM0 | [0 Score / 0% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [DM0](https://arxiv.org/abs/2602.14974) | official-snapshot;  |
| Spirit v1.5 | [1.6 Score / 0.6% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | Exact paper unverified / see mapping below | official-snapshot;  |
| SLA-Preview | [42.33 Score / 33.89% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [SLA](https://arxiv.org/abs/2611.08373) | official-snapshot;  |
| MWA-Phoenix | [41.61 Score / 30% SR](https://robodojo-benchmark.com/leaderboard?bench=realworld) | [MWA-Phoenix](https://arxiv.org/abs/2611.24938) | official-snapshot;  |

### sim · Agent

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| GPT-6-Astra | [27.63 Score / 20.36% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Agent averages exclude Open, whereas standard policy averages include Open. |
| DeepSeek-Flash | [2.12 Score / 0.83% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Agent averages exclude Open, whereas standard policy averages include Open. |
| GPT-5.5 | [0.7 Score / 0.42% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | Exact paper unverified / see mapping below | official-snapshot; Agent averages exclude Open, whereas standard policy averages include Open. |
| WorldScape-R²SI | [45.93 Score / 37.31% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [WorldScape-R²SI](https://r2si.worldscape.io/report.pdf) | official-snapshot; The October report names the exact system and includes Open in Table 4 (46.58 progress, 39.35% full success). The December Agent board excludes Open (45.93 progress, 37.31% full success). |

### sim · Policy · task-specific

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| SmolVLA (Single Task) | [1.82 Score / 0.85% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [SmolVLA](https://arxiv.org/abs/2506.01844) | official-snapshot; Score measures task progress; SR measures complete-task success. |
| ACT (Single Task) | [1.08 Score / 0.47% SR](https://robodojo-benchmark.com/leaderboard?bench=sim) | [ACT](https://arxiv.org/abs/2304.13705) | official-snapshot; Score measures task progress; SR measures complete-task success. |

### Primary · Guided world-action policy

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Steer-S1 · guided | [41.67 Score / 34.24% SR](https://arxiv.org/html/2612.15277) | [Steer-S1](https://arxiv.org/abs/2612.15277) | primary-table-checked; Checked Section 4 and Table 2. External GPT-6.1 Terra System 2 supplies guidance with medium reasoning effort. Five categories have equal weight. |

### Primary · HWM-0 technical-report policy

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| HWM-0 | [48.2 Score / 40.89% SR](https://horizonrobotics.github.io/HWM/assets/hwm-0-technical-report-preview.pdf) | [HWM-0](https://horizonrobotics.github.io/HWM/assets/hwm-0-technical-report-preview.pdf) | primary-table-checked; Checked Table 2. Report checkpoint policy with five equally weighted categories and three seeds. Distinct from the board label HWM-0 Preview. |

### Primary · Paper-only simulation policy

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| STARFlow Policy | [11.31 Score / 6.79% SR](https://arxiv.org/html/2612.16334) | [STARFlow Policy](https://arxiv.org/abs/2612.16334) | primary-table-checked; Checked Table 17. The authors evaluated their own policy in simulation and cited November 22 reference rows. No board rank assigned. |

## RoboTwin 2.0

### cotrain · RGB

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| GigaBrain-0.7 | [67.36% avg; 66.8% C2C / 67.92% C2R](https://robotwin-platform.github.io/leaderboard) | [GigaBrain-0.7](https://arxiv.org/abs/2608.15875) | official-snapshot; Pretraining budgets differ across models; official-board results are not zero-shot evaluations. |
| π0.5 | [58.33% avg; 70.66% C2C / 46% C2R](https://robotwin-platform.github.io/leaderboard) | [π0.5](https://arxiv.org/abs/2504.16054) | official-snapshot; First released in 2025; not classified as a new 2026 paper. |
| X-WAM | [47.91% avg; 69.98% C2C / 25.84% C2R](https://robotwin-platform.github.io/leaderboard) | [X-WAM](https://arxiv.org/abs/2604.26694) | official-snapshot; The paper's original RoboTwin results and the current Clean50 board are not interchangeable. Predicting depth does not imply measured depth input. |
| X-VLA | [44.45% avg; 67.96% C2C / 20.95% C2R](https://robotwin-platform.github.io/leaderboard) | [X-VLA](https://arxiv.org/abs/2510.10274) | official-snapshot; First released in 2025; a single ALOHA benchmark cannot establish cross-embodiment capability by itself. |
| Xiaomi Robotics-0 | [40.54% avg; 62.86% C2C / 18.22% C2R](https://robotwin-platform.github.io/leaderboard) | [Xiaomi-Robotics-0](https://arxiv.org/abs/2602.12684) | official-snapshot; Runtime depends on hardware and deployment settings; this board evaluates success rate only. |
| EventVLA | [40.66% avg; 65.58% C2C / 15.74% C2R](https://robotwin-platform.github.io/leaderboard) | [EventVLA](https://arxiv.org/abs/2606.20092) | official-snapshot; RoboTwin-MeM memory tasks differ from the standard 50-task benchmark. |
| AHA-WAM | [33.76% avg; 64.32% C2C / 3.2% C2R](https://robotwin-platform.github.io/leaderboard) | [AHA-WAM](https://arxiv.org/abs/2606.09811) | official-snapshot; The paper's 92.8% is not a result under this board's Clean50 protocol. The current 64.32% clean / 3.2% randomized result shows a large appearance-generalization gap. |
| FastWAM | [39.84% avg; 77.76% C2C / 1.92% C2R](https://robotwin-platform.github.io/leaderboard) | [FastWAM](https://arxiv.org/abs/2603.16666) | official-snapshot; This board reports 77.76% clean / 1.92% randomized. Strong clean-scene performance does not establish robustness to randomized appearance; 190 ms refers to the paper's setup. |
| Spatial Forcing | [51.96% avg; 77.18% C2C / 26.74% C2R](https://robotwin-platform.github.io/leaderboard) | [Spatial Forcing](https://arxiv.org/abs/2510.12276) | official-snapshot; First released in 2025. Training-only depth/geometric supervision must not be labeled as measured depth input at inference. |
| starVLA | [24.84% avg; 46.52% C2C / 3.16% C2R](https://robotwin-platform.github.io/leaderboard) | [starVLA](https://arxiv.org/abs/2604.05014) | official-snapshot; The technical report describes a framework. The board does not identify the OFT, GR00T, or pi branch, so one branch cannot explain every reported result. |
| Abot-M0 | [43.88% avg; 57.4% C2C / 30.36% C2R](https://robotwin-platform.github.io/leaderboard) | [Abot-M0](https://arxiv.org/abs/2602.11236) | official-snapshot; ABot-M0 and the subsequent M0.5 must be recorded separately; this row is not M0.5. |
| GalaxeaVLA | [37.72% avg; 62.72% C2C / 12.72% C2R](https://robotwin-platform.github.io/leaderboard) | Exact paper unverified / see mapping below | official-snapshot; The board does not identify G0 versus G0.5. The upstream project now uses G0.5, which does not establish the identity of an older board checkpoint. |
| 4D-WAM | [61.65% avg; 81.5% C2C / 41.8% C2R](https://robotwin-platform.github.io/leaderboard) | [4D-WAM](https://arxiv.org/abs/2608.08023) | official-snapshot; Do not confuse this work with the similarly named autonomous-driving paper 2608.10107. This method uses alignment during training. |
| OLA-Geo | [58.3% avg; 82.96% C2C / 33.64% C2R](https://robotwin-platform.github.io/leaderboard) | Exact paper unverified / see mapping below | official-snapshot; No public paper or official report matching this exact model name was located. |
| UniWAM | [71.34% avg; 75.12% C2C / 67.56% C2R](https://robotwin-platform.github.io/leaderboard) | [UniWAM](https://arxiv.org/abs/2610.02054) | official-snapshot; Distinguish model pretraining from board-specific post-training. The paper's first release is later than the initial board entry. |
| WorldScape Policy 2.0 | [61.71% avg; 84.92% C2C / 38.5% C2R](https://robotwin-platform.github.io/leaderboard) | [WorldScape Policy 2.0](https://arxiv.org/abs/2607.18840) | official-snapshot; Autonomous and interactive visual-goal modes require separate comparisons; this model has version updates. |
| PatchWAM | [79.14% avg; 91.56% C2C / 66.72% C2R](https://robotwin-platform.github.io/leaderboard) | [PatchWAM](https://arxiv.org/abs/2609.25961) | official-snapshot; The adapter originally marked the technical report as forthcoming and arXiv as unavailable. The correspondence between the board's PatchWAM and the Lite checkpoint still needs verification. |
| Discrete Forcing | [35.26% avg; 59.32% C2C / 11.2% C2R](https://robotwin-platform.github.io/leaderboard) | [Discrete Forcing](https://arxiv.org/abs/2609.39526) | official-snapshot; Fewer inference steps do not guarantee the same latency benefit on every platform. Randomized-scene performance remains substantially below clean-scene performance on this board. |
| ViGAR | [74.51% avg; 82% C2C / 67.02% C2R](https://robotwin-platform.github.io/leaderboard) | [ViGAR](https://arxiv.org/abs/2610.02368) | official-snapshot; Real-world experiments cover a limited set of compositional and in-context tasks. A goal-image-conditioned model does not establish general success on open-ended language tasks. |
| CloudRobo-WM-Preview | [81.95% avg; 88.9% C2C / 75% C2R](https://robotwin-platform.github.io/leaderboard) | Exact paper unverified / see mapping below | official-snapshot; A formal CloudRobo-WM PDF with November 13 in its filename was found, but its correspondence to the Preview checkpoint remains uncertain; the entries stay separate. |
| MWA-Phoenix | [79.48% avg; 86.54% C2C / 72.42% C2R](https://robotwin-platform.github.io/leaderboard) | [MWA-Phoenix](https://arxiv.org/abs/2611.24938) | official-snapshot; Approximately 39K effective hours are used for representation learning; WAM pretraining uses the robot subset, with separate post-training for each benchmark. |
| WorldLA | [64.46% avg; 82.18% C2C / 46.74% C2R](https://robotwin-platform.github.io/leaderboard) | Exact paper unverified / see mapping below | official-snapshot; The adapter states that arXiv is unavailable. Its 20K cached frame anchors are derived supervision, not additional demonstrations; this is not an independently verified public paper. |
| GO-3 Nano Preview | [85.01% avg; 88.54% C2C / 81.48% C2R](https://robotwin-platform.github.io/leaderboard) | Exact paper unverified / see mapping below | official-snapshot; The adapter cites GE-Act 2.0 (2609.05588) only as a method reference; no evidence establishes it as the formal report for GO-3 Nano Preview. |
| EWAM | [77.12% avg; 82.16% C2C / 72.08% C2R](https://robotwin-platform.github.io/leaderboard) | [EWAM](https://arxiv.org/abs/2609.39973) | official-snapshot; Depth-wise refers to network depth, not depth-sensor input. Distinguish the robot-data and human-video pretraining regimes. |
| PICA-WAM | [82.69% avg; 90.68% C2C / 74.7% C2R](https://robotwin-platform.github.io/leaderboard) | [PICA-WAM](https://arxiv.org/abs/2610.26813) | official-snapshot; A training framework applicable to multiple WAMs. This board's adapter uses InternW0-Delta as its backbone; results from different backbones are not interchangeable. |
| SLA | [79.15% avg; 85.96% C2C / 72.34% C2R](https://robotwin-platform.github.io/leaderboard) | [SLA](https://arxiv.org/abs/2611.08373) | official-snapshot; Auxiliary geometric modules are used only in training; inference retains the original VLA and does not require measured depth input. |
| Awomo-0.6 | [86.47% avg; 88.16% C2C / 84.78% C2R](https://robotwin-platform.github.io/leaderboard) | Exact paper unverified / see mapping below | official-snapshot; Only the formal Awomo-0.5 report was located. Its report or results must not be presented as Awomo-0.6; the exact 0.6 report remains unverified. |
| CloudRobo-WM | [88.98% avg; 95.28% C2C / 82.68% C2R](https://robotwin-platform.github.io/leaderboard) | [CloudRobo-WM](https://github.com/Barry-Liang/CloudRobo-WM/blob/main/Cloudrobo_WM_20261113.pdf) | official-snapshot; A formal PDF was found, but affiliation and method had not yet been checked in full. The official board ID is CloudRobo_WM_1_2, distinct from Preview. |
| Noe-0-Preview | [90.87% avg; 94.3% C2C / 87.44% C2R](https://github.com/XPolicyLab/XPolicyLab/pull/271) | Exact paper unverified / see mapping below | submitter-reported; Of 2,500 generated clean demonstrations, 31 were excluded during preparation, 50 were held out for validation, and 2,419 were used for posttraining. Submitter-reported results on RoboTwin 6e75b8b using the released cuRobo reproducibility patch and the first 100 valid episodes per task and condition in seed order. The exact checkpoint has no verified formal paper. |

### cotrain · RGB · tactile replay

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| ME-Dex-1.0 | [78.85% avg; 89.58% C2C / 68.12% C2R](https://robotwin-platform.github.io/leaderboard) | [ME-Dex-1.0](https://arxiv.org/abs/2609.21449) | official-snapshot; Clean50 training includes additional tactile replay. Board inference has no measured tactile input: values are zeroed while retaining the sensor mask. New upstream AE/VAE results of 80.4/82.5 must not overwrite the official 78.85. |

### sft · RGB

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| RDT | [24.11% avg; 34.5% C2C / 13.72% C2R](https://robotwin-platform.github.io/leaderboard) | [RDT](https://arxiv.org/abs/2410.07864) | official-snapshot; This board row uses a separately fine-tuned checkpoint for each task and must be separated from cotrain results. |
| π0 | [31.38% avg; 46.42% C2C / 16.34% C2R](https://robotwin-platform.github.io/leaderboard) | [π0](https://arxiv.org/abs/2410.24164) | official-snapshot; First released in 2024; a 2026 revision does not make it a new 2026 model. This board uses task-specific SFT. |
| ACT | [15.74% avg; 29.74% C2C / 1.74% C2R](https://robotwin-platform.github.io/leaderboard) | [ACT](https://arxiv.org/abs/2304.13705) | official-snapshot; A 2023 baseline trained separately for each task on this board; separate it from multitask foundation-model protocols. |
| DP | [14.34% avg; 28.04% C2C / 0.64% C2R](https://robotwin-platform.github.io/leaderboard) | [DP](https://arxiv.org/abs/2303.04137) | official-snapshot; A 2023 baseline trained separately for each task on this board. |

### sft · RGB-D

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| DP3 | [30.1% avg; 55.24% C2C / 4.96% C2R](https://robotwin-platform.github.io/leaderboard) | [DP3](https://arxiv.org/abs/2403.03954) | official-snapshot; This row uses measured depth and task-specific SFT; it must not share a ranking with RGB-only cotrain policies. |

### cotrain · RGB-D

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| PrismWAM | [70.57% avg; 87.98% C2C / 53.16% C2R](https://robotwin-platform.github.io/leaderboard) | [PrismWAM](https://arxiv.org/abs/2610.26564) | official-snapshot; This board configuration requires measured depth. The abstract's description of initial RGB observations does not establish an RGB-only input protocol. |
| PrismWAM* | [83.67% avg; 91.84% C2C / 75.5% C2R](https://robotwin-platform.github.io/leaderboard) | [PrismWAM](https://arxiv.org/abs/2610.26564) | official-snapshot; The 15B model and additional video pretraining differ from standard PrismWAM. Both use measured depth; preserve the meaning of the asterisk. |
| Motubrain 2.0 | [87.29% avg; 91.42% C2C / 83.16% C2R](https://robotwin-platform.github.io/leaderboard) | [Motubrain 2.0](https://www.motubrain.com/assets/motubrain-2-tech-report.pdf) | official-snapshot; The board uses the DMD variant at 91.42/83.16; do not substitute the teacher's 90.66/80.30. Self-improvement edits orchestration while weights remain fixed. Preserve the board's measured-depth setting. |

### cotrain · RGB · external goal

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| HumanWAM-Goal | [89.58% avg; 92.66% C2C / 86.5% C2R](https://github.com/XPolicyLab/XPolicyLab/pull/232) | [HumanWAM-Goal](https://arxiv.org/abs/2611.06817) | submitter-reported; The board configuration uses external goal images from GPT Image 2.5 at inference and task-specific agent-generated reference annotations. The paper's 92.70/84.60 and the board's 92.66/86.50 are separate records. |

### Primary · FAR (DINOv3-H+)

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| FAR (DINOv3-H+) | [93% avg; 93.3% C2C / 92.7% C2R](https://arxiv.org/html/2612.07966#S4.T3) | [FAR](https://arxiv.org/abs/2612.07966) | primary-table-checked; Author-reported results are kept separate from the official board. Native eager H100 latency is 59.82 ms per chunk, including input/output. |

### Primary · Kairos 3.2 standalone

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Kairos 3.2 standalone | [82.8% avg; 86.1% C2C / 79.5% C2R](https://arxiv.org/html/2612.00978) | [Kairos 3.2](https://arxiv.org/abs/2612.00978) | primary-table-checked; Original table 6. Standalone shared-checkpoint evaluation. Author-reported configuration outside the official board. |

### Primary · Kairos 3.2 + agent

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Kairos 3.2 + agent | [90.6% avg; 92.3% C2C / 88.9% C2R](https://arxiv.org/html/2612.00978) | [Kairos 3.2](https://arxiv.org/abs/2612.00978) | primary-table-checked; Original table 6. Sparse agent intervention. This result precedes the additional world-model action-selection result. |

### Primary · JAM Base (0.37B)

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| JAM Base (0.37B) | [84.64% avg; 85.44% C2C / 83.84% C2R](https://arxiv.org/html/2612.10944) | [JAM](https://arxiv.org/abs/2612.10944) | primary-table-checked; Original table 2. Bimanual evaluation for the Base model using the authors’ separate simulation setting. |

### Primary · Hy-Embodied-Apexio-1.0 (m) without generative tier

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Hy-Embodied-Apexio-1.0 (m) without generative tier | [72.6% avg; 87.4% C2C / 57.8% C2R](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf) | [Hy-Embodied-Apexio-1.0](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf) | primary-table-checked; Original Table 6. Fifty-task clean-only co-training. The base first-tier cognition and perception-action policy run without an edited goal view. |

### Primary · Hy-Embodied-Apexio-1.0 (m) with generative tier

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Hy-Embodied-Apexio-1.0 (m) with generative tier | [79.4% avg; 87.4% C2C / 71.3% C2R](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf) | [Hy-Embodied-Apexio-1.0](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf) | primary-table-checked; Original Table 6. Fifty-task clean-only co-training. A generative second tier edits the opening camera view to remove distractors. |

### Primary · StateWAM · Clean

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| StateWAM · Clean | [93.6% · Clean](https://arxiv.org/html/2612.11841) | [StateWAM](https://arxiv.org/abs/2612.11841) | primary-table-checked; Original Table 1. Fifty tasks in the author-reported Clean simulation condition. |

### Primary · StateWAM · Random

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| StateWAM · Random | [93.1% · Random](https://arxiv.org/html/2612.11841) | [StateWAM](https://arxiv.org/abs/2612.11841) | primary-table-checked; Original Table 1. Fifty tasks in the author-reported Random simulation condition. |

### Primary · SpecRUA paired Agent split

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| SpecRUA | [80.7% · 150 paired RoboTwin cases](https://arxiv.org/html/2612.14929) | [SpecRUA](https://arxiv.org/abs/2612.14929) | primary-table-checked; Checked Section 3 and Table 1. Matched case and seed comparison with ORA. This robot-use agent split is separate from the official challenge board. Estimated latency is 941.6 seconds. |

### Primary · HWM-0 clean-demonstration fine-tune

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| HWM-0 | [93.08% · Clean](https://horizonrobotics.github.io/HWM/assets/hwm-0-technical-report-preview.pdf) | [HWM-0](https://horizonrobotics.github.io/HWM/assets/hwm-0-technical-report-preview.pdf) | primary-table-checked; Checked Table 6. Training on Clean demonstrations. The Clean and Random evaluation splits are separate. |
| HWM-0 | [89.62% · Random](https://horizonrobotics.github.io/HWM/assets/hwm-0-technical-report-preview.pdf) | [HWM-0](https://horizonrobotics.github.io/HWM/assets/hwm-0-technical-report-preview.pdf) | primary-table-checked; Checked Table 6. Training on Clean demonstrations. Random layout and appearance evaluation. |

### Primary · STARFlow Clean training, actions only

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| STARFlow Policy · clean | [67.2% · Easy](https://arxiv.org/html/2612.16334) | [STARFlow Policy](https://arxiv.org/abs/2612.16334) | primary-table-checked; Checked Tables 1 and 3. Clean training, actions only. The authors train jointly on 50 ALOHA-AgileX tasks with 50 clean demonstrations per task. The plan ablation uses ten test episodes per task per split. |
| STARFlow Policy · clean | [8.8% · Hard](https://arxiv.org/html/2612.16334) | [STARFlow Policy](https://arxiv.org/abs/2612.16334) | primary-table-checked; Checked Tables 1 and 3. Clean training, actions only. The authors train jointly on 50 ALOHA-AgileX tasks with 50 clean demonstrations per task. The plan ablation uses ten test episodes per task per split. |

### Primary · STARFlow Clean training, generated plans

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| STARFlow Policy · plans | [72% · Easy](https://arxiv.org/html/2612.16334) | [STARFlow Policy](https://arxiv.org/abs/2612.16334) | primary-table-checked; Checked Table 3. Clean training, generated plans. The authors train jointly on 50 ALOHA-AgileX tasks with 50 clean demonstrations per task. The plan ablation uses ten test episodes per task per split. |
| STARFlow Policy · plans | [10.8% · Hard](https://arxiv.org/html/2612.16334) | [STARFlow Policy](https://arxiv.org/abs/2612.16334) | primary-table-checked; Checked Table 3. Clean training, generated plans. The authors train jointly on 50 ALOHA-AgileX tasks with 50 clean demonstrations per task. The plan ablation uses ten test episodes per task per split. |

### Primary · STARFlow Clean and randomized training, actions only

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| STARFlow Policy · augmented | [91.8% · Easy](https://arxiv.org/html/2612.16334) | [STARFlow Policy](https://arxiv.org/abs/2612.16334) | primary-table-checked; Checked Table 1. Clean and randomized training, actions only. The authors train jointly on 50 ALOHA-AgileX tasks with 50 clean demonstrations per task. Training adds 500 randomized demonstrations per task. |
| STARFlow Policy · augmented | [88.6% · Hard](https://arxiv.org/html/2612.16334) | [STARFlow Policy](https://arxiv.org/abs/2612.16334) | primary-table-checked; Checked Table 1. Clean and randomized training, actions only. The authors train jointly on 50 ALOHA-AgileX tasks with 50 clean demonstrations per task. Training adds 500 randomized demonstrations per task. |

### Primary · Zero-shot robot-use agent on an unseen robot

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| PyRUA-Coder 1.0 | [57.1% · Randomized · 50 tasks](https://arxiv.org/html/2612.17172) | [PyRUA-Coder 1.0](https://arxiv.org/abs/2612.17172) | primary-table-checked; Checked Tables 3 and 5. No RoboTwin adaptation. Five seeds per Aloha-AgileX task yielded 245 valid episodes after five expert-feasibility exclusions. Baseline policies from other work used different budgets. |

### Primary · Paired step correction, main task set

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| LingBot-VA · re-noise-and-label | [91.1% · Randomized · 20 tasks](https://arxiv.org/html/2612.17052) | [Re-noise-and-label](https://arxiv.org/abs/2612.17052) | primary-table-checked; Checked Table 2(a). One unguided video step and two action steps with a corrected noise level and label. 999 matched pairs in the main set. Released and uncorrected settings are reference values. |
| LingBot-VA · re-noise-and-label | [92.9% · Clean · 20 tasks](https://arxiv.org/html/2612.17052) | [Re-noise-and-label](https://arxiv.org/abs/2612.17052) | primary-table-checked; Checked Table 2(a). One unguided video step and two action steps with a corrected noise level and label. 1,000 matched pairs in the main set. Released and uncorrected settings are reference values. |

### Primary · Paired step correction, further task set

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| LingBot-VA · re-noise-and-label | [86.8% · Randomized · 28 tasks](https://arxiv.org/html/2612.17052) | [Re-noise-and-label](https://arxiv.org/abs/2612.17052) | primary-table-checked; Checked Table 2(a). One unguided video step and two action steps with a corrected noise level and label. 1,400 matched pairs in the further set. Released and uncorrected settings are reference values. |
| LingBot-VA · re-noise-and-label | [96.4% · Clean · 18 tasks](https://arxiv.org/html/2612.17052) | [Re-noise-and-label](https://arxiv.org/abs/2612.17052) | primary-table-checked; Checked Table 2(a). One unguided video step and two action steps with a corrected noise level and label. 900 matched pairs in the further set. Released and uncorrected settings are reference values. |

## LIBERO

### Primary · LaRA-VLA

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| LaRA-VLA | [97.9% · spatial / goal / object / long](https://arxiv.org/html/2602.01166v3) | [LaRA-VLA](https://arxiv.org/abs/2602.01166) | primary-table-checked; Original evaluation table checked on 2026-12-07. Generated multimodal reasoning annotations; four suites, ten tasks per suite and 50 rollouts per task. This is not action-only supervision. |

### Primary · FLASH + Triton-π0

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| FLASH + Triton-π0 | [93.8% · spatial / object / goal / long](https://arxiv.org/html/2605.13778) | [Realtime-VLA FLASH](https://arxiv.org/abs/2605.13778) | primary-table-checked; Original evaluation table checked on 2026-12-07. FLASH+Triton-pi0 configuration, not FLASH alone; the table reports 19.1 ms average latency and 3.04x speedup. This is an inference-system configuration. |

### Primary · Mixture of Horizons

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Mixture of Horizons | [99% · goal / long / object / spatial](https://arxiv.org/html/2511.19433v1) | [Mixture of Horizons](https://arxiv.org/abs/2511.19433) | primary-table-checked; Original evaluation table checked on 2026-12-07. One jointly trained four-suite policy, 30k iterations, batch 32, one training seed, horizons 3 through 30 in increments of 3; 500 trials per suite and first-five-action execution. Its seven-task RoboTwin study is separate. |

### Primary · SaiVLA-0

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| SaiVLA-0 | [99% · goal / long / object / spatial](https://arxiv.org/html/2603.08124) | [SaiVLA-0](https://arxiv.org/abs/2603.08124) | primary-table-checked; Original evaluation table checked on 2026-12-07. Tripartite + ParaCAT, N=1, K=16, no ROI; 500 episodes per suite. The paper prints 99.0%, while the community reports the unrounded 98.95% mean. |

### Primary · Qwen-VLA-Instruct

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Qwen-VLA-Instruct | [97.9% · Four-suite aggregate; per-suite values not reported](https://arxiv.org/html/2605.30280v1#S5.T4) | [Qwen-VLA](https://arxiv.org/abs/2605.30280) | primary-table-checked; The 97.9 LIBERO result is for the jointly trained cross-embodiment Instruct model, not separately fine-tuned suite-specific models. Missing per-suite values remain empty. |

### Primary · BPP

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Behavior Prompting Policy (BPP) | [97.48% · goal / long / object / spatial](https://arxiv.org/html/2606.30457v2) | [Behavior Prompting Policy](https://arxiv.org/abs/2606.30457) | primary-table-checked; Appendix C Table 1 reports Spatial=97.40, not the community 98.93. The curated row is corrected; the original community values remain in communityReported and the immutable source snapshot. The paper aggregate is 97.48. |

### Primary · vla-adapter pro

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| vla-adapter pro | [98.5% · goal / long / object / spatial](https://arxiv.org/html/2509.09372) | [VLA-Adapter](https://arxiv.org/abs/2509.09372) | primary-table-checked; Original evaluation table checked on 2026-12-07. Pro with Qwen2.5-0.5B, separate projections and RoPE; batch 16, up to 150k steps. Original VLA-Adapter reports 97.3%, not this Pro result. |

### Primary · pi0.5(Flow-Noise)

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| pi0.5(Flow-Noise) | [98.3% · goal / long / object / spatial](https://arxiv.org/html/2510.25889) | [π-RL](https://arxiv.org/abs/2510.25889) | primary-table-checked; Original evaluation table checked on 2026-12-07. One-trajectory SFT followed by online RL of the action expert with the VLM frozen. Additional reward-driven interaction is part of the recipe. |

### Conflict · OpenVLA-OFT (RLinf-GRPO)

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| OpenVLA-OFT (RLinf-GRPO) | [98.1% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [RLinf-VLA](https://arxiv.org/abs/2510.06710) | source-conflict; Current paper values differ from the community four-suite row and include LIBERO-90. Preserve the original community record; its exact version remains unresolved. Do not average the five displayed suite values as if all suites contained equal task counts. |

### Primary · x-VLA

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| x-VLA | [98.1% · goal / long / object / spatial](https://arxiv.org/html/2510.10274v1) | [X-VLA](https://arxiv.org/abs/2510.10274) | primary-table-checked; Original evaluation table checked on 2026-12-07. Full X-VLA configuration, distinct from the separately reported PEFT/LoRA setting. |

### Primary · Flower

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Flower | [96.9% · goal / long / object / spatial](https://arxiv.org/html/2509.04996v1) | [FLOWER](https://arxiv.org/abs/2509.04996) | primary-table-checked; Original evaluation table checked on 2026-12-07. Four-suite mean excludes LIBERO-90. Fine-tuning uses 30k steps per setting and 50 rollouts per task. Table Long=94.9 differs from surrounding prose mentioning 93.5; the explicit table is used. |

### Primary · Pi0.5

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Pi0.5 | [96.85% · goal / long / object / spatial](https://arxiv.org/html/2510.25889) | [π0.5](https://arxiv.org/abs/2504.16054) | primary-table-checked; Original evaluation table checked on 2026-12-07. Full-dataset SFT baseline in the pi_RL evaluation paper, not Flow-Noise online RL or the original pi0.5 introduction. The paper prints 96.9%; 96.85% is the unrounded mean. |

### Primary · Pi0

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Pi0 | [94.15% · goal / long / object / spatial](https://arxiv.org/html/2502.19645v1) | [π0](https://arxiv.org/abs/2410.24164) | primary-table-checked; Original evaluation table checked on 2026-12-07. Fine-tuned pi0 baseline in the OFT evaluation paper, with third-person/wrist images, proprioception and language. The paper prints 94.2%; 94.15% is the unrounded mean. Model-introduction and score sources are different. |

### Primary · smolVLA(0.45b)

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| smolVLA(0.45b) | [87.3% · goal / long / object / spatial](https://arxiv.org/html/2506.01844v1) | [SmolVLA](https://arxiv.org/abs/2506.01844) | primary-table-checked; Original evaluation table checked on 2026-12-07. 0.45B model, multitask simulation training, initialized from the VLM without robotics pretraining for this experiment. RoboDojo Single Task conditions do not apply to this row. |

### Primary · pi0fast

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| pi0fast | [85.5% · goal / long / object / spatial](https://arxiv.org/html/2502.19645v1) | [FAST](https://arxiv.org/abs/2501.09747) | primary-table-checked; Original evaluation table checked on 2026-12-07. Fine-tuned pi0+FAST comparison in the OFT evaluation paper. Model-introduction and score sources differ; this is not the weaker VLM-initialized FAST setting. |

### Primary · Octo

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Octo | [75.1% · goal / long / object / spatial](https://arxiv.org/html/2406.09246v3) | [Octo](https://arxiv.org/abs/2405.12213) | primary-table-checked; Primary result is OpenVLA v3 Appendix E, Table 12, not the Octo introduction. v1 lacks these LIBERO experiments. Failed demos removed: 68/500 Spatial, 46/500 Object, 72/500 Goal and 121/500 Long. |

### Primary · VLA-0

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| VLA-0 | [94.7% · goal / long / object / spatial](https://arxiv.org/html/2510.13054v1) | [VLA-0](https://arxiv.org/abs/2510.13054) | primary-table-checked; Original evaluation table checked on 2026-12-07. No large-scale action pretraining; third-person and wrist images. Ten tasks per suite, 50 episodes per task. |

### Conflict · GR00TN1.6

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| GR00TN1.6 | [96.99% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | Exact paper unverified / see mapping below | source-conflict; The official N1.6 branch percentages match the community row after rounding, but its Spatial 195/200, Object 197/200 and Long 189/200 counts disagree with those percentages. No aggregate or formal paper is supplied. Keep the version-specific official source and expose the inconsistency. |

### Primary · ThinkAct

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| ThinkAct | [84.4% · goal / long / object / spatial](https://arxiv.org/html/2507.16815v1) | [ThinkAct](https://arxiv.org/abs/2507.16815) | primary-table-checked; Original evaluation table checked on 2026-12-07. Reinforced visual latent planning followed by reasoning-enhanced action adaptation; 500 trials per suite and three random seeds. |

### Primary · OpenVLA-OFT

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| OpenVLA-OFT | [97.1% · goal / long / object / spatial](https://arxiv.org/html/2502.19645v1) | [OpenVLA-OFT](https://arxiv.org/abs/2502.19645) | primary-table-checked; Original evaluation table checked on 2026-12-07. Separate suite-specific LoRA fine-tuning, unsuccessful demonstrations filtered, best evaluated checkpoint selected. Third-person/wrist images, proprioception, language, continuous L1 actions, chunk length eight, full-chunk execution; 500 trials per suite. |

### Conflict · CoT-VLA

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| CoT-VLA | [81.13% · goal / long / object / spatial](https://vlaleaderboard.com/benchmark/libero) | [CoT-VLA](https://arxiv.org/abs/2503.22020) | source-conflict; The original paper itself prints 81.13 although its four suite values average 83.925; the community repeats this inconsistency. Preserve the printed value and do not silently substitute ThinkAct's later 83.9 baseline. Three seeds; 500 episodes per suite. |

### Community · 4 suites · verification pending

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| 3DWMT-ABC (Full) | [87.8% · spatial / goal / object / long](https://vlaleaderboard.com/benchmark/libero) | Exact paper unverified / see mapping below | community-unverified; The original table, model version, and training conditions still require individual verification. |

### Primary · RotVLA

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| RotVLA | [98.2% · spatial / object / goal / long](https://arxiv.org/html/2605.13403) | [RotVLA](https://arxiv.org/abs/2605.13403) | primary-table-checked; Original evaluation table checked on 2026-12-07. One multitask model jointly fine-tuned on four suites for 80k steps; about 1.7B parameters. Its author RoboTwin settings are separate from Clean50. |

### Primary · PredVLA

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| PredVLA | [75.35% · spatial / goal / object / long](https://arxiv.org/html/2608.26673) | [PredVLA](https://arxiv.org/abs/2608.26673) | primary-table-checked; Original evaluation table checked on 2026-12-07. Fourteen independently trained seeds; 675,732 trainable parameters excluding frozen frontend, no robot-data pretraining. Four-suite mean 75.35 differs from the three-suite mean 86.94; retain seed variability. |

### Primary · ImageWAM

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| ImageWAM | [98.4% · spatial / object / goal / long](https://arxiv.org/html/2606.19531#S4.T2) | [ImageWAM](https://arxiv.org/abs/2606.19531) | primary-table-checked; The paper's main RoboTwin results include randomized training data and cannot be compared directly with the clean-demonstration-only official board. LIBERO-Plus remains separate from original LIBERO. |

### Primary · SEAL

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| SEAL | [96% · long](https://arxiv.org/html/2510.16281) | [SEAL](https://arxiv.org/abs/2510.16281) | primary-table-checked; Original evaluation table checked on 2026-12-07. LIBERO-10-trained SEAL, Long only, 50 trials per task; GPT-4o runtime verification. Other training datasets yield separate results of 94 and 97. |

### Primary · OAT (L, SigLIP)

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| OAT (L, SigLIP) | [58.4% · long](https://arxiv.org/html/2604.03191v1) | [The Compression Gap](https://arxiv.org/abs/2604.03191) | primary-table-checked; Original evaluation table checked on 2026-12-07. OAT L with SigLIP; LIBERO-10 only, 300 epochs, evaluation every 50 epochs with 500 rollouts. Reported score is the peak; multiseed variance is left to future work. |

### Primary · CLAP-RF

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| CLAP-RF | [97.2% · spatial / object / goal / long](https://arxiv.org/html/2601.04061v2#S5.T4) | [CLAP](https://arxiv.org/abs/2601.04061) | primary-table-checked; 97.2 is the result of one policy jointly trained across all four suites; it is not unconditionally comparable with suite-specific expert models. |

### Primary · SimpleVLA-RL (OpenVLA-OFT)

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| SimpleVLA-RL (OpenVLA-OFT) | [99.1% · spatial / object / goal / long](https://arxiv.org/html/2509.09674v1#S4.T2) | [SimpleVLA-RL](https://arxiv.org/abs/2509.09674) | primary-table-checked; 99.1 is a mean under a particular four-suite LIBERO protocol; online environment interaction adds a different budget from demonstration-only behavior cloning. |

### Primary · π0-PLD

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| π0-PLD | [97.2% · spatial / object / goal](https://arxiv.org/html/2511.00091) | [Probe, Learn, Distill](https://arxiv.org/abs/2511.00091) | primary-table-checked; Original evaluation table checked on 2026-12-07. Three suites excluding Long; pi0 fine-tuned using residual-RL-generated data; 50 test episodes per task. Additional online experience is part of the recipe. |

### Primary · SV-VLA

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| SV-VLA | [90.9% · goal / object / spatial](https://arxiv.org/html/2604.02965v1) | [SV-VLA](https://arxiv.org/abs/2604.02965) | primary-table-checked; Original evaluation table checked on 2026-12-07. Three suites excluding Long; macro-action chunk 64 with online speculative verification. The 2.17x speedup is relative to a K=8 baseline with 96.0% success in this setup. |

### Primary · FAR (I-JEPA-H)

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| FAR (I-JEPA-H) | [98.5% · spatial / object / goal / long](https://arxiv.org/html/2612.07966#S4.T2) | [FAR](https://arxiv.org/abs/2612.07966) | primary-table-checked; Original table: Table 2; Section 4.1. One four-suite reported result on 40 seen tasks, with 50 fixed initial states per task. The visual encoder stays frozen. Native eager H100 latency is 46.74 ms per chunk, with input/output included. |

### Primary · VLD-WAM (DiT-L)

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| VLD-WAM (DiT-L) | [98.4% · spatial / object / goal / long](https://arxiv.org/html/2612.07087) | [VLD-WAM](https://arxiv.org/abs/2612.07087) | primary-table-checked; Original table: Table 3 and appendix per-suite table. Four-suite standard LIBERO evaluation. Feedforward visual latent-change prediction and iterative action denoising are used. Separate from the robustness protocol. |

### Primary · VLD-WAM (DiT-L) · LIBERO-Plus

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| VLD-WAM (DiT-L) · LIBERO-Plus | [85.7% · LIBERO-Plus · seven perturbation categories](https://arxiv.org/html/2612.07087) | [VLD-WAM](https://arxiv.org/abs/2612.07087) | primary-table-checked; Original table: Table 3 and appendix perturbation table. The robustness result aggregates seven perturbation categories. It is separate from the four-suite standard LIBERO result. |

### Primary · Kairos 3.2 · standard LIBERO

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Kairos 3.2 · standard LIBERO | [98.3% · standard LIBERO](https://arxiv.org/html/2612.00978) | [Kairos 3.2](https://arxiv.org/abs/2612.00978) | primary-table-checked; Original table 6. Standalone shared-checkpoint model. The aggregate is reported separately from the LIBERO-Plus conditions. |

### Primary · Kairos 3.2 · LIBERO-Plus

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Kairos 3.2 · LIBERO-Plus | [92.9% · LIBERO-Plus](https://arxiv.org/html/2612.00978) | [Kairos 3.2](https://arxiv.org/abs/2612.00978) | primary-table-checked; Original table 6. Standalone shared-checkpoint policy. No external sparse-intervention agent in this row. |

### Primary · Kairos 3.2 + agent · LIBERO-Plus

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Kairos 3.2 + agent · LIBERO-Plus | [96.5% · LIBERO-Plus](https://arxiv.org/html/2612.00978) | [Kairos 3.2](https://arxiv.org/abs/2612.00978) | primary-table-checked; Original table 6. Sparse Judgment-in-the-Loop agent intervention. The paper reports 1.09 agent calls per episode on average. |

### Primary · JAM (0.09B)

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| JAM (0.09B) | [98.4% · spatial / object / goal / long](https://arxiv.org/html/2612.10944) | [JAM](https://arxiv.org/abs/2612.10944) | primary-table-checked; Original table 1. Forty tasks with visual and language inputs. The policy excludes external embodied pretraining and reports A100 model-query latency. |

### Primary · K9D-v2 · LIBERO-PRO

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| K9D-v2 · LIBERO-PRO | [93.8% · LIBERO-PRO · 4 suites and 5 perturbation types](https://arxiv.org/html/2612.08663) | [K9D-v2](https://arxiv.org/abs/2612.08663) | primary-table-checked; Original table 3. The authors run 500 episodes for each suite and perturbation type, 10,000 total. Results use geometry-based tool-assisted execution. |

### Primary · RAPID-WAM action-only · LIBERO-Plus

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| RAPID-WAM action-only · LIBERO-Plus | [70.7% · LIBERO-Plus](https://arxiv.org/html/2612.08628) | [RAPID-WAM](https://arxiv.org/abs/2612.08628) | primary-table-checked; Original table A2. Locally trained by the authors under their matched action-only comparison, after 21,700 updates. Distinct from inverse-dynamics and joint variants. |

### Primary · DuoWAM · LIBERO-Plus

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| DuoWAM · LIBERO-Plus | [85.2% · LIBERO-Plus](https://arxiv.org/html/2612.12636) | [DuoWAM](https://arxiv.org/abs/2612.12636) | primary-table-checked; Original Table I. Seven perturbation categories, 2,000 LIBERO demonstrations, and 10,030 evaluation episodes in the matched training comparison. |

### Primary · PAD four-suite policy

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| PAD-WAM | [98.2% · Spatial / Object / Goal / Long](https://arxiv.org/html/2612.14844) | [PAD-WAM](https://arxiv.org/abs/2612.14844) | primary-table-checked; Checked Table 2. Four nominal suites. The PAD entry uses selective prediction and no embodied pretraining. |

### Primary · Four-suite robot-use agent

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Phycoder | [75% · Spatial / Object / Goal / Long](https://arxiv.org/html/2612.15470) | [Phycoder](https://arxiv.org/abs/2612.15470) | primary-table-checked; Checked Section 4 and Table 1. Robot-use agent trained jointly on 40 tasks with binary simulation rewards. Evaluated on held-out initial states with an equal-suite macro average. |

### Primary · Spatial suite joint pose shift

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Gaia-VLA | [83% · LIBERO-Spatial · unseen objects and cameras](https://arxiv.org/html/2612.14139) | [Gaia-VLA](https://arxiv.org/abs/2612.14139) | primary-table-checked; Checked Section 5 and Table 1. LIBERO-Spatial only with joint unseen object and camera poses. The three-simulator mean is 59.3%. |

### Primary · Four suites with pointmap inputs

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| GeoAlign-WAM | [97.4% · Spatial / Object / Goal / Long](https://arxiv.org/html/2612.16256) | [GeoAlign-WAM](https://arxiv.org/abs/2612.16256) | primary-table-checked; Checked Tables 2–3. The 6.3B model receives images and pointmaps. The aggregate follows Table 2 and suite values follow Table 3. |

### Primary · Original with imagined complementary view

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Viewpoint Imagination | [90.75% · Spatial / Goal / Object / LIBERO-10](https://arxiv.org/html/2606.10862) | [LIBERO-Occ](https://arxiv.org/abs/2606.10862) | primary-table-checked; Checked Table 2, Ours row. Original evaluation with a generated view. The ground-truth complementary view baseline is excluded. |

### Primary · Single checkpoint across nominal and Plus

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| STARFlow Policy | [98.35% · Spatial / Object / Goal / Long](https://arxiv.org/html/2612.16334) | [STARFlow Policy](https://arxiv.org/abs/2612.16334) | primary-table-checked; Checked Tables 1 and 6. Table 1 reports 1,967 of 2,000 episodes as 98.35%. Table 6 rounds the same result to 98.4%. |

### Primary · Four-suite color-only robot-use agent

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Unified-RUA-4B | [95.4% · Spatial / Object / Goal / LIBERO-10](https://arxiv.org/html/2612.16356) | [Unified-RUA](https://arxiv.org/abs/2612.16356) | primary-table-checked; Checked Section 4 and Table 1. 2,000 episodes with an offline supervised agent using color images, no external 3D tools and direct continuous action chunks. |

## LIBERO-Pro

### Primary · SpecRUA paired Agent split

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| SpecRUA | [87.9% · 240 paired LIBERO-Pro cases](https://arxiv.org/html/2612.14929) | [SpecRUA](https://arxiv.org/abs/2612.14929) | primary-table-checked; Checked Section 3 and Table 1. Matched case and seed comparison with ORA. Estimated latency is 644.2 seconds; raw wall-clock time is reported separately. |

## LIBERO-Plus

### Primary · PAD seven perturbations

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| PAD-WAM | [73.7% · Seven perturbations](https://arxiv.org/html/2612.14844) | [PAD-WAM](https://arxiv.org/abs/2612.14844) | primary-table-checked; Checked Table 1. Seven distribution shifts, using the PAD policy without embodied pretraining. |

### Primary · Zero-shot robot-use agent

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Phycoder | [72.5% · LIBERO-Plus overall](https://arxiv.org/html/2612.15470) | [Phycoder](https://arxiv.org/abs/2612.15470) | primary-table-checked; Checked Table 1. Zero-shot robustness evaluation of the same robot-use agent trained in nominal LIBERO. |

### Primary · HWM-0 seven-category macro average

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| HWM-0 | [94.5% · Seven perturbations](https://horizonrobotics.github.io/HWM/assets/hwm-0-technical-report-preview.pdf) | [HWM-0](https://horizonrobotics.github.io/HWM/assets/hwm-0-technical-report-preview.pdf) | primary-table-checked; Checked Table 8. Equal-weight mean across seven perturbations. The report also records a source-reported aggregate of 94.2% with different weighting. |

### Primary · Pointmap inputs under seven perturbations

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| GeoAlign-WAM | [81% · Seven perturbations](https://arxiv.org/html/2612.16256) | [GeoAlign-WAM](https://arxiv.org/abs/2612.16256) | primary-table-checked; Checked Table 2. Overall LIBERO-Plus result with geometry-action alignment during training. The auxiliary future head is removed for execution. |

### Primary · Seven perturbations, nominal checkpoint

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| STARFlow Policy | [72.6% · Seven perturbations](https://arxiv.org/html/2612.16334) | [STARFlow Policy](https://arxiv.org/abs/2612.16334) | primary-table-checked; Checked Table 7. Same checkpoint as nominal LIBERO. The overall figure is computed across instances. |

## LIBERO-Occ

### Primary · Occlusion with pointmap inputs

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| GeoAlign-WAM | [83.1% · Spatial / Goal / Object / LIBERO-10](https://arxiv.org/html/2612.16256) | [GeoAlign-WAM](https://arxiv.org/abs/2612.16256) | primary-table-checked; Checked Table 4. Four-suite occlusion evaluation using robot-frame pointmaps alongside color images. |

### Primary · Occluded with imagined complementary view

| Model | Reported result | Paper / report | Status / conditions |
|---|---|---|---|
| Viewpoint Imagination | [65.05% · Spatial / Goal / Object / LIBERO-10](https://arxiv.org/html/2606.10862) | [LIBERO-Occ](https://arxiv.org/abs/2606.10862) | primary-table-checked; Checked Table 2, Ours row. Occluded evaluation with a generated view. The ground-truth complementary view baseline is excluded. |

[Benchmark guide and remaining gaps](README.md) · [LIBERO table audit](../data/libero-table-audit.json)

## Complete model-to-paper mapping

Exact papers, family references, and unresolved versions are recorded separately. Direct links are retained for formal PDFs whose dates or other metadata remain unverified.

| Benchmark | Model | Paper relationship | Source / open issue |
|---|---|---|---|
| robodojo | GigaBrain-0.8-WAM-Preview | unresolved | The official board identifies this preview by name. No matching 0.8 preview report was verified. |
| robodojo | GO-3 Nano Preview | unresolved | The adapter lists GE-Act 2.0 only as a method reference; no formal GO-3 Nano paper was verified. The Agent entry has an official protocol-exception marker and must be displayed separately. |
| robodojo | EmbodiedEvo | exact_model_report | [Paper / report](https://arxiv.org/abs/2610.18867) |
| robodojo | WALL-OSS-1.0-lite | unresolved | The exact checkpoint card documents a Qwen3.5-based policy with keyframe retention and a residual action refiner. The complete report for this checkpoint remains unverified. |
| robodojo | VPP2 | exact_model_report | [Paper / report](https://arxiv.org/abs/2610.10270) |
| robodojo | PhysicalRSI | unresolved | The official adapter README marks the paper as TBD. Original code and a board entry are available, but no formal report was verified. |
| robodojo | Awomo-0.5 | exact_model_report | [Paper / report](https://awomo-westlakedi.github.io/Awomo-0.5-page/assets/awomo-0.5-report.pdf) |
| robodojo | Simate-beta | unresolved | The official adapter README does not provide a paper. |
| robodojo | Rex-M1 Preview | unresolved | The official adapter README says the paper is unpublished. Referencing Xiaomi-Robotics-1 code does not establish a paper for this model. |
| robodojo | VPP2-Preview | family_report | [Paper / report](https://arxiv.org/abs/2610.10270) |
| robodojo | InternW0-Δ | exact_model_report | [Paper / report](https://arxiv.org/abs/2609.31394) |
| robodojo | Liber-0 Preview | unresolved | The official adapter README marks the paper as pending. |
| robodojo | Liber-0 Lite | unresolved | The official adapter README marks the paper as pending. |
| robodojo | GPT-6-Astra | unresolved | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | DM0.5 | unresolved | DM0 has a verified report (2602.14974), but no exact DM0.5 report was established. Do not assign the predecessor to this checkpoint. |
| robodojo | ME-Brain-1.0 | exact_model_report | [Paper / report](https://arxiv.org/abs/2609.24271) |
| robodojo | GalaxeaVLA (G0.5) | exact_model_report | [Paper / report](https://arxiv.org/abs/2608.11739) |
| robodojo | Xiaomi-Robotics-1 | exact_model_report | [Paper / report](https://arxiv.org/abs/2607.15330) |
| robodojo | MachEmbodied-U0 | exact_model_report | [Paper / report](https://arxiv.org/abs/2609.25627) |
| robodojo | OpenWAM-α | exact_model_report | [Paper / report](https://arxiv.org/abs/2609.07398) |
| robodojo | Meituan-Robotics-0 | exact_model_report | [Paper / report](https://arxiv.org/abs/2611.08577) |
| robodojo | HWM-CogWAM | unresolved | The official adapter README states that arXiv is not yet public; weights and implementation can be checked. |
| robodojo | Hy-Embodied-0.5-VLA | exact_model_report | [Paper / report](https://arxiv.org/abs/2606.14409) |
| robodojo | KinRT | exact_model_report | [Paper / report](https://arxiv.org/abs/2607.26807) |
| robodojo | SimpleMemVLA | exact_model_report | [Paper / report](https://arxiv.org/abs/2609.05533) |
| robodojo | Spatial Forcing | exact_model_report | [Paper / report](https://arxiv.org/abs/2510.12276) |
| robodojo | Pi-05 | exact_model_report | [Paper / report](https://arxiv.org/abs/2504.16054) |
| robodojo | InternVLA-A1.5 | exact_model_report | [Paper / report](https://arxiv.org/abs/2607.04988) |
| robodojo | StarVLA-PI_v3 | family_report | [Paper / report](https://arxiv.org/abs/2604.05014) |
| robodojo | VLAct | family_report | [Paper / report](https://arxiv.org/abs/2604.05014) |
| robodojo | X-VLA | exact_model_report | [Paper / report](https://arxiv.org/abs/2510.10274) |
| robodojo | MolmoAct2 | exact_model_report | [Paper / report](https://arxiv.org/abs/2605.02881) |
| robodojo | StarVLA-GR00T | family_report | [Paper / report](https://arxiv.org/abs/2604.05014) |
| robodojo | StarVLA-OFT | family_report | [Paper / report](https://arxiv.org/abs/2604.05014) |
| robodojo | X-WAM | exact_model_report | [Paper / report](https://arxiv.org/abs/2604.26694) |
| robodojo | Xiaomi-Robotics-0 | exact_model_report | [Paper / report](https://arxiv.org/abs/2602.12684) |
| robodojo | StarVLA | exact_model_report | [Paper / report](https://arxiv.org/abs/2604.05014) |
| robodojo | GigaWorld-Policy-0 | exact_model_report | [Paper / report](https://arxiv.org/abs/2603.17240) |
| robodojo | GalaxeaVLA (G0) | exact_model_report | [Paper / report](https://arxiv.org/abs/2509.00576) |
| robodojo | LingBot-VLA | exact_model_report | [Paper / report](https://arxiv.org/abs/2601.18692) |
| robodojo | EventVLA | exact_model_report | [Paper / report](https://arxiv.org/abs/2606.20092) |
| robodojo | AHA-WAM | exact_model_report | [Paper / report](https://arxiv.org/abs/2606.09811) |
| robodojo | ABot-M0 | exact_model_report | [Paper / report](https://arxiv.org/abs/2602.11236) |
| robodojo | Fast-WAM | exact_model_report | [Paper / report](https://arxiv.org/abs/2603.16666) |
| robodojo | Pi-0 | exact_model_report | [Paper / report](https://arxiv.org/abs/2410.24164) |
| robodojo | DeepSeek-Flash | unresolved | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | GROOT-N1.7 | unresolved | The current official README's Paper link points to GR00T N1 (2503.14734), not a dedicated N1.7 report. |
| robodojo | InternVLA-A1 | exact_model_report | [Paper / report](https://arxiv.org/abs/2601.02456) |
| robodojo | SmolVLA (Single Task) | exact_model_report | [Paper / report](https://arxiv.org/abs/2506.01844) |
| robodojo | LDA-1B | exact_model_report | [Paper / report](https://arxiv.org/abs/2602.12215) |
| robodojo | GPT-5.5 | unresolved | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | ACT (Single Task) | exact_model_report | [Paper / report](https://arxiv.org/abs/2304.13705) |
| robodojo | GO-1 | exact_model_report | [Paper / report](https://arxiv.org/abs/2503.06669) |
| robodojo | H-RDT | exact_model_report | [Paper / report](https://arxiv.org/abs/2507.23523) |
| robodojo | RDT | exact_model_report | [Paper / report](https://arxiv.org/abs/2410.07864) |
| robodojo | DM0 | exact_model_report | [Paper / report](https://arxiv.org/abs/2602.14974) |
| robodojo | Dexora-1B | exact_model_report | [Paper / report](https://arxiv.org/abs/2605.18722) |
| robodojo | A1 | exact_model_report | [Paper / report](https://arxiv.org/abs/2604.05672) |
| robodojo | Spirit v1.5 | unresolved | The official adapter README marks the paper as TBD. Retain the board row while awaiting verification of a formal source. |
| robodojo | TinyVLA | exact_model_report | [Paper / report](https://arxiv.org/abs/2409.12514) |
| robodojo | OpenVLA-OFT | exact_model_report | [Paper / report](https://arxiv.org/abs/2502.19645) |
| robodojo | WorldScape-R²SI | model_paper | [Paper / report](https://r2si.worldscape.io/report.pdf) |
| robodojo | HexaShell-Preview | exact_model_report | [Paper / report](https://arxiv.org/abs/2610.23479v2) |
| robodojo | EWAM | exact_model_report | [Paper / report](https://arxiv.org/abs/2609.39973) |
| robodojo | PyRUA-Lean | exact_model_report | [Paper / report](https://arxiv.org/abs/2610.01939) |
| robodojo | HWM-0 Preview | unresolved | The HWM-0 report Table 2 describes HWM-0 and reports 48.20 progress / 40.89% success. The official HWM-0 Preview row is a different checkpoint or protocol and remains unresolved. |
| robodojo | Q0-Preview | unresolved | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | SOLVE | exact_model_report | [Paper / report](https://arxiv.org/abs/2611.34750) |
| robodojo | Agent-as-Policy | exact_model_report | [Paper / report](https://arxiv.org/abs/2609.12541) |
| robodojo | Era0-Preview | unresolved | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | SenseNova-RoboRSI | unresolved | The official repository distinguishes the 27B model release from a forthcoming RoboRSI technical report. The cited 2610.22471 empirical study does not establish an exact report for the later checkpoint. |
| robodojo | JoyAI-VL | unresolved | The official adapter README provides no paper. A RoboDojo implementation based on HexaShell is not an independent report. |
| robodojo | Bagel-Robotics-1 | unresolved | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | SANA-Robot | exact_model_report | [Paper / report](https://arxiv.org/abs/2611.28943) |
| robodojo | Motubrain 2.0 | exact_model_report | [Paper / report](https://www.motubrain.com/assets/motubrain-2-tech-report.pdf) |
| robodojo | Mibot-RUA | unresolved | The official adapter README contains implementation/task-knowledge files only; no formal report was verified. |
| robodojo | WorldScape Policy 2.5-Preview | unresolved | The public adapter verifies Policy 2 (2607.18840), but not an exact report for Policy 2.5-Preview. |
| robodojo | HexaShell | exact_model_report | [Paper / report](https://arxiv.org/abs/2610.23479v3) |
| robodojo | Era0 | unresolved | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | BennuFork | exact_model_report | [Paper / report](https://arxiv.org/abs/2612.07080) |
| robodojo | ME_Brain_RSI | unresolved | No original paper or formal report for the exact version has been verified. Retain the official model row as unresolved; marketing material does not substitute for a paper. |
| robodojo | ResWAM | exact_model_report | [Paper / report](https://arxiv.org/abs/2611.19559) |
| robodojo | PyRUA-REAL | exact_model_report | [Paper / report](https://arxiv.org/abs/2611.06768) |
| robodojo | SLA-Preview | exact_model_report | [Paper / report](https://arxiv.org/abs/2611.08373) |
| robodojo | MWA-Phoenix | exact_model_report | [Paper / report](https://arxiv.org/abs/2611.24938) |
| robotwin | GigaBrain-0.7 | exact_model_report | [Paper / report](https://arxiv.org/abs/2608.15875) |
| robotwin | π0.5 | exact_model_report | [Paper / report](https://arxiv.org/abs/2504.16054) |
| robotwin | X-WAM | exact_model_report | [Paper / report](https://arxiv.org/abs/2604.26694) |
| robotwin | X-VLA | exact_model_report | [Paper / report](https://arxiv.org/abs/2510.10274) |
| robotwin | Xiaomi Robotics-0 | exact_model_report | [Paper / report](https://arxiv.org/abs/2602.12684) |
| robotwin | EventVLA | exact_model_report | [Paper / report](https://arxiv.org/abs/2606.20092) |
| robotwin | AHA-WAM | exact_model_report | [Paper / report](https://arxiv.org/abs/2606.09811) |
| robotwin | FastWAM | exact_model_report | [Paper / report](https://arxiv.org/abs/2603.16666) |
| robotwin | Spatial Forcing | exact_model_report | [Paper / report](https://arxiv.org/abs/2510.12276) |
| robotwin | starVLA | exact_model_report | [Paper / report](https://arxiv.org/abs/2604.05014) |
| robotwin | Abot-M0 | exact_model_report | [Paper / report](https://arxiv.org/abs/2602.11236) |
| robotwin | GalaxeaVLA | unresolved | The board does not identify G0 versus G0.5. The upstream project now uses G0.5, which does not establish the identity of an older board checkpoint. |
| robotwin | 4D-WAM | exact_model_report | [Paper / report](https://arxiv.org/abs/2608.08023) |
| robotwin | OLA-Geo | unresolved | No public paper or official report matching this exact model name was located. |
| robotwin | UniWAM | exact_model_report | [Paper / report](https://arxiv.org/abs/2610.02054) |
| robotwin | ME-Dex-1.0 | exact_model_report | [Paper / report](https://arxiv.org/abs/2609.21449) |
| robotwin | WorldScape Policy 2.0 | exact_model_report | [Paper / report](https://arxiv.org/abs/2607.18840) |
| robotwin | PatchWAM | paper_found_checkpoint_pending | [Paper / report](https://arxiv.org/abs/2609.25961) |
| robotwin | Discrete Forcing | exact_model_report | [Paper / report](https://arxiv.org/abs/2609.39526) |
| robotwin | ViGAR | exact_model_report | [Paper / report](https://arxiv.org/abs/2610.02368) |
| robotwin | RDT | exact_model_report | [Paper / report](https://arxiv.org/abs/2410.07864) |
| robotwin | π0 | exact_model_report | [Paper / report](https://arxiv.org/abs/2410.24164) |
| robotwin | ACT | exact_model_report | [Paper / report](https://arxiv.org/abs/2304.13705) |
| robotwin | DP | exact_model_report | [Paper / report](https://arxiv.org/abs/2303.04137) |
| robotwin | DP3 | exact_model_report | [Paper / report](https://arxiv.org/abs/2403.03954) |
| robotwin | CloudRobo-WM-Preview | unresolved | A formal CloudRobo-WM PDF with November 13 in its filename was found, but its correspondence to the Preview checkpoint remains uncertain; the entries stay separate. |
| robotwin | MWA-Phoenix | exact_model_report | [Paper / report](https://arxiv.org/abs/2611.24938) |
| robotwin | PrismWAM | exact_model_report | [Paper / report](https://arxiv.org/abs/2610.26564) |
| robotwin | PrismWAM* | exact_model_report | [Paper / report](https://arxiv.org/abs/2610.26564) |
| robotwin | WorldLA | unresolved | The adapter states that arXiv is unavailable. Its 20K cached frame anchors are derived supervision, not additional demonstrations; this is not an independently verified public paper. |
| robotwin | GO-3 Nano Preview | unresolved | The adapter cites GE-Act 2.0 (2609.05588) only as a method reference; no evidence establishes it as the formal report for GO-3 Nano Preview. |
| robotwin | EWAM | exact_model_report | [Paper / report](https://arxiv.org/abs/2609.39973) |
| robotwin | PICA-WAM | exact_model_report | [Paper / report](https://arxiv.org/abs/2610.26813) |
| robotwin | SLA | exact_model_report | [Paper / report](https://arxiv.org/abs/2611.08373) |
| robotwin | Awomo-0.6 | unresolved | Only the formal Awomo-0.5 report was located. Its report or results must not be presented as Awomo-0.6; the exact 0.6 report remains unverified. |
| robotwin | CloudRobo-WM | exact_model_report | [Paper / report](https://github.com/Barry-Liang/CloudRobo-WM/blob/main/Cloudrobo_WM_20261113.pdf) |
| robotwin | HumanWAM-Goal | exact_model_report | [Paper / report](https://arxiv.org/abs/2611.06817) |
| robotwin | Motubrain 2.0 | report_link | [Paper / report](https://www.motubrain.com/assets/motubrain-2-tech-report.pdf) |
| robotwin | Noe-0-Preview | unresolved | No formal PDF or arXiv paper was located, and the blog does not establish an exact match to the December leaderboard version. Treat this as a research preview awaiting a paper, not formal paper News. |
| libero | LaRA-VLA | model_paper | [Paper / report](https://arxiv.org/abs/2602.01166) |
| libero | FLASH + Triton-π0 | model_paper | [Paper / report](https://arxiv.org/abs/2605.13778) |
| libero | Mixture of Horizons | model_paper | [Paper / report](https://arxiv.org/abs/2511.19433) |
| libero | SaiVLA-0 | model_paper | [Paper / report](https://arxiv.org/abs/2603.08124) |
| libero | Qwen-VLA-Instruct | model_paper | [Paper / report](https://arxiv.org/abs/2605.30280) |
| libero | Behavior Prompting Policy (BPP) | model_paper | [Paper / report](https://arxiv.org/abs/2606.30457) |
| libero | vla-adapter pro | model_paper | [Paper / report](https://arxiv.org/abs/2509.09372) |
| libero | pi0.5(Flow-Noise) | model_paper | [Paper / report](https://arxiv.org/abs/2510.25889) |
| libero | OpenVLA-OFT (RLinf-GRPO) | model_paper | [Paper / report](https://arxiv.org/abs/2510.06710) |
| libero | x-VLA | model_paper | [Paper / report](https://arxiv.org/abs/2510.10274) |
| libero | Flower | model_paper | [Paper / report](https://arxiv.org/abs/2509.04996) |
| libero | Pi0.5 | model_paper | [Paper / report](https://arxiv.org/abs/2504.16054) |
| libero | Pi0 | model_paper | [Paper / report](https://arxiv.org/abs/2410.24164) |
| libero | smolVLA(0.45b) | model_paper | [Paper / report](https://arxiv.org/abs/2506.01844) |
| libero | pi0fast | model_paper | [Paper / report](https://arxiv.org/abs/2501.09747) |
| libero | Octo | model_paper | [Paper / report](https://arxiv.org/abs/2405.12213) |
| libero | VLA-0 | model_paper | [Paper / report](https://arxiv.org/abs/2510.13054) |
| libero | GR00TN1.6 | unresolved | No exact formal paper verified; do not infer company affiliation from community metadata |
| libero | ThinkAct | model_paper | [Paper / report](https://arxiv.org/abs/2507.16815) |
| libero | OpenVLA-OFT | model_paper | [Paper / report](https://arxiv.org/abs/2502.19645) |
| libero | CoT-VLA | model_paper | [Paper / report](https://arxiv.org/abs/2503.22020) |
| libero | 3DWMT-ABC (Full) | unresolved | No exact formal paper verified; do not infer company affiliation from community metadata |
| libero | RotVLA | model_paper | [Paper / report](https://arxiv.org/abs/2605.13403) |
| libero | PredVLA | model_paper | [Paper / report](https://arxiv.org/abs/2608.26673) |
| libero | ImageWAM | model_paper | [Paper / report](https://arxiv.org/abs/2606.19531) |
| libero | SEAL | model_paper | [Paper / report](https://arxiv.org/abs/2510.16281) |
| libero | OAT (L, SigLIP) | model_paper | [Paper / report](https://arxiv.org/abs/2604.03191) |
| libero | CLAP-RF | model_paper | [Paper / report](https://arxiv.org/abs/2601.04061) |
| libero | SimpleVLA-RL (OpenVLA-OFT) | model_paper | [Paper / report](https://arxiv.org/abs/2509.09674) |
| libero | π0-PLD | model_paper | [Paper / report](https://arxiv.org/abs/2511.00091) |
| libero | SV-VLA | model_paper | [Paper / report](https://arxiv.org/abs/2604.02965) |
| libero | FAR (I-JEPA-H) | model_paper | [Paper / report](https://arxiv.org/html/2612.07966#S4.T2) |
| libero | VLD-WAM (DiT-L) | model_paper | [Paper / report](https://arxiv.org/html/2612.07087) |
| libero | VLD-WAM (DiT-L) · LIBERO-Plus | model_paper | [Paper / report](https://arxiv.org/html/2612.07087) |
| robotwin | FAR (DINOv3-H+) | model_paper | [Paper / report](https://arxiv.org/abs/2612.07966) |
| libero | Kairos 3.2 · standard LIBERO | model_paper | [Paper / report](https://arxiv.org/abs/2612.00978) |
| libero | Kairos 3.2 · LIBERO-Plus | model_paper | [Paper / report](https://arxiv.org/abs/2612.00978) |
| libero | Kairos 3.2 + agent · LIBERO-Plus | model_paper | [Paper / report](https://arxiv.org/abs/2612.00978) |
| robotwin | Kairos 3.2 standalone | model_paper | [Paper / report](https://arxiv.org/abs/2612.00978) |
| robotwin | Kairos 3.2 + agent | model_paper | [Paper / report](https://arxiv.org/abs/2612.00978) |
| libero | JAM (0.09B) | model_paper | [Paper / report](https://arxiv.org/abs/2612.10944) |
| robotwin | JAM Base (0.37B) | model_paper | [Paper / report](https://arxiv.org/abs/2612.10944) |
| libero | K9D-v2 · LIBERO-PRO | model_paper | [Paper / report](https://arxiv.org/abs/2612.08663) |
| libero | RAPID-WAM action-only · LIBERO-Plus | model_paper | [Paper / report](https://arxiv.org/abs/2612.08628) |
| robotwin | Hy-Embodied-Apexio-1.0 (m) without generative tier | model_paper | [Paper / report](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf) |
| robotwin | Hy-Embodied-Apexio-1.0 (m) with generative tier | model_paper | [Paper / report](https://github.com/Tencent-Hunyuan/Hy-Embodied-Apexio-1.0/blob/main/docs/Hy-Embodied-Apexio-1.0.pdf) |
| robotwin | StateWAM · Clean | model_paper | [Paper / report](https://arxiv.org/abs/2612.11841) |
| robotwin | StateWAM · Random | model_paper | [Paper / report](https://arxiv.org/abs/2612.11841) |
| libero | DuoWAM · LIBERO-Plus | model_paper | [Paper / report](https://arxiv.org/abs/2612.12636) |
| robodojo | Logic-S0.5 | unresolved | The official chart identifies the checkpoint and contributor. No exact formal report has been verified. |
| robodojo | WALL-WM-2.0-Preview | unresolved | The author card describes a starting point for fine-tuning. The exact evaluated checkpoint and matching technical report remain unverified. |

[Structured results](../data/leaderboard.json) · [Model registry](../data/model-registry.json) · [Official snapshots](../data/leaderboard-sources/) · [Verification audit](../data/benchmark-audit.json)
