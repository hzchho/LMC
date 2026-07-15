# LMC：LMCache 代码仓库与生产实践导览

这是一个纯静态的中文技术导览站点，用于系统介绍 [LMCache](https://github.com/LMCache/LMCache) 的代码仓库、关键运行路径，以及面向 vLLM、SGLang 和 PD 分离场景的生产部署思路。它不是 LMCache 的运行时实现或部署包；站点的目标是帮助读者建立从“代码结构”到“请求处理”和“生产落地”的整体认识。

## 在线访问

- GitHub 仓库：[hzchho/LMC](https://github.com/hzchho/LMC)
- GitHub Pages：[https://hzchho.github.io/LMC/index.html](https://hzchho.github.io/LMC/index.html)

## 项目内容

站点由以下几个相互链接的页面组成：

| 页面 | 内容 |
| --- | --- |
| [首页](index.html) | 项目定位、阅读入口和整体导览。 |
| [代码仓库](repository.html) | LMCache 仓库的分层结构、核心模块职责、与推理引擎的集成边界。 |
| [数据流](flow.html) | 从请求进入引擎、查询与命中 KV 缓存、加载、补充 Prefill，到存储与复用的完整路径；结合结构图解释各组件关系。 |
| [生产部署](deployment.html) | vLLM / SGLang 集成、CPU / 磁盘 / 远端存储分层、PD 分离、观测指标和上线建议。 |

## 适合的读者与使用方式

适合已经了解 Transformer KV Cache、并希望进一步理解 LMCache 工程实现和部署权衡的读者。建议先从首页进入，再按“代码仓库 → 数据流 → 生产部署”的顺序阅读；也可以直接从页面导航跳转到感兴趣的主题。

## 本地预览

本项目不需要安装 Node.js、Python 或其他依赖。直接用浏览器打开 `index.html` 即可；如需以本地 HTTP 服务访问，可在本目录运行：

```powershell
python -m http.server 8000
```

随后访问 `http://localhost:8000/`。

## 部署说明

仓库使用相对路径引用页面、样式和脚本，因此可直接作为 GitHub Pages 的项目站点部署。当前公开站点对应 `main` 分支根目录，入口为 `index.html`。新增页面时，只需将 HTML 文件提交到仓库根目录，并在各页面导航中添加相对链接即可。

## 资料依据

内容以 LMCache 论文、[LMCache 官方文档](https://lmcache.ai/en/)、[LMCache 官方仓库](https://github.com/LMCache/LMCache) 以及 vLLM、SGLang 的公开集成资料为基础整理。具体版本行为请以各上游项目的最新文档和发布说明为准。