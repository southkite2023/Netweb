# 游戏日程来源维护

来源注册在 `public/assets/calendar/data/wiki-sources.json`。已接入的15款国服优先采用 GameG 社区时间表，通过该站链接的公开仓库 `Oven2002/game-event-gantt` 读取；每轮查询提交号，仅有新提交时下载数据并原子更新缓存。其他游戏保留各自 Wiki 来源。国服、国际服和日服独立，不能跨服套用日期。

GameG 的全部来源记录均可展示，已确认、推算、预计和未标确认分别说明；只有明确标为 `confirmed` 的时间点导出提醒。版本结束不推算成下一版本开始，维护开始不冒充开服。没有记录只能说明来源未收录，不能断言官方未公布；成功抓取也不代表来源中的日期已更新。经核实的独立补充日期保留其证据与确认程度，不使用猜测回填。

现有五个 Wiki 卡池适配器：原神、星穹铁道、绝区零、Mooncell FGO（只选国服表）、无期迷途。已由 GameG 覆盖的类型不会再由旧 Wiki 适配器覆盖。更新后才开启但没有具体钟点时，不猜开服时间，只输出结束提醒；已知开启日期则输出全天开启加精确结束提醒。未适配的 Wiki 仅监测页面变化，日程仍需人工核验，不能把页面任意日期直接写进日历。

运行 `python3 scripts/calendar/wiki_sync.py --data-dir dist/assets/calendar/data --state-dir calendar-state`。原子写入 `calendar-state/wiki-state.json`；API 每次读取，链接不变。固定源白名单、12秒超时、4MB上限、成功请求间隔2秒。抓取/解析失败保留历史有效条目；失踪行也保留，需人工核对真实取消，不能把临时空表当成全部取消。重试成功会清除错误。自动发现以所配置Wiki页面为界，新版本跨页面须更新注册表。

服务 `deploy/calendar/yuashie-calendar-wiki.service` 与 timer 以 www-data 运行，每5分钟检查；状态目录和前端 dist 分离。状态接口按全局任务更新时间与每个游戏的 `last_success_at` 判断延迟：任一时间缺失、无效或超过20分钟即为陈旧。短暂失败仍保留错误说明和上次有效排期，不让其他来源的成功掩盖单个来源的长期失败。监测变化不等于自动解析；来源本身更新延迟与日历客户端刷新周期无法由本站保证。

测试：`python3 -m unittest discover -s scripts/calendar -p 'test_*.py'`；后端 `node --test server/tests/selection-feed.test.mjs server/tests/wiki-data.test.mjs`。
