# 当前服务器与维护说明

核对日期：2026-11-28（北京时间）。适用于 iooi 和独立主 Summer。

## 主机与连接

- AWS Lightsail，东京 Zone A（ap-northeast-1a），实例 `iooi`。
- 静态公网 IPv4：`54.92.114.65`；静态 IP 资源名 `iooi-ip`。
- Ubuntu 24.04 LTS，2 vCPU / 2GB RAM / 60GB SSD，4GB swap；实例套餐 12 美元/月。
- Windows 已配置 SSH 别名：`ssh iooi-aws`，用户 `ubuntu`，端口 `2222`，使用本机私钥；不要把私钥、口令或令牌写入 Git。
- 需要维护源码时，先登录，再用 `sudo -iu claude-iooi` 切到源码用户。线上 PM2 由 root 管理；查看状态使用 `sudo pm2 status`。
- 本机 SSH 配置在 `C:\Users\86158\.ssh\config`。不再使用旧 root 密码登录或旧 IP。

## 位置与入口

| 内容 | 当前位置 |
| --- | --- |
| iooi 桌面副本 | `C:\Users\86158\Desktop\iooi` |
| Summer 桌面副本 | `C:\Users\86158\Desktop\summer`，可能落后于服务器，修改前核对版本 |
| iooi 源码工作区 | `/home/claude-iooi/workspaces/iooi` |
| Summer 源码工作区 | `/home/claude-iooi/workspaces/summer` |
| iooi 线上程序 | `/var/www/iooi` |
| 主 Summer 线上程序与数据 | `/opt/summer`、`/opt/summer/data` |
| iooi 数据与上传附件 | `/var/www/iooi/data`、`/var/www/iooi/uploads` |
| 写写资料工作区 | `/home/claude-iooi/workspaces/写写` |

网站：`https://sioois.cc/`、`https://www.sioois.cc/`。
主 Summer：`https://summer.sioois.cc/`，MCP 路径 `/mcp`，健康检查 `/health`。
iooi 在服务器内部连接主 Summer 的 `127.0.0.1:8765`；令牌只保存在私密配置中。
普通 `summer` 指独立主 Summer，不能把 SummerGPT 的旧数据合并进来。

源码工作区的修改不会自动上线。桌面、服务器和 GitHub 不保证实时同步，开始修改前核对各自 HEAD 与未提交改动。
迁移说明应随源码提交并同步；后续发布前核对这些维护记录，不能为清理工作区而丢弃。
旧 `Documents/Codex/2026-06-18/new-chat/iooi` 是历史副本，不能作为当前版本依据。

## 发布

- 以 `AGENTS.md` 为准，继续使用 `/usr/local/sbin/iooi-release-request` 受控发布入口。
- 先核对当前线上基线、保留无关改动、完成有意提交与干净工作区检查，再按用户明确授权发布。
- 准备阶段跑测试、lint 和 TypeScript；普通发布不要在本地或源码工作区先做生产构建。
- 隔离发布目录按批准的 lockfile 安装依赖，并进行唯一一次生产构建；不要紧挨 deploy 再跑 `claude-release check`。
- 保留审批、源码哈希、备份、回退和线上健康检查。iooi 发布只重启 PM2 `iooi`，不重启主 Summer。
- GitHub push 单独授权，使用受控 push worker 并核对远端 SHA。
- 桌面旧 `deploy-iooi.cmd`、`start-deploy-iooi.cmd`、`部署iooi.bat` 已停用；不要恢复直接上传解压、线上原地构建的旧流程。
- `PROGRESS.md`、旧 DEVLOG 中的历史待办或“直接部署”文字，不构成本次部署或推送授权。

## 备份与恢复

- 主 Summer 本地备份：`/opt/summer-backups/`，保留最近 30 个归档。
- 当前主机时区 UTC；本地备份每日 03:20、19:20 UTC（北京时间 11:20、次日 03:20）。
- 加密异地备份任务每日 03:40 UTC（北京时间 11:40），脚本 `/opt/summer/scripts/backup_summer_offsite.sh`；任务结果以日志和备份仓库为准。
- Windows 迁移备份：`C:\Users\86158\Desktop\iooi迁移备份-20261128`，包含最终数据、上传附件、源码与配置以及 SHA-256 清单；配置归档含私钥和凭据，私密保存。
- 便于单独查看的主 Summer / SummerGPT ZIP 在桌面 `Summer迁移备份-20261128-000427`，两套数据分开保存。
- 恢复前先保全当前 AWS 数据并暂停写入，按对应清单核对归档；历史快照不能直接覆盖新数据。

## 迁移范围与历史

- 原 Vultr `167.179.86.227`（`ai-chat-jpjp`）已由用户于 2026-11-28 销毁，不再连接该地址；旧机代理与原地回退已失效。
- `@`、`www`、`summer` 已切到当前静态 IP；上述网站已通过迁移后的 HTTPS 与鉴权检查。
- 小红书、Telegram、SummerGPT 服务及 iooiblog 仓库未迁入；SummerGPT 现有数据已独立备份。
- `blog.sioois.cc` 在另一台独立服务器，用户计划 2026-12-01 自行闭站；本次没有操作它，不对它执行 iooi 或 Summer 发布。
- 迁移沿用已上线源码与构建，未改变应用功能。迁移时 iooi 基线 `abd42c95c6b8bbf57143e4c1adef236a7a8f9f9e`，Summer 基线 `4aa8446b809f4a489b1448867bfa8619ddb79c20`；后续版本以现场核对为准。
- 迁移健康检查不等于模型账号验证；Claude 账号当时不可用，未进行收费真实模型调用。
