<p align="center"><img src="assets/branding/embodied-research-logo.svg" alt="Embodied Research — Awesome Autonomous Embodied Research" width="360"></p>

<p align="center"><strong>A research map for embodied intelligence.</strong><br><sub>Explore papers, implementations, datasets, and evaluation benchmarks.</sub></p>

<p align="center"><strong>85</strong> papers &nbsp;·&nbsp; <strong>5</strong> datasets &nbsp;·&nbsp; <strong>4</strong> benchmarks<br><sub>Updated 2026-12-07 · Primary metadata checked · Abstract-level indexing</sub></p>

<p align="center"><a href="#industry-research-news">News</a> &nbsp;/&nbsp; <a href="#papers">Papers</a> &nbsp;/&nbsp; <a href="#public-datasets">Datasets</a> &nbsp;/&nbsp; <a href="#public-evaluation-benchmarks">Benchmarks</a> &nbsp;/&nbsp; <a href="#leaderboard">Leaderboard</a> &nbsp;/&nbsp; <a href="CONTRIBUTING.md">Contribute</a></p>

## Industry Research News

[Daily paper updates & source audit](News/README.md) · Blogs are excluded.

<details open>
<summary><strong>Company research</strong> · 0 reports</summary>

**On our radar** · Physical Intelligence · NVIDIA · Google DeepMind · Xiaomi · ByteDance · Alibaba · Unitree · Agibot · Figure

<sub>Since 2026-01-01 · Reports and series papers link to a research track. Dates use the first arXiv submission or the labeled official release date.</sub>

Company affiliations and formal-report status are reviewed separately; no unverified company reports are listed.

<sub>[Sources & coverage](data/industry-news.json) · Watchlist membership does not imply a verified paper entry.</sub>

</details>

## Research Tracks

