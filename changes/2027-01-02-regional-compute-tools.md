# 2027-01-02 · 江苏、广东、广州北算力中心及开源工具 / Jiangsu, Guangdong, Guangzhou computing and open-source tools

核查于 2027-01-02（北京时间）。相对 [b9faced](https://github.com/nickfast2025/china-ai-atlas/commit/b9faced085789f96b02a953503f861d666b71829) 新增 51 项，修订 2 项，移除 0 项。相对 main 1d57d73 累计新增 411 项、修订 23 项、移除 0 项。现有 2,543 项，涵盖 139 个城市和地区。仅更新待审 PR #9。

Checked January 2, 2027 (China time). Against b9faced, 51 additions and two revisions. Against main 1d57d73, 411 additions and 23 revisions. No records removed in either comparison. The review branch now has 2,543 entries in 139 cities and regions. PR #9 awaits owner review.

## 新增与待定位 / Additions and unresolved cities

- [江苏 / Jiangsu](https://www.jswx.gov.cn/fwhd/tzgg/202612/t20261231_1383212.shtml) · [原表 / Table](https://www.jswx.gov.cn/fwhd/tzgg/202612/W020261231551783595949.jpg)。2026-12-30 备案 4 项，12 月 31 日公告，全部定位。Four filings dated December 30 were announced on December 31. All four mapped.
- [广东 / Guangdong](https://www.cagd.gov.cn/v/2026/12/10284.html) · [备案 / Filings](https://www.cagd.gov.cn/data/uploads/ueditor/2026/12/1798708447118055.png) · [登记 / Registrations](https://www.cagd.gov.cn/data/uploads/ueditor/2026/12/1798708941634050.png)。2026-12-31 公告及统计截至日。备案 17 项中定位 15 项，登记 32 项中定位 30 项。未从编号推断单项日期。December 31 is the publication and cutoff date. Mapped 15 of 17 filings and 30 of 32 registrations. No individual dates inferred from identifiers.
- [国家第 12 批 / CAC batch 12](https://www.cac.gov.cn/2026-07/10/c_1785427810632554.htm) · [原表第 6 页 / Table p. 6](https://www.cac.gov.cn/cms/pub/interact/downloadfile.jsp?filepath=NUtqEIwGiCjGm2Bhl20cvGmT22KDqGR7FvHLiywcKRhvz0vHSSJ6sATU6DtmcGo1EK~B~GRIuQzz0vNKmupMtFAfqphfFn00jUfFRLdBE5I=&fText=%E7%94%9F%E6%88%90%E5%BC%8F%E4%BA%BA%E5%B7%A5%E6%99%BA%E8%83%BD%E6%9C%8D%E5%8A%A1%E5%B7%B2%E5%A4%87%E6%A1%88%E5%92%8C%E5%B7%B2%E7%99%BB%E8%AE%B0%E4%BF%A1%E6%81%AF%EF%BC%882026%E5%B9%B46%E6%9C%88%EF%BC%89#page=6)。第 534 行智能AI应答大模型于 2026-05-11 登记，07-10 公告。以中移互联网披露的注册地址从待定位清单转入广州，保留原编号。Row 534 was registered May 11 and published July 10. The provider’s registered address resolves the city as Guangzhou. This transfers an existing identifier from the unresolved list.
- 新增待定位 4 项，解决 1 项，304 → 307。未使用相邻行推断城市。Four new unresolved locations and one resolved, 304 → 307. Table order is not used as location evidence.
- [2542 广州北算力中心](https://www.gz.gov.cn/qx/hdqrmzf/rdzt/yhyshjzcjczt/ysdt/zxdt/content/mpost_11181454.html) / Guangzhou North Computing Center · 2026-12-30 在广州花都赤坭镇举行启用活动，12-31 报道。按现场定位，英文名为编辑译名，未把规模描述当作实测性能。Opening in Chini, Huadu on December 30, reported on December 31. Mapped to the site. English name is an editorial translation. No measured performance inferred.

泰州、清远为新增城市。采用 DataV [江苏 / Jiangsu 321200](https://geo.datav.aliyun.com/areas_v3/bound/320000_full.json)、[广东 / Guangdong 441800](https://geo.datav.aliyun.com/areas_v3/bound/440000_full.json) 的城市中心，以最近 20 个原城市的经纬度和图面坐标作二次拟合，保留一位小数。仅表示城市。

Taizhou (Jiangsu) and Qingyuan (Guangdong) use DataV city centers. Canvas positions use a local quadratic fit to the 20 nearest existing city pairs, rounded to 0.1. Coordinates describe cities only.

## 原表对照 / Source rows

JS、GD-F、GD-R 分别为江苏备案、广东备案、广东登记表。英文检索名取自官方编号中的拉丁字段，保留官方原名，不将其视为英文品牌。同一主体的不同产品按编号分列。问号表示城市待查，未占用地图 ID。

JS, GD-F and GD-R refer to the Jiangsu filing, Guangdong filing and Guangdong registration tables above. Latin search keys are transcribed identifier segments. Official names are retained separately from these keys. Products from one provider keep distinct identifiers. A question mark means no mapped ID or city has been assigned.

| 表行 / Row | ID | 名称 / Original name | 主体 / Provider | 上线编号 / Identifier | 城市依据 / Location evidence |
|---|---:|---|---|---|---|
| JS 1 | 2492 | 双登运维大模型 | 双登集团股份有限公司 | Jiangsu-ShuangDengYunWei-20261100140 | [泰州 / Taizhou](https://www.hkexnews.hk/listedco/listconews/sehk/2026/0504/2026050403527_c.pdf#page=8) |
| JS 2 | 2493 | 智慧小吨大模型 | 江苏好三由信息科技有限公司 | Jiangsu-ZhiHuiXiaoDun-20261100143 | [南京 / Nanjing](https://www.njyh.gov.cn/ywdt/qnyw/202608/t20260826_5899562.html) |
| JS 3 | 2494 | 智衡大模型 | 南京智握信息技术有限公司 | Jiangsu-ZhiHeng-20261100155 | 南京 / Nanjing (原表 / table) |
| JS 4 | 2495 | 农小修大模型 | 中科泛研智能科技发展（苏州）有限公司 | Jiangsu-NongXiaoXiu-20261100164 | 苏州 / Suzhou (原表 / table) |
| GD-F 1 | 2496 | 华数云职业规划大语言模型 | 广州华数云计算有限公司 | Guangdong-HuaShuYunZhiYeGuiHuaDaMoXing-202503050024 | 广州 / Guangzhou (原表 / table) |
| GD-F 2 | 2497 | 星河天基大模型 | 宇算星河（广州）科技有限公司 | Guangdong-XingHeTianJi-202611090295 | 广州 / Guangzhou (原表 / table) |
| GD-F 3 | ? | 智创引擎大模型 | 广东奥联智创科技有限公司 | Guangdong-ZhiChuangYinQing-202611090296 | ? 待查 / pending |
| GD-F 4 | 2498 | 天衡大模型 | 广州鑫凌耀科技有限公司 | Guangdong-TianHeng-202611090298 | 广州 / Guangzhou (原表 / table) |
| GD-F 5 | ? | 中华地理人文科普大模型 | 一易生成（广东）人工智能科技有限公司 | Guangdong-ZhongHuaDiLiRenWenKePu-202611090300 | ? 待查 / pending |
| GD-F 6 | 2499 | 舜天大模型 | 广州舜天信息科技股份有限公司 | Guangdong-ShunTian-202611090302 | 广州 / Guangzhou (原表 / table) |
| GD-F 7 | 2500 | 玄晞大模型 | 广州玄晞科技有限责任公司 | Guangdong-XuanXi-202611090303 | 广州 / Guangzhou (原表 / table) |
| GD-F 8 | 2501 | xlucar 大模型 | 旭利北斗科技（广州）股份有限公司 | Guangdong-Xlucar-202611090304 | 广州 / Guangzhou (原表 / table) |
| GD-F 9 | 2502 | 小唯智能助手 | 广州唯鑫创景网络科技有限公司 | Guangdong-XiaoWeiZhiNengZhuShou-202611090305 | 广州 / Guangzhou (原表 / table) |
| GD-F 10 | 2503 | HAVIT AI 智能助手大模型 | 广州海葳特科技有限公司 | Guangdong-HAVITAiZhiNengZhuShou-202611090307 | 广州 / Guangzhou (原表 / table) |
| GD-F 11 | 2504 | Gibbon 大模型 | 广州璟胜科技有限公司 | Guangdong-Gibbon-202611090308 | 广州 / Guangzhou (原表 / table) |
| GD-F 12 | 2505 | 鹰团建大模型 | 广州鹰团建科技有限公司 | Guangdong-YingTuanJian-202611090309 | 广州 / Guangzhou (原表 / table) |
| GD-F 13 | 2506 | 语枢大模型 | 广州智枢人工智能科技有限公司 | Guangdong-YuShu-202611090311 | 广州 / Guangzhou (原表 / table) |
| GD-F 14 | 2507 | 乐界大模型 | 广州寻界智能科技有限公司 | Guangdong-LeJie-202611090313 | 广州 / Guangzhou (原表 / table) |
| GD-F 15 | 2508 | 中大天河化学教育专用大模型 | 中山大学 | Guangdong-ZhongDaTianHeHuaXueJiaoYuZhuanYong-202611090314 | [广州 / Guangzhou](https://www.sysu.edu.cn/) |
| GD-F 16 | 2509 | 仕达大模型 | 广州曜途信息技术有限公司 | Guangdong-ShiDa-202611090315 | 广州 / Guangzhou (原表 / table) |
| GD-F 17 | 2510 | 合教通大模型 | 广州合教通软件技术有限公司 | Guangdong-HeJiaoTong-202611090316 | 广州 / Guangzhou (原表 / table) |
| GD-R 1 | 2511 | 粤科淘科技成果转化大模型 | 广东工业大学 | Guangdong-YueKeTaoKeJiChengGuoZhuanHua-20261231S0120 | [广州 / Guangzhou](https://www.gdut.edu.cn/) |
| GD-R 2 | 2512 | 万联证券智能大模型 | 万联证券股份有限公司 | Guangdong-WanLianZhengQuanZhiNeng-20261231S0121 | [广州 / Guangzhou](https://static.sse.com.cn/disclosure/bond/announcement/company/c/new/2026-04-29/243095_20260429_ZF0J.pdf#page=7) |
| GD-R 3 | 2513 | 小鹏 XMuse 大模型 | 广州智鹏车联网科技有限公司 | Guangdong-XiaoPengXMuse-20261231S0122 | 广州 / Guangzhou (原表 / table) |
| GD-R 4 | 2514 | 中移招采卫士大模型 | 中移互联网有限公司 | Guangdong-ZhongYiZhaoCaiWeiShi-20261231S0123 | [广州 / Guangzhou](https://hdh.10086.cn/law/privacy-CPP.jsp) |
| GD-R 5 | 2515 | 演绎 AI 大模型 | 广州库洛科技有限公司 | Guangdong-YanYiAI-20261231S0124 | 广州 / Guangzhou (原表 / table) |
| GD-R 6 | 2516 | 云享政务交通大模型 | 广州市云享数据科技有限公司 | Guangdong-YunXiangZhengWuJiaoTong-20261231S0125 | 广州 / Guangzhou (原表 / table) |
| GD-R 7 | 2517 | 蜂云 AI 大模型 | 广东悦伍纪网络技术有限公司 | Guangdong-FengYunAI-20261231S0126 | [广州 / Guangzhou](https://www.gz.gov.cn/attachment/7/7201/7201450/8693723.pdf#page=33) |
| GD-R 8 | 2518 | 词元通大模型 | 广州运通链达金服科技有限公司 | Guangdong-CiYuanTong-20261231S0127 | 广州 / Guangzhou (原表 / table) |
| GD-R 9 | 2519 | Smart Whale 大模型 | 广州灵鲸科技有限公司 | Guangdong-SmartWhale-20261231S0128 | 广州 / Guangzhou (原表 / table) |
| GD-R 10 | ? | LyueAI 大模型 | 广东澜月能源科技有限责任公司 | Guangdong-LyueAI-20261231S0129 | ? 待查 / pending |
| GD-R 11 | 2520 | MONTV 大模型 | 广州词元互联网科技有限公司 | Guangdong-MONTV-20261231S0130 | 广州 / Guangzhou (原表 / table) |
| GD-R 12 | 2521 | AI 小信大模型 | 中信证券股份有限公司 | Guangdong-AIXiaoXin-20261231S0131 | [深圳 / Shenzhen](https://www.citics.com/newsite/login/authorization/index.html) |
| GD-R 13 | 2522 | 洞见 AI 大模型 | 国投证券股份有限公司 | Guangdong-DongJianAI-20261231S0132 | [深圳 / Shenzhen](https://www.essence.com.cn/intro/brief?type=2) |
| GD-R 14 | 2523 | 深数易大模型 | 深圳数据交易所有限公司 | Guangdong-ShenShuYi-20261231S0133 | 深圳 / Shenzhen (原表 / table) |
| GD-R 15 | 2524 | 财宝尊 AI 大模型 | 财富在线（深圳）科技有限公司 | Guangdong-CaiBaoZunAI-20261231S0134 | 深圳 / Shenzhen (原表 / table) |
| GD-R 16 | 2525 | 小牛 AI 大模型 | 深圳市九牛二手智能物联科技有限公司 | Guangdong-XiaoNiuAI-20261231S0135 | 深圳 / Shenzhen (原表 / table) |
| GD-R 17 | 2526 | Suunto AI Coach 大模型 | 颂拓运动科技有限公司 | Guangdong-SuuntoAICoach-20261231S0136 | [深圳 / Shenzhen](https://www.suunto.com/zh-chs/Privacy-Policy/) |
| GD-R 18 | 2527 | 跨维语音大模型 | 跨维（深圳）智能数字科技股份有限公司 | Guangdong-KuaWeiYuYin-20261231S0137 | 深圳 / Shenzhen (原表 / table) |
| GD-R 19 | 2528 | UNICUS AI 大模型 | 深圳千帆数字创意科技有限公司 | Guangdong-UNICUSAI-20261231S0138 | 深圳 / Shenzhen (原表 / table) |
| GD-R 20 | 2529 | Altior Agent 大模型 | 翱韬智能科技（深圳）有限公司 | Guangdong-AltiorAgent-20261231S0139 | 深圳 / Shenzhen (原表 / table) |
| GD-R 21 | 2530 | 阅星瞳智能精读大模型 | 深圳小虎星瞳科技有限公司 | Guangdong-YueXingTongZhiNengJingDu-20261231S0140 | 深圳 / Shenzhen (原表 / table) |
| GD-R 22 | 2531 | 阅星瞳 AI 创作台大模型 | 深圳小虎星瞳科技有限公司 | Guangdong-YueXingTongAIChuangZuoTai-20261231S0141 | 深圳 / Shenzhen (原表 / table) |
| GD-R 23 | 2532 | 成材大模型 | 深圳云智达创科技有限公司 | Guangdong-ChengCai-20261231S0142 | 深圳 / Shenzhen (原表 / table) |
| GD-R 24 | 2533 | 比量深心大模型 | 深圳市比量科技传媒有限公司 | Guangdong-BiLiangShenXin-20261231S0143 | 深圳 / Shenzhen (原表 / table) |
| GD-R 25 | 2534 | AI 蓝仔大模型 | 深圳影游天下网络科技有限公司 | Guangdong-AILanZai-20261231S0144 | 深圳 / Shenzhen (原表 / table) |
| GD-R 26 | 2535 | 大头西大模型 | 深圳市酒心引力科技有限公司 | Guangdong-DaTouXi-20261231S0145 | 深圳 / Shenzhen (原表 / table) |
| GD-R 27 | 2536 | 粤小防人防知识大模型 | 中共佛山市委军民融合发展委员会办公室 | Guangdong-YueXiaoFangRenFangZhiShi-20261231S0146 | 佛山 / Foshan (原表 / table) |
| GD-R 28 | 2537 | 静静姐姐育儿 AI 大模型 | 叶子辣（佛山顺德）软件开发有限公司 | Guangdong-JingJingJieJieYuErAI-20261231S0147 | 佛山 / Foshan (原表 / table) |
| GD-R 29 | ? | agentoffice | 数谷智能科技（广东）有限公司 | Guangdong-agentoffice-20261231S0148 | ? 待查 / pending |
| GD-R 30 | 2538 | Ooori 点对点匹配大模型 | 珠海源体智能科技有限公司 | Guangdong-OooriDianDuiDianPiPei-20261231S0149 | 珠海 / Zhuhai (原表 / table) |
| GD-R 31 | 2539 | 同望 AI 大模型 | 同望科技股份有限公司 | Guangdong-TongWangAI-20261231S0150 | [珠海 / Zhuhai](https://www.zhuhai.gov.cn/gxj/gkmlpt/content/3/3874/post_3874270.html) |
| GD-R 32 | 2540 | 熵领商业想法评估大模型 | 清远市熵策科技有限公司 | Guangdong-ShangLingShangYeXiangFaPingGu-20261231S0151 | 清远 / Qingyuan (原表 / table) |
| CAC 534 | 2541 | 智能AI应答大模型 | 中移互联网有限公司 | Guangdong-ZhiNengAIYingDa-20260511S0051 | [广州 / Guangzhou](https://hdh.10086.cn/law/privacy-CPP.jsp) |

## 修订 / Revisions

- [400 LabelU](https://github.com/opendatalab/labelU/releases/tag/v1.6.0) · 2027-01-01 · [上海 / Shanghai](https://www.shlab.org.cn/open)。1.6.0 支持分页前按文件名检索，批量查询样本信息。Release 1.6.0 searches filenames before pagination and batches metadata lookups.
- [405 MNN](https://github.com/alibaba/MNN/releases/tag/3.6.3) · 2026-12-31 · [杭州 / Hangzhou](https://www.alibabagroup.com/en-US/global-location)。3.6.3 新增模型架构、单文件包和鸿蒙原生应用。按发起机构办公地定位。Release 3.6.3 adds model support, single-file bundles and a native HarmonyOS app. Mapped to the founding organization’s offices.
- 两项均保留原 ID、项目名和城市，采用官方仓库发布时间。Both retain their IDs, project names and cities. Dates follow repository publication times.

## 复核与限制 / Review and limits

- [国家公告](https://www.cac.gov.cn/2026-11/20/c_1796918603542950.htm)和[附件目录](https://www.cac.gov.cn/2024-04/02/c_1713729983803145.htm)的 14 份附件与 12 月 31 日存档逐字节一致。统计截至 2026-10-31，1,245 款备案服务、955 款登记应用或功能。地方选录另计。上海 12 月 16 日及 31 日原表、河北第 14 号附图和湖北线索仍待查证。
- All 14 CAC files match the December 31 archive. National coverage remains October 31, 2026, with 1,245 filed services and 955 registered applications or features. Selected local records are separate. Shanghai’s December 16 and 31 tables, Hebei notice 14 images and Hubei leads remain unresolved.
- 复核 38 项产业应用来源，含 7 项试点，未找到足以变更状态的后续证据。核对上市主体、轮次和来源，37 项资本事件保持原状。[港交所表](https://www.hkex.com.hk/eng/services/trading/securities/securitieslists/ListOfSecurities.xlsx)标注 2027-01-04，晚于核查日，沿用 12 月 31 日覆盖。部分链接不可用，数据与评测、高校、研究机构、企业、芯片及其他模型未据此推断新进展。
- Reviewed sources for 38 applications including seven pilots. No substantiated status changes. All 37 capital events retain the prior issuer and round evidence. The HKEX file is dated January 4, 2027, after this check. Coverage stays at December 31. Some sources were inaccessible. No changes inferred for data, benchmarks, universities, institutes, companies, chips or other models.

## 验证 / Validation

- 原有 ID 均保留。地图 1,887 个和待定位 307 个编号统一去重，共 2,194 个。新增产品按名称和主体复核。已建置离线版，逐条测试 53 个变更条目的中英文检索、城市、分类和详情，另测 4 个上市代码及状态筛选。
- All previous IDs preserved. All 2,194 identifiers are distinct across 1,887 mapped and 307 unresolved records. New product and provider pairs were checked. Offline build passed. Tested search, city and subtype filters and details in both languages for all 53 changed entries, plus four stock codes and listing status.
