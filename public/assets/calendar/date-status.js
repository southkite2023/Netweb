// Per-type review results. A failed search is never an official non-announcement.
import { supplementalRecords } from './presentation.js';
export const dateReviews = {
  "genshin": {
    "livestream": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 6 条来源记录，已导入 1 个明确确认的时间点。另有 5 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：7.1「往冥府的安魂歌」前瞻特别节目；起点状态：来源未标确认；站内记录起点：2026-09-12T20:00:00+08:00（未作为确认日期导出）。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://ys.mihoyo.com/main/news/detail/166006",
        "https://ys.mihoyo.com/main/news/detail/166992",
        "https://ys.mihoyo.com/main/news/detail/167026"
      ],
      "checked_on": "2026-11-03"
    },
    "version_update": {
      "status": "source_uncertain",
      "label": "来源有记录，时间未明确确认",
      "reason": "优先采用 GameG 国服时间表。本类共 5 条来源记录，已导入 0 个明确确认的时间点。另有 5 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：7.1 往冥府的安魂歌；起点状态：来源未标确认；站内记录起点：2026-09-23T06:00:00+08:00（未作为确认日期导出）。维护窗口 09-23 06:00 起预计 5 小时（官方维护预告确认）；end 官方未公布，按 42 天版本周期推算 11-04 06:00 维护，待官方公告。维护条目只提醒明确的维护开始，不把预计维护结束当成开服时刻。这是来源确认程度不足，不代表官方没有公布；仍需核对其引用公告。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://ys.mihoyo.com/main/news/detail/165618",
        "https://ys.mihoyo.com/main/news/detail/165682",
        "https://ys.mihoyo.com/main/news/detail/165475",
        "https://ys.mihoyo.com/main/news/detail/166385",
        "https://ys.mihoyo.com/main/news/detail/166259"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 9 条来源记录，已导入 3 个明确确认的时间点。另有 8 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：7.1 第一期活动祈愿（煦风欢舞时/涌浪叙歌/神铸赋形）；起点状态：推算；站内记录起点：2026-09-23T06:00:00+08:00（未作为确认日期导出）。官方预告原文为「2026/09/23 7.1版本更新后 ~ 2026/10/13 17:59」；start 取 7.1 维护开始时刻作锚点（维护预告 9/23 06:00 起、预计 5 小时），实际开放以维护完成为准。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://ys.mihoyo.com/main/news/detail/166385",
        "https://ys.mihoyo.com/main/news/detail/166246",
        "https://ys.mihoyo.com/main/news/detail/166249",
        "https://ys.mihoyo.com/main/news/detail/166251",
        "https://ys.mihoyo.com/main/news/detail/166763"
      ],
      "checked_on": "2026-11-03"
    }
  },
  "starrail": {
    "livestream": {
      "status": "source_uncertain",
      "label": "来源有记录，时间未明确确认",
      "reason": "优先采用 GameG 国服时间表。本类共 2 条来源记录，已导入 0 个明确确认的时间点。另有 2 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：4.5「挥掷千星的筹码」前瞻特别节目；起点状态：来源未标确认；站内记录起点：2026-08-14T19:30:00+08:00（未作为确认日期导出）。这是来源确认程度不足，不代表官方没有公布；仍需核对其引用公告。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://www.miyoushe.com/sr/article/76412990",
        "https://www.bilibili.com/video/BV1TkTs6TEN2/",
        "https://www.miyoushe.com/sr/article/77328417"
      ],
      "checked_on": "2026-11-03"
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 3 条来源记录，已导入 1 个明确确认的时间点。另有 2 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：4.5 挥掷千星的筹码；起点状态：来源未标确认；站内记录起点：2026-08-26T06:00:00+08:00（未作为确认日期导出）。官方 4.5 更新说明明确版本持续至 2026/09/28 06:00；start 为官方维护开始时刻，替换此前按周期推算的 10/07 结束时间。维护条目只提醒明确的维护开始，不把预计维护结束当成开服时刻。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://sr.mihoyo.com/news/165896",
        "https://sr.mihoyo.com/news/165210",
        "https://sr.mihoyo.com/news/166487",
        "https://sr.mihoyo.com/news/166489",
        "https://sr.mihoyo.com/news/167108"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 14 条来源记录，已导入 8 个明确确认的时间点。另有 13 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：「沧海萃珠」真珠 + 「流光定影·献给明日的色彩」光锥跃迁；起点状态：推算；站内记录起点：2026-09-28T06:00:00+08:00（未作为确认日期导出）。官方原文「2026/09/28 4.6版本更新后 - 2026/11/10 15:00」；start 取 4.6 维护开始时刻作锚点（维护预告 9/28 06:00 起、预计 5 小时）。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://sr.mihoyo.com/news/166487",
        "https://sr.mihoyo.com/news/166950"
      ],
      "checked_on": "2026-11-03"
    }
  },
  "zzz": {
    "livestream": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 3 条来源记录，已导入 2 个明确确认的时间点。另有 1 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：3.1 前瞻特别节目；起点状态：来源未标确认；站内记录起点：2026-07-17T19:30:00+08:00（未作为确认日期导出）。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://zzz.mihoyo.com/news/165853",
        "https://zzz.mihoyo.com/news/166583"
      ],
      "checked_on": "2026-11-03"
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 3 条来源记录，已导入 1 个明确确认的时间点。另有 2 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：3.3 重返天空的旅程（版本）；起点状态：预计；站内记录起点：2026-10-21T11:00:00+08:00（未作为确认日期导出）。start=10月21日11:00按官方06:00起维护、预计5小时推算；公告只写版本更新后，实际开服分钟待确认。维护条目只提醒明确的维护开始，不把预计维护结束当成开服时刻。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://zzz.mihoyo.com/news/166989"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 7 条来源记录，已导入 1 个明确确认的时间点。另有 7 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：3.3上期限时频段（代理人／音擎）；起点状态：预计；站内记录起点：2026-10-21T11:00:00+08:00（未作为确认日期导出）。start=10月21日11:00按官方06:00起维护、预计5小时推算；公告只写版本更新后，实际开服分钟待确认。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://zzz.mihoyo.com/news/165758",
        "https://zzz.mihoyo.com/news/166922",
        "https://zzz.mihoyo.com/news/166990"
      ],
      "checked_on": "2026-11-03"
    }
  },
  "arknights": {
    "livestream": {
      "status": "source_uncertain",
      "label": "来源有记录，时间未明确确认",
      "reason": "优先采用 GameG 国服时间表。本类共 1 条来源记录，已导入 0 个明确确认的时间点。另有 1 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：2026夏日嘉年华特别通讯（前瞻直播）；起点状态：来源未标确认；站内记录起点：2026-07-25T19:30:00+08:00（未作为确认日期导出）。这是来源确认程度不足，不代表官方没有公布；仍需核对其引用公告。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://ak.hypergryph.com/news/9684"
      ],
      "checked_on": "2026-11-03"
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 9 条来源记录，已导入 8 个明确确认的时间点。另有 1 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：08月18日闪断更新维护；起点状态：来源未标确认；站内记录起点：2026-08-18T16:00:00+08:00（未作为确认日期导出）。官方公告确认的闪断维护窗口。维护条目只提醒明确的维护开始，不把预计维护结束当成开服时刻。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://ak.hypergryph.com/news/1440",
        "https://ak.hypergryph.com/news/0787"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 12 条来源记录，已导入 14 个明确确认的时间点。另有 5 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：中坚甄选；起点状态：来源未标确认；站内记录起点：2026-08-20T04:00:00+08:00（未作为确认日期导出）。自选2位六星+3位五星（6★范围：号角/黑键/卡涅利安/帕拉斯/嵯峨/棘刺/瑕光/异客/刻俄柏/闪灵/赫拉格/阿）",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://ak.hypergryph.com/news/0787"
      ],
      "checked_on": "2026-11-03"
    }
  },
  "wuwa": {
    "livestream": {
      "status": "source_uncertain",
      "label": "来源有记录，时间未明确确认",
      "reason": "优先采用 GameG 国服时间表。本类共 2 条来源记录，已导入 0 个明确确认的时间点。另有 2 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：3.6 前瞻通讯（蜃云灯影，凡尘剑心）；起点状态：来源未标确认；站内记录起点：2026-08-07T19:00:00+08:00（未作为确认日期导出）。这是来源确认程度不足，不代表官方没有公布；仍需核对其引用公告。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://www.taptap.cn/moment/816773606133467269",
        "https://www.taptap.cn/moment/832320560661794450",
        "https://www.taptap.cn/moment/834834170424331519"
      ],
      "checked_on": "2026-11-03"
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 6 条来源记录，已导入 1 个明确确认的时间点。另有 5 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：3.7 镜锁妄世，心照红尘；起点状态：来源未标确认；站内记录起点：2026-09-30T11:00:00+08:00（未作为确认日期导出）。start 取 3.7 维护结束时刻（官方确认维护 09-30 04:00~11:00，开服即版本开始）；end 官方未公布，按约 41 天版本周期推算 11-10 04:00 维护，待官方公告。维护条目只提醒明确的维护开始，不把预计维护结束当成开服时刻。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://www.taptap.cn/moment/836917677271287865",
        "https://mc.kurogames.com/main/news/detail/5569"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "source_uncertain",
      "label": "来源有记录，时间未明确确认",
      "reason": "优先采用 GameG 国服时间表。本类共 4 条来源记录，已导入 0 个明确确认的时间点。另有 4 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：3.6 第二期卡池「身赴三途」（景燃 + 绯雪、莫宁复刻）；起点状态：来源未标确认；站内记录起点：2026-09-09T10:00:00+08:00（未作为确认日期导出）。阵容与唤取名已官宣（维护预告+前瞻：景燃为 3.6 新五星）；起止分钟按 3.5 惯例预估，待官方唤取说明这是来源确认程度不足，不代表官方没有公布；仍需核对其引用公告。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://www.taptap.cn/moment/836917677271287865",
        "https://www.taptap.cn/moment/834851999445944775"
      ],
      "checked_on": "2026-11-03"
    }
  },
  "honkai3": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到BWIKI首页，但没有读到国服9.1相关日期。此前10月22日的记录来自国际服，不能用作国服日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/bh3/首页"
      ]
    },
    "version_update": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到BWIKI首页，但没有读到国服9.1相关日期。此前10月22日的记录来自国际服，不能用作国服日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/bh3/首页"
      ]
    },
    "banner": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到BWIKI首页，但没有读到国服9.1相关日期。此前10月22日的记录来自国际服，不能用作国服日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/bh3/首页"
      ]
    }
  },
  "endfield": {
    "livestream": {
      "status": "source_uncertain",
      "label": "来源有记录，时间未明确确认",
      "reason": "优先采用 GameG 国服时间表。本类共 2 条来源记录，已导入 0 个明确确认的时间点。另有 2 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：「雪凇幽梦」版本前瞻特别节目；起点状态：来源未标确认；站内记录起点：2026-08-21T19:30:00+08:00（未作为确认日期导出）。官方B站账号发布的前瞻预告；未将其错误关联到尚未入库的 1.5 版本。这是来源确认程度不足，不代表官方没有公布；仍需核对其引用公告。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://live.bilibili.com/1921300321",
        "https://www.bilibili.com/video/BV1VQ8i6uEr4/"
      ],
      "checked_on": "2026-11-03"
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 2 条来源记录，已导入 1 个明确确认的时间点。另有 1 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：1.4 武陵决战篇·向渊行；起点状态：来源未标确认；站内记录起点：2026-07-16T12:00:00+08:00（未作为确认日期导出）。1.5 版本维护公告明确 09/02 06:00-12:00；版本切换边界取维护完成时刻，替换此前按周期推算的 09/03 12:00。维护条目只提醒明确的维护开始，不把预计维护结束当成开服时刻。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://endfield.hypergryph.com/news/9335",
        "https://endfield.hypergryph.com/news/2653",
        "https://endfield.hypergryph.com/news/1164"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 9 条来源记录，已导入 7 个明确确认的时间点。另有 7 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：「点绘申领」重构申领#1（艺术暴君·手铳）；起点状态：已确认；站内记录起点：2026-09-24T12:00:00+08:00（未作为确认日期导出）。官方公告开放时间「2026/09/24 12:00（服务器时间） - 版本更新维护前」；结束无确切时刻，不推算。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://endfield.hypergryph.com/news/3893"
      ],
      "checked_on": "2026-11-03"
    }
  },
  "pgr": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到《远信回响》版本公告和研发记录；其中核实了维护、卡池日期，没有取得前瞻直播日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/zspms/《远信回响》版本更新公告",
        "https://wiki.biligame.com/zspms/公告",
        "https://wiki.biligame.com/zspms/研发记录"
      ]
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "远信回响维护：2026-09-24 05:00—11:00，已发生。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/zspms/《远信回响》版本更新公告",
        "https://wiki.biligame.com/zspms/公告",
        "https://wiki.biligame.com/zspms/研发记录"
      ]
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "阿德莱德·破渊：2026-09-24更新后—11-05 05:00；时崎狂三：09-29 10:00—11-03 23:59。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/zspms/《远信回响》版本更新公告",
        "https://wiki.biligame.com/zspms/公告",
        "https://wiki.biligame.com/zspms/研发记录"
      ]
    }
  },
  "reverse1999": {
    "livestream": {
      "status": "source_uncertain",
      "label": "来源有记录，时间未明确确认",
      "reason": "优先采用 GameG 国服时间表。本类共 2 条来源记录，已导入 0 个明确确认的时间点。另有 2 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：原子之心联动特别发布会；起点状态：来源未标确认；站内记录起点：2026-07-10T20:00:00+08:00（未作为确认日期导出）。这是来源确认程度不足，不代表官方没有公布；仍需核对其引用公告。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://www.bilibili.com/opus/1191368986720206921",
        "https://re.bluepoch.com/home/detail.html#newsId?91",
        "https://re.bluepoch.com/home/detail.html#newsId?97"
      ],
      "checked_on": "2026-11-03"
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 11 条来源记录，已导入 1 个明确确认的时间点。另有 10 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：3.9「重燃！流金之海」；起点状态：来源未标确认；站内记录起点：2026-08-13T10:00:00+08:00（未作为确认日期导出）。当前版本；结束时间由官方活动/征集公告锚定（湖的涟漪/箱中数鸭节等均 9/24 04:59 截止）维护条目只提醒明确的维护开始，不把预计维护结束当成开服时刻。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://re.bluepoch.com/home/detail.html#newsId?98",
        "https://www.taptap.cn/moment/836567802100842914",
        "https://re.bluepoch.com/home/detail.html#newsId?102"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "source_uncertain",
      "label": "来源有记录，时间未明确确认",
      "reason": "优先采用 GameG 国服时间表。本类共 3 条来源记录，已导入 0 个明确确认的时间点。另有 3 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：轮换征集【现实破译法】哑谜UP；起点状态：来源未标确认；站内记录起点：2026-08-18T05:00:00+08:00（未作为确认日期导出）。这是来源确认程度不足，不代表官方没有公布；仍需核对其引用公告。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://www.taptap.cn/moment/836688189249817034",
        "https://www.taptap.cn/moment/837399955491520927"
      ],
      "checked_on": "2026-11-03"
    }
  },
  "azurlane": {
    "livestream": {
      "status": "source_not_listed",
      "label": "GameG未收录此类日期",
      "reason": "已检查GameG国服时间表，该游戏没有前瞻记录。不是读取失败，也不能据此认定官方没有公布。",
      "official_status": "GameG未收录；官方是否公布尚未核实",
      "sources": [
        "https://www.gameg.site/"
      ],
      "checked_on": "2026-11-03"
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 4 条来源记录，已导入 3 个明确确认的时间点。另有 1 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：2026年8月13日港区改建；起点状态：来源未标确认；站内记录起点：2026-08-13T10:00:00+08:00（未作为确认日期导出）。官方维护窗口 10:00~16:00；维护后开启大型活动「沉溺于星光之城」维护条目只提醒明确的维护开始，不把预计维护结束当成开服时刻。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://wiki.biligame.com/blhx/2026年9月24日10:00港区改建",
        "https://www.weibo.com/5770760941/RnyR8ot7C"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "source_uncertain",
      "label": "来源有记录，时间未明确确认",
      "reason": "优先采用 GameG 国服时间表。本类共 2 条来源记录，已导入 0 个明确确认的时间点。另有 2 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：沉溺于星光之城限时建造；起点状态：来源未标确认；站内记录起点：2026-08-13T16:00:00+08:00（未作为确认日期导出）。约：end 为 8/27 维护开始；本宁顿（超稀有2.0%）、维克斯堡（超稀有2.0%）、柯莱特（超稀有0.5%）、哈里森（精锐2.5%）这是来源确认程度不足，不代表官方没有公布；仍需核对其引用公告。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://wiki.biligame.com/blhx/2026年7月23日10:00港区改建",
        "https://wiki.biligame.com/blhx/2026年8月13日10:00港区改建",
        "https://www.biligame.com/detail/?id=97&sourceFrom=2000310011#!news/18247"
      ],
      "checked_on": "2026-11-03"
    }
  },
  "bluearchive": {
    "livestream": {
      "status": "read_failed",
      "label": "来源正文未读全",
      "reason": "已找到Kivo国服史书及BWIKI入口；Kivo条目正文动态加载，这轮未读完整，搜索摘要不足以确认日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://kivo.wiki/timeline",
        "https://wiki.biligame.com/ba/首页"
      ]
    },
    "version_update": {
      "status": "read_failed",
      "label": "来源正文未读全",
      "reason": "已找到Kivo国服史书及BWIKI入口；Kivo条目正文动态加载，这轮未读完整，搜索摘要不足以确认日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://kivo.wiki/timeline",
        "https://wiki.biligame.com/ba/首页"
      ]
    },
    "banner": {
      "status": "conflict",
      "label": "来源日期冲突",
      "reason": "Kivo国服条目摘要写10月29日维护后，列表区间却从2026-10-28开始、至11-12结束；正文尚未读全，起点和截止时刻没有核对清楚。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://kivo.wiki/timeline",
        "https://wiki.biligame.com/ba/首页"
      ]
    }
  },
  "girlsfrontline2": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到BWIKI首页和IOP更新记录入口；BWIKI首页以角色图鉴为主，这轮没有找到国服该类公告日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://iopwiki.com/wiki/GFL2_Changelogs",
        "https://wiki.biligame.com/gf2/首页"
      ]
    },
    "version_update": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到BWIKI首页和IOP更新记录入口；BWIKI首页以角色图鉴为主，这轮没有找到国服该类公告日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://iopwiki.com/wiki/GFL2_Changelogs",
        "https://wiki.biligame.com/gf2/首页"
      ]
    },
    "banner": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到BWIKI首页和IOP更新记录入口；BWIKI首页以角色图鉴为主，这轮没有找到国服该类公告日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://iopwiki.com/wiki/GFL2_Changelogs",
        "https://wiki.biligame.com/gf2/首页"
      ]
    }
  },
  "pathtonowhere": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到BWIKI追踪一览、预约活动页；已收录卡池及主线更新时间，但没有找到前瞻直播日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/wqmt/追踪一览",
        "https://wiki.biligame.com/wqmt/预约活动"
      ]
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "主线双影篇：2026-11-04更新后（未取得固定维护时刻）。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/wqmt/追踪一览",
        "https://wiki.biligame.com/wqmt/预约活动"
      ]
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "追踪一览：2026-10-27更新后—11-11 09:59:59。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/wqmt/追踪一览",
        "https://wiki.biligame.com/wqmt/预约活动"
      ]
    }
  },
  "snowbreak": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已保存Gamekee公告目录和BWIKI角色页；这轮没有找到可核实的国际服当前公告日期，不能拿国服资料代替。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/sonw/角色筛选",
        "https://www.gamekee.com/snow/notice"
      ]
    },
    "version_update": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已保存Gamekee公告目录和BWIKI角色页；这轮没有找到可核实的国际服当前公告日期，不能拿国服资料代替。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/sonw/角色筛选",
        "https://www.gamekee.com/snow/notice"
      ]
    },
    "banner": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已保存Gamekee公告目录和BWIKI角色页；这轮没有找到可核实的国际服当前公告日期，不能拿国服资料代替。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/sonw/角色筛选",
        "https://www.gamekee.com/snow/notice"
      ]
    }
  },
  "nte": {
    "livestream": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 2 条来源记录，已导入 1 个明确确认的时间点。另有 1 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：1.3 雾中朔望星回 前瞻特别节目；起点状态：来源未标确认；站内记录起点：2026-08-08T19:30:00+08:00（未作为确认日期导出）。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://yh.wanmei.com/news/gamenews/20260808/263494.html",
        "https://www.bilibili.com/opus/1231894558697062425",
        "https://www.bilibili.com/opus/1261954317481410582",
        "https://yh.wanmei.com/news/gamebroad/20261028/264788.html"
      ],
      "checked_on": "2026-11-03"
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 10 条来源记录，已导入 4 个明确确认的时间点。另有 6 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：1.4 祷歌为谁而诵；起点状态：来源未标确认；站内记录起点：2026-09-30T11:00:00+08:00（未作为确认日期导出）。start 取 1.4 维护结束时刻（官方公告维护 9/30 06:00-11:00，维护完成后开启）；end 官方未直接宣布，按官方活动时间表（黑羽的邀请函/全站深境/骏影疾驰统一 11/11 05:59 截止）预估。维护条目只提醒明确的维护开始，不把预计维护结束当成开服时刻。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://yh.wanmei.com/news/gamebroad/20261015/264630.html",
        "https://yh.wanmei.com/news/gamebroad/20261016/264655.html"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 14 条来源记录，已导入 4 个明确确认的时间点。另有 14 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：「久梦初醒时」限定棋盘·安魂曲返场（1.4 上半）；起点状态：推算；站内记录起点：2026-09-30T11:00:00+08:00（未作为确认日期导出）。官方原文「9月30日版本更新后-10月21日05:59(UTC+8)」；start 按维护结束时刻推算。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://nte.perfectworld.com/cn/article/news/gamenews/20260929/264407.html"
      ],
      "checked_on": "2026-11-03"
    }
  },
  "deepspace": {
    "livestream": {
      "status": "source_not_listed",
      "label": "GameG未收录此类日期",
      "reason": "已检查GameG国服时间表，该游戏没有前瞻记录。不是读取失败，也不能据此认定官方没有公布。",
      "official_status": "GameG未收录；官方是否公布尚未核实",
      "sources": [
        "https://www.gameg.site/"
      ],
      "checked_on": "2026-11-03"
    },
    "version_update": {
      "status": "source_not_listed",
      "label": "GameG未收录此类日期",
      "reason": "已检查GameG国服时间表，该游戏没有版本或维护记录。不是读取失败，也不能据此认定官方没有公布。",
      "official_status": "GameG未收录；官方是否公布尚未核实",
      "sources": [
        "https://www.gameg.site/"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 6 条来源记录，已导入 4 个明确确认的时间点。另有 4 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：「如若午夜无眠」五星限时UP许愿（NO.01）；起点状态：来源未标确认；站内记录起点：2026-09-22T10:00:00+08:00（未作为确认日期导出）。官方活动一览：09/22 更新后 ▶ 10/10 04:59AM；五选三限定五星（沈星回·如栖璨空/黎深·繁夜让渡/祁煜·赴予醺色/秦彻·华筵和奏/夏以昼·盛宵尽夺），占五星概率75%；起始按官方维护预计结束时间10:00记录。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://deepspace.papegames.com/news/85",
        "https://deepspace.papegames.com/news/87"
      ],
      "checked_on": "2026-11-03"
    }
  },
  "infinitynikki": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到版本维护公告；这轮没有找到前瞻直播日期，不能从维护时间倒推直播。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/wxnn/公告-1793182500000"
      ]
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "2.11维护2026-10-30 03:50—11:00；3.0维护已预告2026-11-27 01:30—11:00，UTC+8。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/wxnn/公告-1793182500000"
      ]
    },
    "banner": {
      "status": "unread_image",
      "label": "图片日期未读全",
      "reason": "公告提及「雪落颂愿时」，完整卡池起止在图片里；这轮没有完成图片转录核对，不能用版本维护日期替代。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/wxnn/公告-1793182500000"
      ]
    }
  },
  "shiningnikki": {
    "livestream": {
      "status": "stale",
      "label": "只找到旧资料",
      "reason": "已找到BWIKI入口；这轮读到的页面和检索日期偏旧，没有找到当前国服公告日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/synn/首页"
      ]
    },
    "version_update": {
      "status": "stale",
      "label": "只找到旧资料",
      "reason": "已找到BWIKI入口；这轮读到的页面和检索日期偏旧，没有找到当前国服公告日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/synn/首页"
      ]
    },
    "banner": {
      "status": "stale",
      "label": "只找到旧资料",
      "reason": "已找到BWIKI入口；这轮读到的页面和检索日期偏旧，没有找到当前国服公告日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/synn/首页"
      ]
    }
  },
  "tearsofthemis": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已保存对应Wiki入口，但这轮没有查到可核实的国服该类日期，核查记录也没有提供官方未公布的证据。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/cxbs/首页",
        "https://wiki.biligame.com/cxbs/活动前瞻&开启&停服公告",
        "https://baike.mihoyo.com/wd/wiki/content/7/detail"
      ]
    },
    "version_update": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已保存对应Wiki入口，但这轮没有查到可核实的国服该类日期，核查记录也没有提供官方未公布的证据。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/cxbs/首页",
        "https://wiki.biligame.com/cxbs/活动前瞻&开启&停服公告",
        "https://baike.mihoyo.com/wd/wiki/content/7/detail"
      ]
    },
    "banner": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已保存对应Wiki入口，但这轮没有查到可核实的国服该类日期，核查记录也没有提供官方未公布的证据。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/cxbs/首页",
        "https://wiki.biligame.com/cxbs/活动前瞻&开启&停服公告",
        "https://baike.mihoyo.com/wd/wiki/content/7/detail"
      ]
    }
  },
  "nikke-cn": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已读到Gamekee中的国服更新、招募公告，但没有找到国服前瞻日期。国际服四周年直播不能直接作为国服前瞻。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/nikke/notice",
        "https://www.gamekee.com/nikke/724729.html"
      ]
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "2026-10-21更新公告，国服。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/nikke/notice",
        "https://www.gamekee.com/nikke/724729.html"
      ]
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "锦木千束2026-10-21 04:00—11-17 23:59；井上泷奈10-28 04:00—11-17 23:59，国服。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/nikke/notice",
        "https://www.gamekee.com/nikke/724729.html"
      ]
    }
  },
  "nikke-global": {
    "livestream": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "四周年直播2026-10-24 18:00，已举行。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/nikke/notice",
        "https://www.gamekee.com/nikke/723231.html",
        "https://www.gamekee.com/nikke/725772.html",
        "https://www.gamekee.com/nikke/725518.html",
        "https://wiki.biligame.com/nikke/首页"
      ]
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "维护2026-10-28 23:00—10-29 06:00，北京时间。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/nikke/notice",
        "https://www.gamekee.com/nikke/723231.html",
        "https://www.gamekee.com/nikke/725772.html",
        "https://www.gamekee.com/nikke/725518.html",
        "https://wiki.biligame.com/nikke/首页"
      ]
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "玛丽安女王：10-29维护后—11-19 03:59；红莲弑神：11-05 04:00—11-26 03:59；均2026年UTC+8。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/nikke/notice",
        "https://www.gamekee.com/nikke/723231.html",
        "https://www.gamekee.com/nikke/725772.html",
        "https://www.gamekee.com/nikke/725518.html",
        "https://wiki.biligame.com/nikke/首页"
      ]
    }
  },
  "fgo": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到Mooncell国服召唤列表；这轮没有取得国服前瞻或版本更新公告日期，不能套用日服分区。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://fgo.wiki/w/模板:卡池一览"
      ]
    },
    "version_update": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到Mooncell国服召唤列表；这轮没有取得国服前瞻或版本更新公告日期，不能套用日服分区。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://fgo.wiki/w/模板:卡池一览"
      ]
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "国服列表：2026-10-28 19:00—11-09 13:59等当期召唤；同页含日服分区，采集必须限定国服。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://fgo.wiki/w/模板:卡池一览"
      ]
    }
  },
  "umamusume": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已保存对应Wiki入口，但这轮没有找到国服当前日期；不能用日服赛马娘排期替代国服。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/umamusume/简/【Universe-Naut】新宇宙"
      ]
    },
    "version_update": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已保存对应Wiki入口，但这轮没有找到国服当前日期；不能用日服赛马娘排期替代国服。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/umamusume/简/【Universe-Naut】新宇宙"
      ]
    },
    "banner": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已保存对应Wiki入口，但这轮没有找到国服当前日期；不能用日服赛马娘排期替代国服。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/umamusume/简/【Universe-Naut】新宇宙"
      ]
    }
  },
  "browndust2": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已读到Gamekee开发者笔记55，其中是季节活动更新及新服装预告，没有取得前瞻直播日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/zsca2/726562.html"
      ]
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "开发者笔记55：2026-11-05与11-19季节活动更新，不能直接称大型版本维护。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/zsca2/726562.html"
      ]
    },
    "banner": {
      "status": "unread_image",
      "label": "图片日期未读全",
      "reason": "开发者笔记55预告斐杰11月5日、贝那卡11月19日登场，但完整卡池起止在图片里，这轮没有读取核实。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/zsca2/726562.html"
      ]
    }
  },
  "limbus": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到独立Wiki的Extraction/Banner_History并核实卡池；这轮没有找到前瞻或版本更新日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://limbuscompany.wiki.gg/wiki/Extraction/Banner_History",
        "https://limbuscompany.wiki.gg/wiki/Banner_History"
      ]
    },
    "version_update": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到独立Wiki的Extraction/Banner_History并核实卡池；这轮没有找到前瞻或版本更新日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://limbuscompany.wiki.gg/wiki/Extraction/Banner_History",
        "https://limbuscompany.wiki.gg/wiki/Banner_History"
      ]
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "Extraction/Banner_History：2026-10-29 12:00—11-12 10:00 KST；北京时间10-29 11:00—11-12 09:00。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://limbuscompany.wiki.gg/wiki/Extraction/Banner_History",
        "https://limbuscompany.wiki.gg/wiki/Banner_History"
      ]
    }
  },
  "chaoszero": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到Gamekee全球／繁中公告，并读到S5更新；这轮没有找到本区服前瞻日期，不能混入国服公告。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/czn/notice",
        "https://www.gamekee.com/czn/726872.html",
        "https://www.gamekee.com/czn/724719.html"
      ]
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "S5更新2026-10-21 08:00—13:00，台湾时间。另有11-02无维护更新公告入口。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/czn/notice",
        "https://www.gamekee.com/czn/726872.html",
        "https://www.gamekee.com/czn/724719.html"
      ]
    },
    "banner": {
      "status": "incomplete",
      "label": "日期信息不完整",
      "reason": "已找到10月21日维护后Rosweiss／Sieg概率提升的公告，但没有取得完整截止时间。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/czn/notice",
        "https://www.gamekee.com/czn/726872.html",
        "https://www.gamekee.com/czn/724719.html"
      ]
    }
  },
  "epicseven": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到Gamekee海外服资料；本轮读到的主要是10月29日已截止项目和角色预告，没有找到完整的当前日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/epic7/723917.html"
      ]
    },
    "version_update": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到Gamekee海外服资料；本轮读到的主要是10月29日已截止项目和角色预告，没有找到完整的当前日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/epic7/723917.html"
      ]
    },
    "banner": {
      "status": "incomplete",
      "label": "日期信息不完整",
      "reason": "已找到2026-10-29茉萝登场预告，没有找到完整召唤起止；登场日期不能直接当作卡池完整排期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/epic7/723917.html"
      ]
    }
  },
  "aethergazer": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到BWIKI卡池列表；首页日历是占位内容，不能从中取得前瞻或版本更新日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/dhmmr/卡池列表"
      ]
    },
    "version_update": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到BWIKI卡池列表；首页日历是占位内容，不能从中取得前瞻或版本更新日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/dhmmr/卡池列表"
      ]
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "2026-09-17维护后开启协议锚定/协议扩充/常规扩充，截止为常驻，不能伪造下一次轮换。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/dhmmr/卡池列表"
      ]
    }
  },
  "tof": {
    "livestream": {
      "status": "stale",
      "label": "只找到旧资料",
      "reason": "已找到Fandom Wiki，但本轮检索到的版本内容是2024年的旧资料，没有找到2026年当前国际服日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://toweroffantasy.fandom.com/wiki/Tower_of_Fantasy_Wiki"
      ]
    },
    "version_update": {
      "status": "stale",
      "label": "只找到旧资料",
      "reason": "已找到Fandom Wiki，但本轮检索到的版本内容是2024年的旧资料，没有找到2026年当前国际服日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://toweroffantasy.fandom.com/wiki/Tower_of_Fantasy_Wiki"
      ]
    },
    "banner": {
      "status": "stale",
      "label": "只找到旧资料",
      "reason": "已找到Fandom Wiki，但本轮检索到的版本内容是2024年的旧资料，没有找到2026年当前国际服日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://toweroffantasy.fandom.com/wiki/Tower_of_Fantasy_Wiki"
      ]
    }
  },
  "duetnightabyss": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到Gamekee Wiki入口及引用韩服的版本索引；这轮没有取得本项目国际服的对应公告日期，不能直接套用韩服。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/dna/"
      ]
    },
    "version_update": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到Gamekee Wiki入口及引用韩服的版本索引；这轮没有取得本项目国际服的对应公告日期，不能直接套用韩服。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/dna/"
      ]
    },
    "banner": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到Gamekee Wiki入口及引用韩服的版本索引；这轮没有取得本项目国际服的对应公告日期，不能直接套用韩服。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://www.gamekee.com/dna/"
      ]
    }
  },
  "lightnight": {
    "livestream": {
      "status": "source_not_listed",
      "label": "GameG未收录此类日期",
      "reason": "已检查GameG国服时间表，该游戏没有前瞻记录。不是读取失败，也不能据此认定官方没有公布。",
      "official_status": "GameG未收录；官方是否公布尚未核实",
      "sources": [
        "https://www.gameg.site/"
      ],
      "checked_on": "2026-11-03"
    },
    "version_update": {
      "status": "source_uncertain",
      "label": "来源有记录，时间未明确确认",
      "reason": "优先采用 GameG 国服时间表。本类共 2 条来源记录，已导入 0 个明确确认的时间点。另有 2 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：7月17日停服维护（5小时）；起点状态：来源未标确认；站内记录起点：2026-07-17T02:00:00+08:00（未作为确认日期导出）。维护后开启限时活动「绘梦繁花」二阶段等维护条目只提醒明确的维护开始，不把预计维护结束当成开服时刻。这是来源确认程度不足，不代表官方没有公布；仍需核对其引用公告。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://love.qq.com/m/web202106/newsdetail.html?newsid=7942a7f4-0e1c-4f67-86e4-d73687a7e9a4",
        "https://love.qq.com/m/web202106/newsdetail.html?newsid=e988be3c-3bb2-4806-b2f9-5db4e861482d"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 10 条来源记录，已导入 2 个明确确认的时间点。另有 9 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：限定收信「迷城无间」（金港往事系列限定卡池）；起点状态：来源未标确认；站内记录起点：2026-08-16T05:00:00+08:00（未作为确认日期导出）。萧逸・刀锋本色、陆沉・覆潮归港、齐司礼・业火鉴心、查理苏・逆路重影、夏鸣星・金流暗渡",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://love.qq.com/m/web202106/newsdetail.html?newsid=7dcfd730-23e8-4762-9c55-28fc89383ed5",
        "https://love.qq.com/m/web202106/newsdetail.html?newsid=f4035273-83db-4e52-bc20-5179d39d3d0a",
        "https://love.qq.com/m/web202106/newsdetail.html?newsid=b6ac7878-5fe8-4532-9615-413db6d76285"
      ],
      "checked_on": "2026-11-03"
    }
  },
  "beyondworld": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到BWIKI公告分类并读到10月28日更新；活动时间线的动态模板没有可读正文，未从中取得其他日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/world/首页",
        "https://wiki.biligame.com/world/分类:公告",
        "https://wiki.biligame.com/world/《世界之外》26年10月28日闪断更新公告",
        "https://wiki.biligame.com/world/活动时间线"
      ]
    },
    "version_update": {
      "status": "recorded",
      "label": "已收录日期",
      "reason": "2026-10-28 09:45—10:00闪断更新；属于例行更新，不冒充大版本。",
      "official_status": "有日期依据；是否为下一期请看具体日期",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/world/首页",
        "https://wiki.biligame.com/world/分类:公告",
        "https://wiki.biligame.com/world/《世界之外》26年10月28日闪断更新公告",
        "https://wiki.biligame.com/world/活动时间线"
      ]
    },
    "banner": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到BWIKI公告分类并读到10月28日更新；活动时间线的动态模板没有可读正文，未从中取得其他日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/world/首页",
        "https://wiki.biligame.com/world/分类:公告",
        "https://wiki.biligame.com/world/《世界之外》26年10月28日闪断更新公告",
        "https://wiki.biligame.com/world/活动时间线"
      ]
    }
  },
  "onmyoji": {
    "livestream": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到仍在更新的BWIKI剧情百科，但本轮查阅的内容没有当前排期；百科更新不等于公布了该类日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/yys/首页"
      ]
    },
    "version_update": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到仍在更新的BWIKI剧情百科，但本轮查阅的内容没有当前排期；百科更新不等于公布了该类日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/yys/首页"
      ]
    },
    "banner": {
      "status": "date_not_found",
      "label": "没找到日期",
      "reason": "已找到仍在更新的BWIKI剧情百科，但本轮查阅的内容没有当前排期；百科更新不等于公布了该类日期。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://wiki.biligame.com/yys/首页"
      ]
    }
  },
  "projectsekai": {
    "livestream": {
      "status": "not_checked",
      "label": "公告正文尚未核查",
      "reason": "已找到MoeSekai国服公告目录，但还没有完成具体公告正文核查。目录发布日期不等于招募起止，原繁中Fandom资料也不能用于国服。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://pjsk.moe/zh-cn/information/",
        "https://pjsekai.fandom.com/zh-tw/wiki/世界計畫_繽紛舞台_feat._初音未來/卡片列表"
      ]
    },
    "version_update": {
      "status": "not_checked",
      "label": "公告正文尚未核查",
      "reason": "已找到MoeSekai国服公告目录，但还没有完成具体公告正文核查。目录发布日期不等于招募起止，原繁中Fandom资料也不能用于国服。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://pjsk.moe/zh-cn/information/",
        "https://pjsekai.fandom.com/zh-tw/wiki/世界計畫_繽紛舞台_feat._初音未來/卡片列表"
      ]
    },
    "banner": {
      "status": "not_checked",
      "label": "公告正文尚未核查",
      "reason": "已找到MoeSekai国服公告目录，但还没有完成具体公告正文核查。目录发布日期不等于招募起止，原繁中Fandom资料也不能用于国服。",
      "official_status": "尚未查明官方是否已公布；上述原因是本站的核查结果",
      "checked_on": "2026-11-03",
      "sources": [
        "https://pjsk.moe/zh-cn/information/",
        "https://pjsekai.fandom.com/zh-tw/wiki/世界計畫_繽紛舞台_feat._初音未來/卡片列表"
      ]
    }
  },
  "hokworld": {
    "version_update": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 15 条来源记录，已导入 5 个明确确认的时间点。另有 10 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：9月17日不停服维护；起点状态：来源未标确认；站内记录起点：2026-09-17T05:00:00+08:00（未作为确认日期导出）。维护条目只提醒明确的维护开始，不把预计维护结束当成开服时刻。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://world.qq.com/web202603/newsDetail.html?newsid=18929174",
        "https://world.qq.com/web202603/newsDetail.html?newsid=18934615"
      ],
      "checked_on": "2026-11-03"
    },
    "livestream": {
      "status": "source_not_listed",
      "label": "GameG未收录此类日期",
      "reason": "已检查GameG国服时间表，该游戏没有前瞻记录。不是读取失败，也不能据此认定官方没有公布。",
      "official_status": "GameG未收录；官方是否公布尚未核实",
      "sources": [
        "https://www.gameg.site/"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 1 条来源记录，已导入 2 个明确确认的时间点。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://world.qq.com/web202603/newsDetail.html?newsid=18916398"
      ],
      "checked_on": "2026-11-03"
    }
  },
  "rocoworld": {
    "version_update": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 8 条来源记录，已导入 2 个明确确认的时间点。另有 6 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：S4赛季版本停机维护（9月10日）；起点状态：来源未标确认；站内记录起点：2026-09-10T00:00:00+08:00（未作为确认日期导出）。9月10日版本更新公告：更新时间 2026年09月10日00:00-09月10日10:00。维护条目只提醒明确的维护开始，不把预计维护结束当成开服时刻。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://www.taptap.cn/moment/846848060746107324",
        "https://www.bilibili.com/opus/1264225423188820003"
      ],
      "checked_on": "2026-11-03"
    },
    "livestream": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 3 条来源记录，已导入 2 个明确确认的时间点。另有 1 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：S4赛季PV首曝：「洛子人奇妙夜」官方直播；起点状态：来源未标确认；站内记录起点：2026-08-28T19:00:00+08:00（未作为确认日期导出）。官方确认直播并首曝S4赛季PV；S4正式开启时间未公布。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://www.bilibili.com/opus/1264225423188820003"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "source_uncertain",
      "label": "来源有记录，时间未明确确认",
      "reason": "优先采用 GameG 国服时间表。本类共 3 条来源记录，已导入 0 个明确确认的时间点。另有 3 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：皮卡月刊「天空邮局」限时上架；起点状态：来源未标确认；站内记录起点：2026-09-25T04:00:00+08:00（未作为确认日期导出）。这是来源确认程度不足，不代表官方没有公布；仍需核对其引用公告。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://www.taptap.cn/moment/846848060746107324",
        "https://www.taptap.cn/moment/850761243533774540",
        "https://www.taptap.cn/moment/850761243533774540?group_id=228326"
      ],
      "checked_on": "2026-11-03"
    }
  },
  "duetnightabyss-cn": {
    "version_update": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 13 条来源记录，已导入 4 个明确确认的时间点。另有 9 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：9月8日版本更新停服维护（第22只乐园的白兔）；起点状态：来源未标确认；站内记录起点：2026-09-08T08:00:00+08:00（未作为确认日期导出）。维护条目只提醒明确的维护开始，不把预计维护结束当成开服时刻。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://dnabbs.yingxiong.com/pc/detail/892126291510165810",
        "https://dnabbs.yingxiong.com/pc/detail/893746983733298075"
      ],
      "checked_on": "2026-11-03"
    },
    "livestream": {
      "status": "source_not_listed",
      "label": "GameG未收录此类日期",
      "reason": "已检查GameG国服时间表，该游戏没有前瞻记录。不是读取失败，也不能据此认定官方没有公布。",
      "official_status": "GameG未收录；官方是否公布尚未核实",
      "sources": [
        "https://www.gameg.site/"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "source_not_listed",
      "label": "GameG未收录此类日期",
      "reason": "已检查GameG国服时间表，该游戏没有卡池记录。不是读取失败，也不能据此认定官方没有公布。",
      "official_status": "GameG未收录；官方是否公布尚未核实",
      "sources": [
        "https://www.gameg.site/"
      ],
      "checked_on": "2026-11-03"
    }
  },
  "miraclenikki": {
    "version_update": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 6 条来源记录，已导入 1 个明确确认的时间点。另有 5 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：13.3.0版本更新维护；起点状态：来源未标确认；站内记录起点：2026-08-21T00:00:00+08:00（未作为确认日期导出）。官方维护公告明确 8月21日00:00-07:00。维护条目只提醒明确的维护开始，不把预计维护结束当成开服时刻。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://qjnn.qq.com/webplat/info/news_version3/11785/23142/23143/23146/m14777/202608/990085.shtml",
        "https://qjnn.qq.com/webplat/info/news_version3/11785/23142/23143/23148/m14777/202609/991431.shtml"
      ],
      "checked_on": "2026-11-03"
    },
    "livestream": {
      "status": "source_not_listed",
      "label": "GameG未收录此类日期",
      "reason": "已检查GameG国服时间表，该游戏没有前瞻记录。不是读取失败，也不能据此认定官方没有公布。",
      "official_status": "GameG未收录；官方是否公布尚未核实",
      "sources": [
        "https://www.gameg.site/"
      ],
      "checked_on": "2026-11-03"
    },
    "banner": {
      "status": "recorded",
      "label": "已收录日期 · GameG",
      "reason": "优先采用 GameG 国服时间表。本类共 7 条来源记录，已导入 2 个明确确认的时间点。另有 6 条记录含推算或未知时间，不将这些时刻导出为已公布日期。例如：古丽法后院（小屋限时抽奖阁复刻）；起点状态：来源未标确认；站内记录起点：2026-08-16T05:00:00+08:00（未作为确认日期导出）。",
      "official_status": "来源含未确认时间；不能据此断言官方未公布",
      "sources": [
        "https://www.gameg.site/",
        "https://qjnn.qq.com/webplat/info/news_version3/11785/23142/23143/23147/m14777/202608/989337.shtml",
        "https://qjnn.qq.com/webplat/info/news_version3/11785/23142/23143/23146/m14777/202610/992662.shtml"
      ],
      "checked_on": "2026-11-03"
    }
  }
};
export function dateReview(id, type, meta = {}) {
 const supplements = supplementalRecords(meta, type);
 if(supplements.length) return {status:'recorded',label:'已收录官方补充日期',reason:'已逐项核对下方官方补充记录。日期可能包含历史排期；仅有日期的记录不补写钟点，维护开始不代表开服。其他来源记录仍按各自确认程度展示。',sources:[...new Set(supplements.flatMap(row=>[row.url,...(row.sources||[])]).filter(Boolean))],checked_on:supplements.map(row=>row.checked_on).filter(Boolean).sort().at(-1)||'未标注'};
 const saved = meta.source_reviews?.[type] || dateReviews[id]?.[type];
 if(meta.coverage_types?.[type] === 'verified' && saved?.status !== 'recorded' && meta.date_summary?.[type]) return {status:'recorded',label:'已收录日期',reason:'已有来源和日期记录；见下方日期。',sources:[meta.date_summary[type].url].filter(Boolean),checked_on:meta.checked_at||'未标注'};
 return saved || {status:'not_checked',label:'尚未核查',reason:'本站还没有保存这一类日期的核查记录。',official_status:'尚未查明官方是否已公布',sources:[],checked_on:'未标注'};
}