| [**Humanoid**](#humanoid-and-whole-body-control) | [**VLA**](#vision-language-action-models) | [**World Models**](#embodied-world-models) | [**Learning / RSI**](#robot-learning-and-self-improvement) | [**Data / Perception**](#data-perception-and-navigation) |
|:---:|:---:|:---:|:---:|:---:|
| 6 papers | 27 papers | 29 papers | 11 papers | 12 papers |

<details>
<summary><strong>Resource Guide</strong> · Datasets, evaluation protocols, and tools</summary>

HUM: humanoid locomotion and whole-body control. VLA: vision-language-action and manipulation policies. Learning / RSI: reinforcement learning, adaptation and explicit self-improvement. Data / Perception: data, evaluation, spatial grounding and navigation.

**Datasets** · [Robot Demonstrations and Human Video](#robot-demonstrations-and-human-video) · [Cross-Embodiment Data](#cross-embodiment-data) · [Simulation and Synthetic Data](#simulation-and-synthetic-data)

**Benchmarks** · [Manipulation and Generalization](#manipulation-and-generalization) · [Long-Horizon and Memory](#long-horizon-and-memory) · [Embodied Navigation](#embodied-navigation)

[Import audit](data/import-audit.json) · [Pending sources](data/pending.json) · [Daily update policy](News/update-policy.md) · [License](#license)

</details>

## Papers

![Paper](assets/icons/paper.svg) Paper · ![GitHub](assets/icons/github.svg) GitHub · ![Project](assets/icons/project.svg) Project · ![Pending](assets/icons/github-pending.svg) Pending · ![Partial](assets/icons/github-partial.svg) Partial. Missing links are omitted.

<sub>Newest first · 2024 and earlier grouped together · Dataset names mentioned in abstracts; experimental splits require full-text review.</sub>

### Humanoid and Whole-Body Control

_6 papers; 0 with a verified public code link._

<details open>
<summary><strong>2026</strong> · 5 papers</summary>

| **Method / Paper** | **Venue** | **Focus** | **Datasets** | **Links** |
|---|---|---|---|:---:|
| **SuperMimic**<br><sub>SuperMimic: Scaling Humanoid Whole-Body Control with One Differentiable World Model</sub> | arXiv 2026 | <sub>Humanoid · Whole-Body Control</sub> |  | <a href="https://arxiv.org/abs/2610.28480" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://supermimic.github.io" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **I-BFM**<br><sub>I-BFM: Reward-Conditioned Robust Humanoid Interaction via Unsupervised Reinforcement Learning</sub> | arXiv 2026 | <sub>Humanoid · Whole-Body Control</sub> |  | <a href="https://arxiv.org/abs/2610.06129" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **PredActor**<br><sub>PredActor: Predictive Action Diffusion for Steerable Onboard Humanoid Control</sub> | arXiv 2026 | <sub>Humanoid · Whole-Body Control</sub> |  | <a href="https://arxiv.org/abs/2609.24840" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://masteryip.github.io/predactor.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **RoboNaldo**<br><sub>RoboNaldo: Accurate, Stable and Powerful Humanoid Soccer Shooting via Motion-Guided Curriculum Reinforcement Learning</sub> | arXiv 2026 | <sub>Humanoid · Whole-Body Control</sub> |  | <a href="https://arxiv.org/abs/2606.11092" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://opendrivelab.com/RoboNaldo" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **UniT**<br><sub>UniT: Toward a Unified Physical Language for Human-to-Humanoid Policy Learning and World Modeling</sub> | arXiv 2026 | <sub>Humanoid · Whole-Body Control</sub> |  | <a href="https://arxiv.org/abs/2604.19734" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://xpeng-robotics.github.io/unit/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |

</details>

<details>
<summary><strong>2025</strong> · 1 papers</summary>

| **Method / Paper** | **Venue** | **Focus** | **Datasets** | **Links** |
|---|---|---|---|:---:|
| **BeyondMimic**<br><sub>BeyondMimic: From Motion Tracking to Versatile Humanoid Control via Guided Diffusion</sub> | arXiv 2025 | <sub>Humanoid · Whole-Body Control</sub> |  | <a href="https://arxiv.org/abs/2508.08241" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://beyondmimic.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |

</details>

### Vision-Language-Action Models

_27 papers; 3 with a verified public code link._

<details open>
<summary><strong>2026</strong> · 15 papers</summary>

| **Method / Paper** | **Venue** | **Focus** | **Datasets** | **Links** |
|---|---|---|---|:---:|
| **Xiaomi-Robotics-U1**<br><sub>Xiaomi-Robotics-U1: Controllable Multi-View Generation and Editing for Embodied Intelligence</sub> | arXiv 2026 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2612.01730" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://robotics.xiaomi.com/xiaomi-robotics-u1.html" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **ScaleVLA**<br><sub>ScaleVLA: Scaling Vision-Language-Action Models to 552 Billion Parameters</sub> | arXiv 2026 | <sub>VLA · Manipulation</sub> | LIBERO | <a href="https://arxiv.org/abs/2611.21607" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **DTE**<br><sub>Where Do Embodied Decisions Come From? Rethinking Latent and Explicit Reasoning</sub> | arXiv 2026 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2609.34794" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://github.com/ocean-luna/openvla-decide-then-explain" title="GitHub — project repository; no verified implementation"><img src="assets/icons/github.svg" alt="GitHub — project repository; no verified implementation" width="28" height="24"></a> |
| **Chronos**<br><sub>Chronos: A Physics-Informed Full-History Framework for Non-Markovian Long-Horizon Manipulation</sub> | arXiv 2026 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2606.30318" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **Human Video Cotraining**<br><sub>What Matters When Cotraining Robot Manipulation Policies on Everyday Human Videos?</sub> | arXiv 2026 | <sub>VLA · Manipulation · Human Video</sub> |  | <a href="https://arxiv.org/abs/2606.06627" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://richardrl.github.io/what-matters-cotraining-human-videos/index.html" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **ERVLA**<br><sub>Revisiting Embodied Chain-of-Thought for Generalizable Robot Manipulation</sub> | arXiv 2026 | <sub>VLA · Manipulation</sub> | LIBERO | <a href="https://arxiv.org/abs/2606.03784" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://taoshuaiz.github.io/ERVLA/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **MMaDA-VLA**<br><sub>MMaDA-VLA: Large Diffusion Vision-Language-Action Model with Unified Multi-Modal Instruction and Generation</sub> | arXiv 2026 | <sub>VLA · Manipulation</sub> | LIBERO, CALVIN | <a href="https://arxiv.org/abs/2603.25406" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://yliu-cs.github.io/MMaDA-VLA" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **SG-VLA**<br><sub>SG-VLA: Learning Spatially-Grounded Vision-Language-Action Models for Mobile Manipulation</sub> | arXiv 2026 | <sub>VLA · Manipulation · Mobile Manipulation</sub> |  | <a href="https://arxiv.org/abs/2603.22760" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **AnolisVLA**<br><sub>AnolisVLA: Lightweight Vision-Language-Action Model with Deep State Space Models for Mobile Manipulation</sub> | arXiv 2026 | <sub>VLA · Manipulation · Mobile Manipulation</sub> |  | <a href="https://arxiv.org/abs/2603.15046" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **DAM-VLA**<br><sub>DAM-VLA: A Dynamic Action Model-Based Vision-Language-Action Framework for Robot Manipulation</sub> | arXiv 2026 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2603.00926" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **RDT2**<br><sub>RDT2: Exploring the Scaling Limit of UMI Data Towards Zero-Shot Cross-Embodiment Generalization</sub> | arXiv 2026 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2602.03310" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://rdt-robotics.github.io/rdt2/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **LangForce**<br><sub>LangForce: Bayesian Decomposition of Vision Language Action Models via Latent Action Queries</sub> | arXiv 2026 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2601.15197" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **TwinBrainVLA**<br><sub>TwinBrainVLA: Unleashing the Potential of Generalist VLMs for Embodied Tasks via Asymmetric Mixture-of-Transformers</sub> | arXiv 2026 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2601.14133" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://github.com/Phys-Brain/PhysBrain-VLA" title="GitHub — partial code release"><img src="assets/icons/github-partial.svg" alt="GitHub — partial code release" width="28" height="24"></a> |
| **Being-H0.5**<br><sub>Being-H0.5: Scaling Human-Centric Robot Learning for Cross-Embodiment Generalization</sub> | arXiv 2026 | <sub>VLA · Manipulation</sub> | LIBERO | <a href="https://arxiv.org/abs/2601.12993" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **VLM4VLA**<br><sub>VLM4VLA: Revisiting Vision-Language-Models in Vision-Language-Action Models</sub> | arXiv 2026 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2601.03309" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |

</details>

<details>
<summary><strong>2025</strong> · 5 papers</summary>

| **Method / Paper** | **Venue** | **Focus** | **Datasets** | **Links** |
|---|---|---|---|:---:|
| **CDGS**<br><sub>Compositional Diffusion with Guided Search for Long-Horizon Planning</sub> | arXiv 2025 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2601.00126" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://cdgsearch.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **PhysBrain**<br><sub>PhysBrain: Human Egocentric Data as a Bridge from Vision Language Models to Physical Intelligence</sub> | arXiv 2025 | <sub>VLA · Manipulation · Human Video</sub> |  | <a href="https://arxiv.org/abs/2512.16793" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **Being-H0**<br><sub>Being-H0: Vision-Language-Action Pretraining from Large-Scale Human Videos</sub> | arXiv 2025 | <sub>VLA · Manipulation · Human Video</sub> |  | <a href="https://arxiv.org/abs/2507.15597" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://beingbeyond.github.io/Being-H0" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **RodriNet**<br><sub>Rodrigues Network for Learning Robot Actions</sub> | arXiv 2025 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2506.02618" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **FAST**<br><sub>FAST: Efficient Action Tokenization for Vision-Language-Action Models</sub> | arXiv 2025 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2501.09747" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://www.pi.website/research/fast" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |

</details>

<details>
<summary><strong>2024 and earlier</strong> · 7 papers</summary>

| **Method / Paper** | **Venue** | **Focus** | **Datasets** | **Links** |
|---|---|---|---|:---:|
| **π0**<br><sub>π0: A Vision-Language-Action Flow Model for General Robot Control</sub> | arXiv 2024 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2410.24164" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://physicalintelligence.company/blog/pi0" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **RDT-1B**<br><sub>RDT-1B: a Diffusion Foundation Model for Bimanual Manipulation</sub> | arXiv 2024 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2410.07864" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://rdt-robotics.github.io/rdt-robotics/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **OpenVLA**<br><sub>OpenVLA: An Open-Source Vision-Language-Action Model</sub> | arXiv 2024 | <sub>VLA · Manipulation</sub> | Open X-Embodiment | <a href="https://arxiv.org/abs/2406.09246" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://github.com/openvla/openvla" title="GitHub — code released"><img src="assets/icons/github.svg" alt="GitHub — code released" width="28" height="24"></a>&nbsp;<a href="https://openvla.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **Octo**<br><sub>Octo: An Open-Source Generalist Robot Policy</sub> | arXiv 2024 | <sub>VLA · Manipulation</sub> | Open X-Embodiment | <a href="https://arxiv.org/abs/2405.12213" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://github.com/octo-models/octo" title="GitHub — code released"><img src="assets/icons/github.svg" alt="GitHub — code released" width="28" height="24"></a>&nbsp;<a href="https://octo-models.github.io" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **RT-2**<br><sub>RT-2: Vision-Language-Action Models Transfer Web Knowledge to Robotic Control</sub> | arXiv 2023 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2307.15818" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://robotics-transformer.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **ACT / ALOHA**<br><sub>Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware</sub> | arXiv 2023 | <sub>VLA · Manipulation</sub> | ALOHA | <a href="https://arxiv.org/abs/2304.13705" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://tonyzhaozh.github.io/aloha/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **Diffusion Policy**<br><sub>Diffusion Policy: Visuomotor Policy Learning via Action Diffusion</sub> | arXiv 2023 | <sub>VLA · Manipulation</sub> |  | <a href="https://arxiv.org/abs/2303.04137" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://diffusion-policy.cs.columbia.edu/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |

</details>

### Embodied World Models

_29 papers; 0 with a verified public code link._

<details open>
<summary><strong>2026</strong> · 17 papers</summary>

| **Method / Paper** | **Venue** | **Focus** | **Datasets** | **Links** |
|---|---|---|---|:---:|
| **Ψ-0.6**<br><sub>Ψ-0.6: Adaptive Streams of Thought in a Unified Vision-Language World Model</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2610.32177" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **RoboJEPA**<br><sub>RoboJEPA: Scaling Robotic Latent World Models</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2610.10515" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **RealtimeWAM**<br><sub>RealtimeWAM: One-Step Asynchronous World Action Models</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> | LIBERO, RoboTwin | <a href="https://arxiv.org/abs/2610.06617" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://github.com/ModelTC/LightX2V/tree/main/scripts/realtimewam" title="GitHub — project repository; no verified implementation"><img src="assets/icons/github.svg" alt="GitHub — project repository; no verified implementation" width="28" height="24"></a> |
| **OpenWAM**<br><sub>OpenWAM: An Open, Modular Exploration Towards Systematic World-Action Model Pretraining</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2609.07398" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://github.com/OpenWAM-Official/OpenWAM" title="GitHub — project repository; no verified implementation"><img src="assets/icons/github.svg" alt="GitHub — project repository; no verified implementation" width="28" height="24"></a>&nbsp;<a href="https://openwam-official.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **Faster-WAM**<br><sub>Faster-WAM: Do World Action Models Need Deep Action Modules?</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> | LIBERO, RoboTwin | <a href="https://arxiv.org/abs/2608.02365" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **ShadowDancer**<br><sub>ShadowDancer: Teaching Video World Models Any Action by Learning Unified Dynamics Representations from a Video and Its Shadow</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2607.28362" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://ShadowDancer-1.github.io" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **WLA**<br><sub>World-Language-Action Model for Unified World Modeling, Language Reasoning, and Action Synthesis</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2606.05979" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **WALL-WM**<br><sub>WALL-WM: Carving World Action Modeling at the Event Joints</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2606.01955" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **SANA-WM**<br><sub>SANA-WM: Efficient Minute-Scale World Modeling with Hybrid Linear Diffusion Transformer</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2605.15178" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://nvlabs.github.io/Sana/WM/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **X-WAM**<br><sub>Unified 4D World Action Modeling from Video Priors with Asynchronous Denoising</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> | RoboTwin | <a href="https://arxiv.org/abs/2604.26694" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://sharinka0715.github.io/X-WAM/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **Fast-WAM**<br><sub>Fast-WAM: Do World Action Models Need Test-time Future Imagination?</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> | LIBERO, RoboTwin | <a href="https://arxiv.org/abs/2603.16666" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://yuantianyuan01.github.io/FastWAM/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **LeWorldModel**<br><sub>LeWorldModel: Stable End-to-End Joint-Embedding Predictive Architecture from Pixels</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2603.19312" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **LPWM**<br><sub>Latent Particle World Models: Self-supervised Object-centric Stochastic Dynamics Modeling</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2603.04553" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://taldatech.github.io/lpwm-web" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **CoWVLA**<br><sub>Chain of World: World Model Thinking in Latent Motion</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2603.03195" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://fx-hit.github.io/cowvla-io" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **DreamZero**<br><sub>World Action Models are Zero-shot Policies</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2602.15922" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://dreamzero0.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **LDA-1B**<br><sub>LDA-1B: Scaling Latent Dynamics Action Model via Universal Embodied Data Ingestion</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2602.12215" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://pku-epic.github.io/LDA" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **PointWorld**<br><sub>PointWorld: Scaling 3D World Models for In-The-Wild Robotic Manipulation</sub> | arXiv 2026 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2601.03782" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://point-world.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |

</details>

<details>
<summary><strong>2025</strong> · 7 papers</summary>

| **Method / Paper** | **Venue** | **Focus** | **Datasets** | **Links** |
|---|---|---|---|:---:|
| **mimic-video**<br><sub>mimic-video: Video-Action Models for Generalizable Robot Control Beyond VLAs</sub> | arXiv 2025 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2512.15692" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **Motus**<br><sub>Motus: A Unified Latent Action World Model</sub> | arXiv 2025 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2512.13030" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **Ctrl-World**<br><sub>Ctrl-World: A Controllable Generative World Model for Robot Manipulation</sub> | arXiv 2025 | <sub>World Model · Dynamics</sub> | DROID | <a href="https://arxiv.org/abs/2510.10125" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **LAWM**<br><sub>Latent Action Pretraining Through World Modeling</sub> | arXiv 2025 | <sub>World Model · Dynamics</sub> | LIBERO | <a href="https://arxiv.org/abs/2509.18428" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **Genie Envisioner**<br><sub>Genie Envisioner: A Unified World Foundation Platform for Robotic Manipulation</sub> | arXiv 2025 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2508.05635" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://genie-envisioner.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **Vidar**<br><sub>Vidar: Embodied Video Diffusion Model for Generalist Manipulation</sub> | arXiv 2025 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2507.12898" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **π0.5**<br><sub>π0.5: a Vision-Language-Action Model with Open-World Generalization</sub> | arXiv 2025 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2504.16054" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |

</details>

<details>
<summary><strong>2024 and earlier</strong> · 5 papers</summary>

| **Method / Paper** | **Venue** | **Focus** | **Datasets** | **Links** |
|---|---|---|---|:---:|
| **VPP**<br><sub>Video Prediction Policy: A Generalist Robot Policy with Predictive Visual Representations</sub> | arXiv 2024 | <sub>World Model · Dynamics</sub> | CALVIN | <a href="https://arxiv.org/abs/2412.14803" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://video-prediction-policy.github.io" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **PAD**<br><sub>Prediction with Action: Visual Policy Learning via Joint Denoising Process</sub> | arXiv 2024 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2411.18179" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://sites.google.com/view/pad-paper" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **ORION**<br><sub>Vision-based Manipulation from Single Human Video with Open-World Object Graphs</sub> | arXiv 2024 | <sub>World Model · Dynamics · Human Video</sub> |  | <a href="https://arxiv.org/abs/2405.20321" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://ut-austin-rpl.github.io/ORION-release" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **WorldDreamer**<br><sub>WorldDreamer: Towards General World Models for Video Generation via Predicting Masked Tokens</sub> | arXiv 2024 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2401.09985" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://world-dreamer.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **UniPi**<br><sub>Learning Universal Policies via Text-Guided Video Generation</sub> | arXiv 2023 | <sub>World Model · Dynamics</sub> |  | <a href="https://arxiv.org/abs/2302.00111" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://universal-policy.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |

</details>

### Robot Learning and Self-Improvement

_11 papers; 0 with a verified public code link._

<details open>
<summary><strong>2026</strong> · 9 papers</summary>

| **Method / Paper** | **Venue** | **Focus** | **Datasets** | **Links** |
|---|---|---|---|:---:|
| **Embodied-Harness**<br><sub>Embodied-Harness: Towards Recursive Self-Improvement for Robotic Manipulation</sub> | arXiv 2026 | <sub>Robot Learning · Feedback</sub> | RoboTwin | <a href="https://arxiv.org/abs/2611.27689" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **RAX**<br><sub>Scaling Online Exploration for Robot Agents</sub> | arXiv 2026 | <sub>Robot Learning · Feedback</sub> |  | <a href="https://arxiv.org/abs/2610.22496" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://robot-agent-exploration.com/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **RoboRSI**<br><sub>RoboRSI: Stable, efficient, and reusable robot self-evolution in complex real-world environments</sub> | arXiv 2026 | <sub>Robot Learning · Feedback</sub> | LIBERO, RoboTwin | <a href="https://arxiv.org/abs/2610.12424" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://lab.noematrix.ai/blog/2-roborsi/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **EmbodiRSI**<br><sub>EmbodiRSI: Recursive Self-Improvement for Data-Efficient Robot Adaptation</sub> | arXiv 2026 | <sub>Robot Learning · Feedback</sub> |  | <a href="https://arxiv.org/abs/2609.38905" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **HarnessPAI**<br><sub>HarnessPAI: An Evolving Harness for Physical AI</sub> | arXiv 2026 | <sub>Robot Learning · Feedback</sub> |  | <a href="https://arxiv.org/abs/2609.29166" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://darwin-agent.github.io/HarnessPAI" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **RegenHarness**<br><sub>RegenHarness: A Robot Agent Harness with Evidence-Gated Recursive Self-Improvement</sub> | arXiv 2026 | <sub>Robot Learning · Feedback</sub> |  | <a href="https://arxiv.org/abs/2609.27612" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **RoboTTT**<br><sub>RoboTTT: Context Scaling for Robot Policies</sub> | arXiv 2026 | <sub>Robot Learning · Feedback</sub> |  | <a href="https://arxiv.org/abs/2607.15275" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://research.nvidia.com/labs/gear/robottt/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **Q2RL**<br><sub>When Life Gives You BC, Make Q-functions: Extracting Q-values from Behavior Cloning for On-Robot Reinforcement Learning</sub> | arXiv 2026 | <sub>Robot Learning · Feedback</sub> |  | <a href="https://arxiv.org/abs/2605.05172" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://pages.rai-inst.com/q2rl_website/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **ViVa**<br><sub>ViVa: A Video-Generative Value Model for Robot Reinforcement Learning</sub> | arXiv 2026 | <sub>Robot Learning · Feedback</sub> |  | <a href="https://arxiv.org/abs/2604.08168" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |

</details>

<details>
<summary><strong>2025</strong> · 2 papers</summary>

| **Method / Paper** | **Venue** | **Focus** | **Datasets** | **Links** |
|---|---|---|---|:---:|
| **π*0.6**<br><sub>π*0.6: a VLA That Learns From Experience</sub> | arXiv 2025 | <sub>Robot Learning · Feedback</sub> |  | <a href="https://arxiv.org/abs/2511.14759" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **WMPO**<br><sub>WMPO: World Model-based Policy Optimization for Vision-Language-Action Models</sub> | arXiv 2025 | <sub>Robot Learning · Feedback</sub> |  | <a href="https://arxiv.org/abs/2511.09515" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://wm-po.github.io" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |

</details>

### Data, Perception and Navigation

_12 papers; 2 with a verified public code link._

<details open>
<summary><strong>2026</strong> · 5 papers</summary>

| **Method / Paper** | **Venue** | **Focus** | **Datasets** | **Links** |
|---|---|---|---|:---:|
| **Embodied First Exam** | arXiv 2026 | <sub>Data · Evaluation</sub> |  | <a href="https://arxiv.org/abs/2611.12177" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |
| **GroundingPI**<br><sub>GroundingPI: A Grounding Foundation Model towards Physical Intelligence with Visual Primitives</sub> | arXiv 2026 | <sub>Data · Evaluation</sub> | RoboTwin | <a href="https://arxiv.org/abs/2609.39601" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://github.com/groundingpi/GroundingPI" title="GitHub — project repository; no verified implementation"><img src="assets/icons/github.svg" alt="GitHub — project repository; no verified implementation" width="28" height="24"></a>&nbsp;<a href="https://groundingpi.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **Human Video Learning Survey**<br><sub>Robot Learning from Human Videos: A Survey</sub> | arXiv 2026 | <sub>Data · Evaluation · Human Video</sub> |  | <a href="https://arxiv.org/abs/2604.27621" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://github.com/IRMVLab/awesome-robot-learning-from-human-videos" title="GitHub — project repository; no verified implementation"><img src="assets/icons/github.svg" alt="GitHub — project repository; no verified implementation" width="28" height="24"></a> |
| **GS-Playground**<br><sub>GS-Playground: A High-Throughput Photorealistic Simulator for Vision-Informed Robot Learning</sub> | arXiv 2026 | <sub>Data · Evaluation</sub> |  | <a href="https://arxiv.org/abs/2604.25459" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://gsplayground.github.io" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **RMBench**<br><sub>RMBench: Memory-Dependent Robotic Manipulation Benchmark with Insights into Policy Design</sub> | arXiv 2026 | <sub>Data · Evaluation</sub> |  | <a href="https://arxiv.org/abs/2603.01229" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://rmbench.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |

</details>

<details>
<summary><strong>2025</strong> · 2 papers</summary>

| **Method / Paper** | **Venue** | **Focus** | **Datasets** | **Links** |
|---|---|---|---|:---:|
| **RoboTwin 2.0**<br><sub>RoboTwin 2.0: A Scalable Data Generator and Benchmark with Strong Domain Randomization for Robust Bimanual Robotic Manipulation</sub> | arXiv 2025 | <sub>Data · Evaluation</sub> | RoboTwin | <a href="https://arxiv.org/abs/2506.18088" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://github.com/robotwin-Platform/robotwin" title="GitHub — code released"><img src="assets/icons/github.svg" alt="GitHub — code released" width="28" height="24"></a>&nbsp;<a href="https://robotwin-platform.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **UWM**<br><sub>Unified World Models: Coupling Video and Action Diffusion for Pretraining on Large Robotic Datasets</sub> | arXiv 2025 | <sub>Data · Evaluation</sub> |  | <a href="https://arxiv.org/abs/2504.02792" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://weirdlabuw.github.io/uwm/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |

</details>

<details>
<summary><strong>2024 and earlier</strong> · 5 papers</summary>

| **Method / Paper** | **Venue** | **Focus** | **Datasets** | **Links** |
|---|---|---|---|:---:|
| **DROID**<br><sub>DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset</sub> | arXiv 2024 | <sub>Data · Evaluation</sub> | DROID | <a href="https://arxiv.org/abs/2403.12945" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://droid-dataset.github.io/" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **UMI**<br><sub>Universal Manipulation Interface: In-The-Wild Robot Teaching Without In-The-Wild Robots</sub> | arXiv 2024 | <sub>Data · Evaluation</sub> |  | <a href="https://arxiv.org/abs/2402.10329" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://github.com/real-stanford/universal_manipulation_interface" title="GitHub — code released"><img src="assets/icons/github.svg" alt="GitHub — code released" width="28" height="24"></a>&nbsp;<a href="https://umi-gripper.github.io" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **Open X-Embodiment**<br><sub>Open X-Embodiment: Robotic Learning Datasets and RT-X Models</sub> | arXiv 2023 | <sub>Data · Evaluation</sub> |  | <a href="https://arxiv.org/abs/2310.08864" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://robotics-transformer-x.github.io" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **LIBERO**<br><sub>LIBERO: Benchmarking Knowledge Transfer for Lifelong Robot Learning</sub> | arXiv 2023 | <sub>Data · Evaluation</sub> | LIBERO | <a href="https://arxiv.org/abs/2306.03310" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a>&nbsp;<a href="https://libero-project.github.io" title="Official project page"><img src="assets/icons/project.svg" alt="Official project page" width="28" height="24"></a> |
| **Habitat**<br><sub>Habitat: A Platform for Embodied AI Research</sub> | arXiv 2019 | <sub>Data · Evaluation</sub> |  | <a href="https://arxiv.org/abs/1904.01201" title="Read paper"><img src="assets/icons/paper.svg" alt="Read paper" width="28" height="24"></a> |

</details>

## Public Datasets

Dataset access terms and releases follow the original providers. The source and inspiration repositories are listed in Acknowledgements.

### Robot Demonstrations and Human Video

_3 datasets._

| Dataset / Method and Paper Title | Task | Scale | Access | Resources |
|---|---|---|---|:---:|
| **DROID**<br><sub>DROID: A Large-Scale In-The-Wild Robot Manipulation Dataset</sub> | Real-world manipulation | See versioned source | Provider terms | [🌍](https://droid-dataset.github.io/ "Dataset homepage") [📄](https://arxiv.org/abs/2403.12945 "Paper") |
| **UMI**<br><sub>Universal Manipulation Interface: In-The-Wild Robot Teaching Without In-The-Wild Robots</sub> | In-the-wild demonstrations | See versioned source | Provider terms | [🌍](https://umi-gripper.github.io/ "Dataset homepage") [📄](https://arxiv.org/abs/2402.10329 "Paper") |
| **ALOHA**<br><sub>Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware</sub> | Bimanual manipulation | See versioned source | Provider terms | [🌍](https://tonyzhaozh.github.io/aloha/ "Dataset homepage") [📄](https://arxiv.org/abs/2304.13705 "Paper") |

### Cross-Embodiment Data

_1 datasets._

| Dataset / Method and Paper Title | Task | Scale | Access | Resources |
|---|---|---|---|:---:|
| **Open X-Embodiment**<br><sub>Open X-Embodiment: Robotic Learning Datasets and RT-X Models</sub> | Cross-robot learning | See versioned source | Provider terms | [🌍](https://robotics-transformer-x.github.io/ "Dataset homepage") [📄](https://arxiv.org/abs/2310.08864 "Paper") |

### Simulation and Synthetic Data

_1 datasets._

| Dataset / Method and Paper Title | Task | Scale | Access | Resources |
|---|---|---|---|:---:|
| **RoboTwin 2.0**<br><sub>RoboTwin 2.0: A Scalable Data Generator and Benchmark with Strong Domain Randomization for Robust Bimanual Robotic Manipulation</sub> | Bimanual synthetic demonstrations | See versioned source | Provider terms | [🌍](https://robotwin-platform.github.io/ "Dataset homepage") [📄](https://arxiv.org/abs/2506.18088 "Paper") |

## Public Evaluation Benchmarks

Benchmarks are grouped by evaluation protocol and research task; scores from different protocols remain separate.

### Manipulation and Generalization

_2 benchmarks._

| Benchmark | Track | Evaluation Setting | Primary Metric | Resources |
|---|---|---|---|:---:|
| **LIBERO** | VLA | Simulation; report suite and task split | Task success rate | [🌍](https://libero-project.github.io/ "Benchmark homepage") [📄](https://arxiv.org/abs/2306.03310 "Paper") |
| **RoboTwin 2.0** | VLA | Bimanual simulation; separate clean and randomized conditions | Task success rate | [🌍](https://robotwin-platform.github.io/ "Benchmark homepage") [📄](https://arxiv.org/abs/2506.18088 "Paper") |

### Long-Horizon and Memory

_1 benchmark._

| Benchmark | Track | Evaluation Setting | Primary Metric | Resources |
|---|---|---|---|:---:|
| **RMBench** | Memory | Memory-dependent manipulation; report task and observation protocol | Task success rate | [🌍](https://arxiv.org/abs/2603.01229 "Benchmark homepage") [📄](https://arxiv.org/abs/2603.01229 "Paper") |

### Embodied Navigation

_1 benchmark._

| Benchmark | Track | Evaluation Setting | Primary Metric | Resources |
|---|---|---|---|:---:|
| **Habitat** | Navigation | Specify navigation task, sensor suite, scene split and simulator version | Task-specific success / SPL | [🌍](https://aihabitat.org/ "Benchmark homepage") [📄](https://arxiv.org/abs/1904.01201 "Paper") |


## Leaderboard

Benchmark results are stored in [data/leaderboard.json](data/leaderboard.json). Each entry preserves its evaluation protocol, data split, and reproducibility evidence. Results from incompatible protocols are not ranked together.

## License

The catalog and website use the [Apache License 2.0](LICENSE). Original papers and datasets retain their own licenses.

## Acknowledgements

Layout and frontend adapted from [Awesome Autonomous Driving Research](https://github.com/Rtwotwo/Awesome-Autonomous-Driving-Research). Initial discovery is based on the owner-provided Humaniod Robotics bibliography; records are checked against primary metadata. ADFeed and public media archives supply discovery leads, not verification evidence. See [NOTICE](NOTICE).
