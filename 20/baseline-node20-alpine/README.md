# chiskat/baseline-node20-alpine

![](https://img.shields.io/docker/v/chiskat/baseline-node20-alpine?sort=semver) ![](https://img.shields.io/docker/image-size/chiskat/baseline-node20-alpine)

为前端和 Node.js 开发者提供开箱即用的 Docker 镜像。[GitHub](https://github.com/chiskat/baseline-node)，[源码镜像](https://git.paperplane.cc/chiskat/baseline-node)。

- 基于 `node:20-apline`，并通过 `corepack` 开启 `pnpm` 支持；
- pnpm 从 v11 开始不支持 Node 20，此镜像中的 pnpm 最高为 v10；
- 预装 `gcompat` 相关系统组件，提高对 Next.js 等工具的兼容性；
- CI/CD 定时任务会每周检查一次 Node.js 和 `pnpm` 是否有新版本，并自动发布，使用 UTC+8 日期形如 `2025.09.01` 作为版本标签。

# 使用需知

- 注意 `-apline` 的镜像非常精简，且系统底层依赖和常见 Linux 系统不同，如果遇到问题，建议使用 `chiskat/baseline-node20` 镜像。
