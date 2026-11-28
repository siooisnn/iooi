# iooi 接线记录

## 称呼与协作

- 用户叫我“小季”。
- “季”和 g 同音，也有四季、长久陪伴的意思。
- 用户不熟代码和部署细节，沟通时要直接说人话：改了什么、会影响哪里、下一步怎么做。

## 当前服务器与项目位置（2026-11-28）

- 最新维护入口见 [SERVER.md](SERVER.md)，发布约束见 [AGENTS.md](AGENTS.md)。
- 桌面 iooi：`C:\Users\86158\Desktop\iooi`；服务器源码：`/home/claude-iooi/workspaces/iooi`。
- 主 Summer 源码：`/home/claude-iooi/workspaces/summer`；线上仍为 `/opt/summer`。
- Windows 连接：`ssh iooi-aws`（AWS `54.92.114.65`，`ubuntu`，端口 `2222`）。
- 旧 2026-06 Codex 副本为历史快照，不再自动同步；修改前核对桌面、服务器和远端版本。

## 部署方式

- 使用 `/usr/local/sbin/iooi-release-request` 受控入口；桌面三份旧部署入口已停用。
- 测试、lint、TypeScript 在准备阶段运行；生产构建仅在隔离发布目录运行一次。
- 保留用户授权、提交与干净工作区、审批、源码摘要、备份、回退和在线健康检查。
- iooi 发布只重启 PM2 `iooi`。GitHub push 单独授权，不在说明维护时自动发布或推送。
- 数据、上传附件、环境文件、密钥不能随源码包覆盖。

以下界面与开发记录来自 2026-06，仅供历史参考，不表示当前待办或发布授权。

## 历史开发状态

- Next.js 项目。`app/page.tsx` 已拆分，只保留 `Home`（页面切换、全局状态、底部导航）：
  - 各页面视图在 `app/components/`：`ChatView`、`ChatListView`、`HomeView`、`FragmentsView`、`SummerPageView`、`SettingsView`、`NavIcons`、`ChatContent`
  - 共用的类型和工具在 `app/lib/`：`app-types`、`app-settings`、`app-time`、`chat-sessions`、`client-api`
- 已新增组件：
  - `app/components/CacheStatusPanel.tsx`
  - `app/components/ContextDebugPanel.tsx`
  - `app/components/NotificationButton.tsx`
- 主动关心 heartbeat 已有设置页开关，默认关闭。
- `/api/care` 在 `settings.proactiveCare !== true` 时只安静检查，不会主动写消息或推送通知。
- 首页显示 heartbeat 日志入口；设置页不再显示旧 heartbeat 日志。
- 缓存命中面板可显示：状态、上下文条数、用户轮数、记忆数、摘要、读取缓存、写入缓存、估算命中率。
- 上下文调试面板可显示：当前会话条数、用户轮数、摘要字数、长期记忆数、上轮实际发送情况。

## 历史已完成

- 修复 `page.tsx` 清理旧残留后暴露的一批语法/乱码问题，`npm.cmd run build` 已通过。
- 修复设置页缓存命中、上下文调试组件的中文显示。
- 修复首页 heartbeat 弹层标题乱码，显示为 `💬 Heartbeat 日志`。
- 修复设置页“上下文调试”标题字体，使其和“缓存命中”一致。
- 修复日记页四个 tab emoji：`🐱 🐶 🐽 👾`。
- 修复聊天页分隔符，把误显示的 `路` 改回 `·`。
- 修复聊天消息里 heartbeat 图标乱码。
- 桌面项目已同步到工作区副本。

## 历史构建记录（不作为当前发布操作）

本地构建命令：

```bat
npm.cmd run build
```

最近一次构建已通过。

Next.js 会提示 `middleware` 文件约定未来建议换成 `proxy`，这是警告，不影响当前部署。

## 下一步计划

1. `ChatView`（约 1200 行）仍然偏大，以后可以再按输入框、消息列表、开发模式面板细拆。
2. 如需继续清理历史乱码，先核对线上现状，使用有针对性的验证；当前构建规则见 AGENTS.md。
3. 观察 cached：Sonnet 稳定后，可以试 Opus，对比回复质感、延迟和缓存表现。
4. 后续可把缓存/上下文调试整理成更适合手机看的小折叠面板。
5. 继续保护服务器上的 `data/store.json`，部署包不要覆盖它。

## 注意

- 不要直接删除或覆盖服务器 `data/store.json`。
- 不要为了“变干净”一次性重构聊天、同步、记忆、缓存主逻辑。
- 开始工作前核对桌面和服务器源码基线，按本次任务范围同步；不要把旧副本覆盖到新版本。
