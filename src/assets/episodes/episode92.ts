import type { Episode } from '../../engine/types';

/**
 * Sources verified 2026-12-30 (Wed, Tokyo evening) — AI 信任與國策、同一天結在同一塊板上。
 * 上一集 ep91 = 2026-08-31(Mon)。中間四個月本劇沒排到集、不回填——今晚是 2026 年收尾前倒數第二
 * 個 US session 的隔天、Tokyo Wed 傍晚。
 *
 * TIMEZONE: authored Wed evening JST 12/30. US Tue 12/29 收 CONFIRMED;US Wed 12/30 22:30 JST 才開、
 * 此刻東京傍晚尚未開盤——不捏造美股當日收盤。日本 Nikkei Dec 30 大納會收盤無多源互相確認的
 * 數字(weekly analysis 給到 Dec 21-25 週尾 ~60,245、再往後無多源可核對、Tradingeconomics 無當日收
 * 盤 feed)——不列進 tickers、narration/dialogue 不報 Nikkei 當日具體數字、只點「大納會氣氛」。
 *
 * MARKET DATA (US Tue 12/29 close, CONFIRMED、AP 稿多源對齊):
 * — S&P 500: 7,393.40 (−25.57 / −0.3%);約 58% 成分股收黑(AP via WTOP/Chron/Yahoo/Seattle Times)
 * — Nasdaq Composite: 24,936.33 (−154.30 / −0.6%、科技領跌)
 * — Dow: 50,455.94 (−25.98 / −0.1%)
 * — 10 年期美債殖利率 ~5.10%(前日 5.03%)——11 月中以來最高;週一兩場國債標售疲弱(2 年 690 億
 *   /5 年 700 億、都比預期高了殖利率結標);美軍週一空襲古巴後、債市沒接到避險買盤、Treasuries 當
 *   日 fail 了 safe-haven test(Finimize、Bloomingbit、Immigration Analytics、Stocks Today、Briefs.co)
 * — WTI 原油: ~$79.4-79.9(TradingEconomics 日表 79.92 +0.04%、Yahoo CL=F 歷史 79.43;Investing.com
 *   81 看起來 stale——取 TE/Yahoo 一致區間、報 ~$79-80 區間、不精確到小數第二位)
 * — VIX: ~15.4-16.0(Cboe/Moomoo/SquawkNews 一致、取 ~15.5)
 * — Alphabet (GOOGL): 收跌 ~1.4%——SEC 8-K 揭露 12/24-25 聖誕期間、有人以員工憑證在雲端測試環境
 *   複製了 Gemini 4 兩個 model 的 code(Hydrogen、Carbon);FBI 介入;揭露說「沒有權重、也沒有客戶
 *   資料外流」;Benzinga/dailyletter.us/chipdispatch/techflowpost/premarketdaily/ABC 皆對齊
 * — Micron (MU): 盤中一度 −4%(techflowpost Dec 30 US stocks trends 快訊)——加上 Nvidia/Broadcom、
 *   被 S.6088 法案壓住
 * — IonQ: +8.39%(swingfolio US Close 12/29)——量子/非中國 AI 替代題材
 * — 網安(cybersecurity): 當日群體走強(Benzinga「Cybersecurity Up」頭條)
 *
 * KEY EVENTS (both real):
 * ① ALPHABET GEMINI CODE THEFT (「沒排定」的那顆):Alphabet 12/29 向 SEC 遞交 8-K、揭露 12/24-25
 *    聖誕期間一名員工憑證遭盜用、攻擊者從雲端測試環境複製了 Gemini 4 兩個 model(代號 Hydrogen、
 *    Carbon)的 code;無權重、無客戶資料外流;FBI 介入;GOOGL 當日跌 ~1.4%、但更大的傷在「AI
 *    信任」而非資本損失。premarketdaily/ABC/dailyletter/chipdispatch/techflowpost/benzinga 均報導。
 * ② CHIP EXPORT BILL S.6088 (「排定」的那顆、雖然早排了但 12/29 市場在結帳):合併了 AI Overwatch
 *    Act / Chip Security Act / MATCH Act;12/20 參議院 unanimous consent、12/21 眾議院 331-0 通過;
 *    自動在 New Year's Day 生效(無論 Trump 簽不簽);封死 Nvidia Blackwell 等級晶片對中國出口至少
 *    18 個月、H200 等級仍可申請牌照;MU 盤中 −4%、Nvidia/Broadcom 走弱。OPB/Stocktwits/Hurriyet
 * ③ TREASURY FAILS SAFE-HAVEN TEST:美軍週一(12/28)空襲古巴後、本該湧進美債的避險買盤沒出現、
 *    加上週一兩場國債標售(2 年 $69B、5 年 $70B)需求疲弱、拍價都高於預期;10 年殖利率從 5.03% 爬
 *    到 ~5.10%、11 月中以來最高;Finimize/Bloomingbit/Immigration Analytics/Stocks Today/Briefs.co
 *    一致——這週的核心故事是「地緣砸下來、債市卻賣壓」、分析師歸因「bond supply > safe-haven
 *    buying」。
 *
 * CAST: ep91 running tally A:15 / B:15(balanced、ep91 meta confirmed)。四個月後開筆、不糾結上一輪
 * 誰 solo——今晚 BOTH、是結年前倒數一桌、兩個人同時到、交換今年最後一個真正的 trading day(對
 * 美國是 12/29 Tue、因為 12/30 Wed/12/31 Thu 美股還會再開兩天、但 12/31 是 shortened session)。B
 * 先到(有先生輪流接小孩、今晚 B 本來就排了)、A 隨後到(太太也在家)——兩人獨立出現、不是約好、
 * 更不是 joint desk。
 *
 * PERSONAS:
 * — Chef:金融素人、老闆 not employee、老婆(退休總機、定存族、管家用、ep52/53/55);不懂科技名詞、
 *   需要白話。老婆的問(fresh 角度):「老公、新聞說 Google 的 AI 被偷了程式碼、Google 會不會倒?」
 * — A:late 30s male、太太、分析派/信心配比 framework「七分半二分半」、常用「earned conviction」
 *   /「scenario completeness beats directional accuracy」/「鈍化」;今晚他負責拆「代碼被偷」與
 *   「AI 信任」——AI 公司的真正資產分三層:code(可偷)、weights(更難偷、但這次沒丟)、data(客戶)
 *   、trust(最貴、最慢補)。
 * — B:late 30s to early 40s female、我先生、小孩、desk/sell-side、散戶情緒指數、父親是退休金融
 *   (做了三十年、ep22);今晚她負責拆「法案 vs 意外」與「債市為什麼沒接避險」——她的切入點是
 *   「上游國策(法案)下游在今天結帳、同時地緣意外砸下、兩種訊號被市場同一天打折兌現」。父親的
 *   recurring 名言今晚挑「週五收盤手上要乾淨、別把煩惱帶回家過週末」(ep44)——改編成「一年收
 *   盤前、手上要乾淨、別把今年的煩惱帶進新年」。
 *
 * CONTINUITY:
 * — Chef 老婆 recurring device:這次問的是「Google 被偷程式碼、會不會倒」(fresh、ep91 是問「打
 *   伊朗油要漲是不是什麼都變貴」;本集是 AI 信任、不同 angle、不重複)。
 * — 不用 ep59-61 的 joint desk framing(持續淡出 CONTINUITY DEBT);A 和 B 今晚是各自到、各看一面、
 *   在食堂交流。
 * — ep91 的「排定 vs 沒排定」framework 曾被 A 用、但 ep92 不是機械重用——這次由 B 先端出「法案
 *   /意外」的對照(她的場、不是 A 的)、且重點切到「下游怎麼結帳」而非 A 原本的「留的那格」——
 *   是姊妹題、不是同題。
 * — Menu 走年末平日暖身(Wed 12/30、年の瀬):熱燗、お通し なます(年末常見、ep24 以來首次使用)、
 *   鰤の照り焼き(冬季旬)、煮大根(冬)、ほうれん草のお浸し(清口、重覆 OK 做日常定番)、玉子焼き、
 *   締めに 年越しそば の試作版(師傅自己說"明天才真的吃、今天先試一碗湯底"、年末梗、不犯忌)。
 *
 * — sectors[].value = |%change|×100、僅 NASDAQ/GOOGL/MU/IONQ 四行可縮放、其他是 CONTEXT 行(value:0、
 *   灰色)、承載敘事。NO polymarket(public/polymarket/latest.json markets:[] empty、collectedAt
 *   2026-12-29T06:58:32Z——快照本身存在但內容空、不捏造)。volatility 18 / rsi 44 / beta 1.08 =
 *   MOOD(年末拉高一檔戒備、but 比 ep91 的 24/40/1.15 緩一些——因為今天 S&P 只跌 0.3%、不是大
 *   事件日、是一個「兩顆細砂疊在一起」的日)。
 *
 * SOURCE URLs(every number/event in this episode traces to one of these):
 * — Yahoo AP: https://finance.yahoo.com/markets/world-indices/articles/major-us-stock-indexes-fared-213323473.html
 * — Chron AP: https://www.chron.com/business/article/how-major-us-stock-indexes-fared-tuesday-22601829.php
 * — WTOP AP: https://wtop.com/national/2026/12/how-major-us-stock-indexes-fared-tuesday-12-29-2026/
 * — Seattle Times AP: https://www.seattletimes.com/business/how-major-us-stock-indexes-fared-tuesday-12-29-2026/
 * — Benzinga: https://www.benzinga.com/markets/equities/26/12/64485821/stock-market-today-alphabet-gemini-hack-cybersecurity-up
 * — Techflowpost: https://www.techflowpost.com/en-US/article/36473/us-stocks-dec-30-gemini-code-theft-yields-rise-stocks-fall-micron-down-4-ionq-up-8
 * — dailyletter.us: https://dailyletter.us/story/google-discloses-hacker-stole-code-two-gemini-4-models-over-christmas
 * — premarketdaily: https://premarketdaily.com/2026/12/29/alphabets-gemini-code-theft-hits-an-ai-trade-already-strained-by-chip-curbs/
 * — chipdispatch: https://chipdispatch.com/articles/alphabet-tells-sec-gemini-4-code-was-copied-25
 * — ABC Australia: https://www.abc.net.au/news/2026-12-30/google-gemini-hack-stolen-code/107544416
 * — FBI Yahoo: https://www.yahoo.com/news/us/articles/fbi-probes-theft-googles-gemini-210307748.html
 * — hdfcsky (chip bill + Cuba): https://hdfcsky.com/news/nasdaq-falls-0-38percent-as-us-strike-on-cuba-and-chip-export-bill-weigh-on-closing-us-markets-dec-29-2026
 * — swingfolio (IonQ): https://swingfolio.com/daily/us/2026-12-29/afternoon
 * — OPB (chip bill): https://www.opb.org/article/2026/12/22/heres-whats-in-the-new-bill-limiting-nvidia-chip-sales-to-china/
 * — Stocktwits (chip bill): https://stocktwits.com/news-articles/markets/equity/congress-clears-sweeping-ai-chip-curbs-for-china-after-nvidia-scandal/cNdQ8C0RaEZ
 * — Finimize (yields/Cuba): https://finimize.com/content/treasury-yields-edge-lower-after-cuba-attack
 * — Futunn (yields): https://news.futunn.com/en/post/1008477840/why-did-us-treasuries-fail-to-serve-as-a-safe
 * — Bloomingbit (yields): https://en.bloomingbit.io/feed/news/127573
 * — Immigration Analytics (yields): https://immigration-analytics.com/business-news/10-year-treasury-yield-nears-5-1-percent/
 * — Stocks Today (yields): https://stockstoday.com/treasuries-fail-the-safe-haven-test-after-the-cuba-strike/
 * — Briefs.co (yields): https://www.briefs.co/news/treasuries-slide-after-u-s-attack-on-cuba-yields-rise/
 * — Globalnews (Cuba): https://globalnews.ca/news/12208857/stock-markets-cuba-strikes
 */
export const EPISODE_92: Episode = {
  id: 'ep-92',
  date: '2026-12-30',
  title: '20261230 禮拜三晚上、東京——年の瀬、同一塊板上的兩顆細砂',
  description: '禮拜三晚上、東京、年の瀬倒數兩天、商店街燈籠陸續掛起來。今天師傅又被老婆考倒——她看晨間新聞問:老公、新聞說有人把 Google 的 AI 程式碼偷走了、Google 會不會倒?那個新的「晶片不能賣中國」的法今年一月一號生效、我們這種領定存的要擔心嗎?師傅照樣答不出來。今晚 b 跟 a 前後腳到——b 先到(先生在家輪小孩)、a 隨後到(太太在家過節)——不是約好、各自進門、各看一面、各自獨立的常客。美股昨晚(12/29 Tue)收黑:S&P 7,393.40 跌 0.3%、Nasdaq 24,936.33 跌 0.6%、約 58% 成分股收黑;但 Dow 只跌 0.1%、VIX 15 字頭——不是大事件日、是「兩顆細砂疊在一起」。細砂一:Alphabet 盤後向 SEC 遞 8-K、揭露聖誕夜 12/24-25 有人用員工憑證、從雲端測試環境複製了 Gemini 4 兩個 model(代號 Hydrogen 和 Carbon)的 code;沒有權重、沒有客戶資料外流、FBI 介入。GOOGL 跌 1.4%、但網安股當日反而漲。a 的拆:AI 公司的資產其實分三層——code 是食譜(可偷)、weights 是訓好的那顆腦袋(更難偷、這次沒丟)、data 跟 trust 是最貴也最慢補的。這次是「食譜被影印」、不是「廚師被挖走」。但光是宣布這件事、就打到「AI trust」的信心配比。細砂二:S.6088 這條法案(合併了 AI Overwatch Act、Chip Security Act、MATCH Act)、12 月 20 號參議院無異議通過、21 號眾議院 331 比 0 通過、不管總統簽不簽、1 月 1 號自動生效、封死 Blackwell 等級晶片對中國出口至少 18 個月。這條早排好、但市場今天結帳:Micron 盤中跌 4%、Nvidia Broadcom 一起軟;反面、IonQ 漲 8.39%(量子/非中國替代題材)。b 的拆:同一塊板子上、「排定的法案」跟「沒排定的意外」同一天被市場拆帳、兩種訊號被同時打折兌現——這是股票面。師傅用自己的話懂了:「程式碼被偷」就像誰半夜把你的食譜本影印了一份、重點不是你還能不能煮、是別家店從此知道你的湯頭用了幾種骨;「晶片禁令」就像政府公告下個月起、特定的某一把刀不准賣去某個國家、你的進貨單就得重寫。然後話題轉到債:禮拜一美國空襲了古巴、照理說錢該湧進美債避險、但沒有——相反、禮拜一兩場國債標售(2 年期 690 億、5 年期 700 億)需求疲弱、殖利率都比預期高、10 年期昨天從 5.03% 爬到 5.10%、11 月中以來最高。b 的解釋:這不是因為「大家不怕」、是因為「政府要賣的債太多、吃不下」——避險買盤抵不過供給。父親的名言今晚挑「週五收盤手上要乾淨、別把煩惱帶回家過週末」、她改編成「年底收盤手上要乾淨、別把今年的煩惱帶進新年」。chef 落點:老婆的那題——你跟她講、Google 不會倒、程式碼被影印不是公司消失、是公司得開始重建信任;晶片禁令直接影響的是幾家科技公司、跟她的定存碰不到;但如果新聞一直用「AI 被偷」當頭條、她那種存在那個銀行的錢不會變少、她自己對「AI 可不可信」的感覺會變、那個才是這件事真正在發生的地方。年の瀬菜單走暖:熱燗、お通し なます、鰤の照り焼き、煮大根、ほうれん草のお浸し、玉子焼き、締めに 年越しそば 的試作湯底(師傅說明天才真的吃、今天先讓舌頭對一下)。a 臨走留一句:今年美國最後一個真正的 trading day 是 12 月 31 號、shortened session;今晚起算、2026 剩不到 48 小時。b 收尾:年底手上要乾淨、別把今年的煩惱帶進新年——是我爸的話、改了一個字。',
  actions: [
    { type: 'bgm', track: 'chill-lofi', command: 'play' },

    {
      type: 'narration',
      text: '禮拜三晚上、東京、巷子裡、年の瀬倒數兩天、商店街的紅燈籠已經掛起來一半、便利商店門口貼著「31日早閉店」。今晚師傅又被老婆考倒——她早上看新聞問:老公、新聞說有人把 Google 的 AI 程式碼偷走了、Google 會不會倒?那個「晶片不能賣中國」的法、聽說 1 月 1 號就要生效、我們這種領定存的要不要擔心?師傅照樣答不出來。美股昨晚收黑:S&P 500 收在 7,393 點、跌 0.3%、Nasdaq 跌 0.6%、約 58% 成分股收黑——不是大事件日、是兩顆細砂同時砸在同一塊板上:一顆是 Alphabet 盤後向 SEC 揭露聖誕夜被偷了 Gemini 4 兩個 model 的 code、GOOGL 跌 1.4%;另一顆是 S.6088 這條晶片法案、12 月下旬無異議/331 比 0 通過、1 月 1 號自動生效、Micron 盤中跌 4%、Nvidia Broadcom 一起軟、但反面 IonQ 漲 8.39%。還有一層更安靜的——美軍禮拜一空襲古巴後、本該湧進美債的避險買盤沒出現、10 年殖利率反而爬到 5.10%。今晚 b 跟 a 前後腳進門、不是約的、各自到、各看一面。',
      duration: 5600,
    },

    {
      type: 'market-data',
      data: {
        tickers: [
          { symbol: 'S&P 500（美股 Tue 12/29 收 7,393.40、−25.57、−0.3%、約 58% 成分股收黑;Dow −0.1%、Nasdaq −0.6%——科技領跌、但不是大事件日、是兩顆細砂疊在一起;美股 Wed 12/30 22:30 JST 才開、此刻東京傍晚尚未開盤、不捏造當日收盤）', price: 7393.40, change: -0.3 },
          { symbol: 'Nasdaq Composite（Tue 12/29 收 24,936.33、−154.30、−0.6%、科技股領跌——Alphabet 盤後 SEC 揭露 Gemini 4 code 失竊、GOOGL −1.4%;S.6088 晶片法案 1/1 自動生效、Micron 盤中 −4%、Nvidia/Broadcom 走弱）', price: 24936.33, change: -0.6 },
          { symbol: 'GOOGL（Alphabet Tue 12/29 −1.4%——SEC 8-K 揭露 12/24-25 聖誕期間、員工憑證遭盜、雲端測試環境中 Gemini 4 兩個 model(代號 Hydrogen、Carbon)的 code 被複製;揭露明說「無權重、無客戶資料外流」、FBI 介入;code 被影印 ≠ 公司消失、但 AI trust 被打折）', price: 0, change: -1.4 },
          { symbol: 'MU（Micron Tue 12/29 盤中 −4%——S.6088 法案 12/20 參院無異議/12/21 眾院 331-0 通過、1/1 自動生效:封死 Blackwell 等級晶片對中國出口 ≥18 個月、H200 等級仍可申請牌照;Nvidia/Broadcom 同受壓；法案早排、市場今天結帳）', price: 0, change: -4.0 },
          { symbol: 'IONQ（IonQ Tue 12/29 +8.39%——量子/非中國 AI 替代題材;同一條法案、卡住一頭 Nvidia、讓另一頭量子接走資金;「禁令」有正面也有反面、看誰是替代品）', price: 0, change: 8.39 },
          { symbol: '10Y US Treasury Yield（Tue 12/29 ~5.10%、前日 5.03%——11 月中以來最高;Mon 12/28 美軍空襲古巴後、本該湧進美債的避險買盤沒出現;加 Mon 兩場標售疲弱(2 年 $69B、5 年 $70B、都比預期高了殖利率結標);「地緣砸下來、債市卻賣壓」= bond supply > safe-haven buying）', price: 5.10, change: 0.07 },
        ],
        volatility: 18,
        vix: 15.5,
        rsi: 44.0,
        beta: 1.08,
        priceHistory: [7418, 7415, 7410, 7405, 7400, 7395, 7393, 7393],
        volumeHistory: [95, 88, 92, 90, 102, 108, 115, 110],
        sectors: [
          { label: 'Nasdaq −0.6%（Tue 12/29 收 24,936.33、科技領跌——AI 兩顆細砂同一天砸:Gemini code 失竊(信任面) + S.6088 法案(國策面)）', value: 60, color: '#dd3333' },
          { label: 'GOOGL −1.4%（Alphabet 盤後向 SEC 揭露 Gemini 4 Hydrogen/Carbon 兩個 model 的 code 於聖誕夜 12/24-25 被複製、員工憑證遭盜、FBI 介入;揭露明說「無權重、無客戶資料外流」——code ≠ weights ≠ data ≠ trust、四層資產只動到第一層）', value: 140, color: '#dd3333' },
          { label: 'MU −4%（Micron 盤中、S.6088 法案 1/1 自動生效:Blackwell 等級禁出口中國 ≥18 個月、H200 等級仍可牌照;Nvidia/Broadcom 同軟。法案 12/20 參院 unanimous、12/21 眾院 331-0、早排但市場今天在結帳）', value: 400, color: '#dd3333' },
          { label: 'IONQ +8.39%（量子/非中國 AI 替代題材——同一條禁令、卡住 Nvidia 的那一塊資金往量子/替代流;「禁令」有兩面、看誰接球）', value: 839, color: '#22cc55' },
          { label: '10Y US Treasury Yield ~5.10%（Tue 12/29、前日 5.03%——11 月中以來最高;Mon 12/28 美軍空襲古巴後、避險買盤沒進場、加 Mon 兩場標售疲弱(2 年 $69B、5 年 $70B)、都比預期高了殖利率結標；Treasuries 當日 fail 了 safe-haven test）', value: 70, color: '#dd3333' },
          { label: '兩顆細砂、同一塊板上(本集軸、B 的場→A 的拆)——① 沒排定那顆(信任面):Alphabet 12/29 遞 SEC 8-K、聖誕夜 12/24-25 有人用員工憑證、從雲端測試環境複製 Gemini 4 兩個 model 的 code(Hydrogen、Carbon);揭露明寫「無權重、無客戶資料外流」、FBI 介入。code 可偷、weights 更難偷(這次沒丟)、data 跟 trust 是最貴也最慢補的——這次是「食譜被影印」、不是「廚師被挖走」。GOOGL 跌 1.4%、網安股反漲。② 排定那顆(國策面):S.6088 合併 AI Overwatch/Chip Security/MATCH、12/20 參院 unanimous、12/21 眾院 331-0、1/1 自動生效、封死 Blackwell 等級晶片對中國出口 ≥18 個月。Micron 盤中 −4%、Nvidia/Broadcom 同軟、反面 IonQ +8.39%。③ 更安靜的第三層(債市):Mon 12/28 美軍空襲古巴、本該湧進美債的避險買盤沒出現;加 Mon 兩場標售(2 年 $69B、5 年 $70B)需求疲弱、殖利率結標都高於預期;10 年殖利率 5.03%→5.10%、11 月中以來最高;Treasuries fail safe-haven test——不是「大家不怕」、是「政府要賣的債太多、吃不下」;供給壓過避險。④ 四層資產清單(A 的拆):code → weights → data → trust;前兩層技術資產、後兩層關係資產。這次只動第一層、但三四層被打到的是「感覺」、恢復最慢。⑤ 回老婆那題(chef 落點):Google 不會倒(程式碼被影印 ≠ 公司消失、是信任要重建);晶片禁令直接影響的是幾家科技公司、跟定存碰不到;但新聞一直用「AI 被偷」當頭條、定存不會變少、她對「AI 可不可信」的感覺會變——那個才是這件事真正在發生的地方。皆是水位與時序、非單一可縮放的 %', value: 0, color: '#888888' },
        ],
        headline: '週三 20:00 JST（東京 年の瀬倒數兩天、美股 Wed 12/30 22:30 JST 才開、以 Tue 12/29 收盤為錨）：兩顆細砂、同一塊板上——S&P 500 7,393.40 −0.3%、Nasdaq 24,936.33 −0.6%、約 58% 成分股收黑（AP 多源對齊） / 第一顆（沒排定、信任面）：Alphabet 盤後向 SEC 遞 8-K、揭露聖誕夜 12/24-25 員工憑證遭盜、雲端測試環境中 Gemini 4 兩個 model (Hydrogen、Carbon) 的 code 被複製;揭露明寫「無權重、無客戶資料外流」、FBI 介入;GOOGL −1.4%、網安股反漲 / 第二顆（排定、國策面）：S.6088 合併 AI Overwatch/Chip Security/MATCH、12/20 參院 unanimous、12/21 眾院 331-0、1/1 自動生效、封死 Blackwell 等級晶片對中國出口 ≥18 個月;Micron 盤中 −4%、Nvidia/Broadcom 同軟、反面 IonQ +8.39%（量子/非中國替代） / 第三層（更安靜、債市）：Mon 12/28 美軍空襲古巴、避險買盤沒進場;加 Mon 兩場標售（2 年 $69B、5 年 $70B）疲弱、殖利率結標高於預期;10Y 5.03%→5.10%、11 月中以來最高;Treasuries 當日 fail safe-haven test——不是「大家不怕」、是「政府要賣的債太多」 / A 的拆（四層資產）：code（可偷）→ weights（這次沒丟）→ data（這次沒丟）→ trust（最慢補）;這次只動第一層、但打到的是第四層 / B 的拆（兩種訊號同一天結帳）：排定的法案在今天結帳、沒排定的意外同一天砸、兩種訊號被同時打折兌現;債市是第三層、供給壓過避險 / 回老婆那題：Google 不會倒（程式碼被影印 ≠ 公司消失）、定存碰不到;但新聞一直用「AI 被偷」當頭條、她對「AI 可不可信」的感覺會變——那個才是真正發生的地方 / 父親名言今晚挑「週五收盤手上要乾淨、別把煩惱帶回家過週末」(ep44)、B 改編「年底收盤手上要乾淨、別把今年的煩惱帶進新年」',
      },
    },

    { type: 'enter', character: 'chef', toTile: 'stove' },
    { type: 'wait', duration: 500 },
    { type: 'move', character: 'chef', toTile: 'prep-area' },
    { type: 'wait', duration: 500 },
    { type: 'move', character: 'chef', toTile: 'stove' },
    { type: 'wait', duration: 400 },

    { type: 'enter', character: 'customer-b', toTile: 'entrance' },
    { type: 'move', character: 'chef', toTile: 'counter-center' },
    { type: 'dialogue', character: 'chef', text: 'いらっしゃい、b。欸、好久不見——年の瀬了、商店街燈籠都掛起來了、你今天看起來精神不錯。先生在家輪小孩?那我快手溫一合熱燗給你。' },

    { type: 'move', character: 'customer-b', toTile: 'random-stool' },
    { type: 'sit', character: 'customer-b' },

    { type: 'dialogue', character: 'customer-b', text: '師傅、晚安——先生今天比較早回、我才能偷一個晚上出來。熱燗正好、謝了。年末總算鬆了一口氣、desk 今天下午三點多就陸續有人提早走——明天跟後天美股還開、但都是縮水盤、大家心也不在上面了。' },

    { type: 'dialogue', character: 'chef', text: '欸你來得剛好——我今天又被我老婆考倒了、而且一次兩題。她早上看新聞、頭一題劈頭就問:老公、新聞說有人把 Google 的 AI 程式碼偷走了、Google 會不會倒?第二題:那個「晶片不能賣中國」的法、聽說一月一號生效、我們這種領定存的要不要擔心啊?我兩題都答不出來——這陣子沒看盤、今年年底的事我真的一個都接不住。' },

    { type: 'move', character: 'chef', toTile: 'stove' },
    { type: 'wait', duration: 400 },

    { type: 'dialogue', character: 'customer-b', text: '哈——師傅、你老婆這兩題問得很好、而且她聞到的是今天的「重點味道」:市場昨天晚上收盤、其實這兩件事就擺在同一塊板子上、一起被結帳。我幫你先把全景畫出來:美股昨晚 S&P 500 收 7,393 點、跌 0.3%;Nasdaq 跌 0.6%;Dow 幾乎平盤——不是大事件日、是「兩顆細砂疊在一起」。我平常跟客戶講、怕的不是一顆大石頭、是這種兩顆細砂同一天砸——你分不開、以為是大事件。' },

    { type: 'enter', character: 'customer-a', toTile: 'entrance' },
    { type: 'move', character: 'chef', toTile: 'counter-center' },
    { type: 'dialogue', character: 'chef', text: 'いらっしゃい、a——欸好久不見、你也來了?不是約的吧?太太也在家過節?' },

    { type: 'move', character: 'customer-a', toTile: 'random-stool' },
    { type: 'sit', character: 'customer-a' },

    { type: 'dialogue', character: 'customer-a', text: '師傅、晚、不是約的、剛好。太太在家整理明年要用的東西、放我出來一個鐘頭。b、晚上好——你講到 S&P 7,393 跟 Nasdaq −0.6%、我剛剛滑手機看到的也一樣、而且我注意到一個數字:S&P 500 裡面大概有 58% 的股票昨天是收黑的。這個叫「廣度弱」——指數只跌 0.3% 看起來還好、但快一半股票在跌、意思是賣壓鋪得滿、不是只打到幾家大公司。' },

    { type: 'dialogue', character: 'chef', text: '欸這我懂——就像我這條街雖然平均客流沒差多少、但真正問一間問一間、其實很多店今天都比平常冷清。整體看起來還好、但店店在抱怨。' },

    { type: 'dialogue', character: 'customer-b', text: '對、完全是這個感覺。而且細砂有兩顆、我先講第一顆、因為這顆是你老婆早上看到的那個——Google 被偷程式碼。昨天美股盤後、Alphabet(就是 Google 母公司)向美國的證券管理單位遞了一份「重大事件揭露」、白話就是「我有一件股東應該要知道的事、我必須講」。它講什麼?它講:聖誕夜 12/24 到 12/25、有人用一名員工的憑證、從一個叫「雲端測試環境」的地方、複製了兩個 Gemini 4 model 的程式碼——Google 自己給這兩個 model 取了代號、一個叫 Hydrogen、一個叫 Carbon。FBI 已經介入、Alphabet 股價昨天跌 1.4%。但關鍵——揭露裡面明明白白寫:「沒有權重、沒有客戶資料外流」。' },

    { type: 'dialogue', character: 'chef', text: '等一下——代號我記不住、但「程式碼」「權重」「客戶資料」這幾個詞、我其實分不清。你能用食堂比我聽?' },

    { type: 'move', character: 'chef', toTile: 'stove' },
    { type: 'wait', duration: 400 },

    { type: 'dialogue', character: 'customer-a', text: '這個我接——這一塊剛好是我今年看最多的一塊。師傅、你把一家 AI 公司想成一家湯頭很有名的店、它的「資產」分四層、價錢從便宜到貴:第一層是「食譜」——就是程式碼、寫在紙上、人家影印一份也能照著做。第二層是「訓好的那鍋高湯」——就是 weights、模型的「腦袋」、花了好幾個月、燒掉幾千萬美金電費、才熬出來的那口味道、你光偷食譜不會自己長出來。第三層是「熟客的訂單記錄」——就是用戶資料、哪一個客人喜歡什麼口味、公司最珍貴的「知道誰要什麼」。第四層、最貴也最慢補的——「客人願不願意再踏進門」——叫 trust、信任。這次被偷的是「食譜」、第一層。揭露裡說「沒有權重、沒有客戶資料」、意思是第二跟第三層沒丟。第四層——信任——沒有「被偷」這個動作、但光是宣布這件事、它就會自動掉一塊。' },

    { type: 'sfx', sound: 'chimes' },
    { type: 'wait', duration: 400 },

    { type: 'dialogue', character: 'chef', text: '欸這個我秒懂!就是——我這碗湯的食譜被誰半夜翻牆進來影印走了、重點不是我明天還能不能煮、我一樣煮;重點是整條街從此知道我那口湯用的是雞骨跟豬骨七比三、下一條街就可以跟著開一家。可是真正那鍋熬了兩天的湯、他影印不走、他要重新熬。' },

    { type: 'dialogue', character: 'customer-a', text: '就是這句話——食譜被影印、湯沒被端走。Google 不會倒、公司在、腦袋在、客人資料也在;但從今天起、它要花精力重建兩件事——第一是補一道內部門鎖、告訴投資人「下次不會再被撬」;第二是告訴所有把 AI 嵌進公司營運的大客戶「我的東西還是最安全的」。這第二件、才是昨天股價跌 1.4% 真正在算的那筆帳——不是「食譜值多少」、是「客戶會不會因為這一下、稍微猶豫一下要不要續約」。' },

    { type: 'dialogue', character: 'customer-b', text: '對、所以昨天盤面上有一個有意思的東西——網安公司(就是幫別人把門鎖得更緊的那些公司)當天漲了。市場邏輯很直白:Google 被打破門、意思是其他所有 AI 公司都得多加一道鎖、網安公司的生意會變好。這就是「同一顆細砂、兩邊濺水」——GOOGL 跌、網安漲、對沖完一部分;但指數還是跌、因為 Google 體量大。' },

    { type: 'wait', duration: 400 },

    // ── Second grain: chip export bill ──
    { type: 'move', character: 'chef', toTile: 'counter-center' },
    { type: 'dialogue', character: 'chef', text: '好——第一顆細砂我懂了。那第二顆?就是我老婆問的、晶片不能賣中國那條法?' },

    { type: 'dialogue', character: 'customer-b', text: '對。這一顆、跟第一顆完全不一樣——這一顆早排好了、日曆上三個禮拜前就有。12 月 20 號、美國參議院無異議通過了一條叫 S.6088 的法案——把今年之前幾個版本的提議(一個叫 AI Overwatch、一個叫 Chip Security、一個叫 MATCH)合起來。21 號眾議院、331 票贊成、0 票反對、連一個反對都沒有、兩邊政黨全舉手。意思是這條法案現在只剩總統簽字那一步、但重點——不管總統簽不簽、1 月 1 號會自動生效。核心內容:Nvidia 最先進那一代、叫 Blackwell 的那種晶片、至少 18 個月內不能賣給中國;稍微舊一代的、可以「申請牌照」看情況賣。' },

    { type: 'dialogue', character: 'chef', text: '欸這個聽起來是政府管的事、跟股票為什麼有關?' },

    { type: 'dialogue', character: 'customer-a', text: '因為這幾家公司在美國股市的體量超級大、而且他們賣給中國的生意不小。你想一個開進口食材店的、政府突然公告「下個月起、從那個國家來的某一種魚不能進了」——這家店的毛利表立刻要重寫。Nvidia 是賣晶片的、Micron 是賣記憶體的、Broadcom 是賣網路晶片的、三家都要重算「中國這塊生意會少多少」。昨天盤中、Micron 一度跌了 4%、就是在算這筆。' },

    { type: 'dialogue', character: 'customer-b', text: '但——同一條法案、有另外一群公司昨天漲:做量子運算的 IonQ、昨天漲了 8.39%。為什麼?因為市場在想「如果 Nvidia 這條路卡住了、那個市場的錢總得流去某個地方——量子算力、非中國替代——會接球」。這就是「禁令」永遠有兩面:卡住一邊、另一邊接。所以同一塊板上、有紅有綠、拆得開。' },

    { type: 'dialogue', character: 'chef', text: '欸——所以市場是「這個卡死了、錢去哪」這樣算的?不是「法案出來、全場都跌」這樣算的?' },

    { type: 'dialogue', character: 'customer-a', text: '完全對、而且這一點是很多人搞錯的地方。利空公告出來、一般人以為「所有人都跌」、其實市場在細切——誰直接受傷(Nvidia、Micron)、誰間接受傷(下游的雲端公司)、誰反面受益(替代品、量子、非中國供應鏈)、誰無關(定存、民生、本地銀行)。昨天的盤、就是這種「拆帳」盤——不是大跌、是細切。' },

    { type: 'wait', duration: 400 },

    // ── Third quieter layer: bonds fail safe-haven test ──
    { type: 'move', character: 'chef', toTile: 'counter-center' },
    { type: 'dialogue', character: 'chef', text: '那還有沒有第三件我該知道的?新聞最近太多、我都只看頭條、怕有漏。' },

    { type: 'dialogue', character: 'customer-b', text: '有——而且這一件比較安靜、沒有上頭條、但 desk 上大家這幾天都在看。師傅、你記不記得禮拜一那條新聞、美軍空襲了古巴?' },

    { type: 'dialogue', character: 'chef', text: '記得——而且我老婆看到馬上念了一句「又打仗」、然後把火關小、煮飯的手停了半秒。' },

    { type: 'dialogue', character: 'customer-b', text: '對、你老婆的反應、就是全世界一般人的反應——打仗了、錢要找地方躲。而「躲」的傳統選擇、就是美國公債——因為美國政府不會倒、債券利息會先付、全世界最安全的那張紙。可是昨天發生一件奇怪的事:避險錢沒進去。相反、美國 10 年期公債殖利率、從禮拜一的 5.03%、爬到昨天 5.10%——11 月中以來最高。殖利率上漲、意思是債券價格反而被賣。地緣危機發生、避險資產被賣——這在 desk 上我們叫「safe-haven 失靈」。' },

    { type: 'dialogue', character: 'chef', text: '欸這個反直覺——打仗了、錢不是會躲進保險箱嗎?' },

    { type: 'dialogue', character: 'customer-a', text: '會、但保險箱如果同一天開了另外兩個洞、錢就裝不下了。你聽 b 講下一段——她那邊的拆、我覺得比我平常講的還好。' },

    { type: 'dialogue', character: 'customer-b', text: '謝了 a——拆開其實很簡單:原因不是「大家不怕」、是「政府要賣的債太多、市場吃不下」。禮拜一同一天、美國財政部辦了兩場公債標售——一場 2 年期 690 億美金、一場 5 年期 700 億美金、兩場都「冷清」、意思是買的人不夠多、必須把利息加高才有人要。這就是標準的「供給過剩」:要賣的人太多、想買的人不夠、價格就被壓下來、殖利率反方向往上。即使同一天出了古巴這條、理應進場的避險買盤、也沒抵過「要賣的量太大」這個事實。' },

    { type: 'dialogue', character: 'chef', text: '欸這個我秒懂——就像我這條街如果同一晚有十家店都在清庫存、打五折也沒用、因為街上只有那麼多客人。供貨太多、客人不夠、價錢就垮。' },

    { type: 'dialogue', character: 'customer-b', text: '一模一樣。而且這件事比前面兩顆細砂慢、它不會明天爆、但它的意思是——2027 年利率的「底」、可能沒有大家以為的那麼低、因為債市這邊的賣壓結構性地還沒解。這個不需要你老婆擔心、她的定存碰不到;但如果她在考慮什麼時候解約去買別的、建議就「再等等」、現在不是搶進的時候。' },

    { type: 'wait', duration: 400 },

    // ── Chef's wife questions answered ──
    { type: 'move', character: 'chef', toTile: 'counter-center' },
    { type: 'dialogue', character: 'chef', text: '好——那我回頭、拿這些東西、怎麼回我老婆那兩題?你們兩位當我在念給她聽。' },

    { type: 'dialogue', character: 'customer-a', text: '我先接第一題——Google 會不會倒:不會。被偷的是食譜(程式碼)、不是訓好的湯(模型本身)、也不是客人資料。公司在、腦袋在、客人資料在;Google 得花一段時間重新證明「我的門鎖好了」、股價短期會悶一點、但這不是「公司消失」級的事。你太太那種放在銀行的定存、碰都碰不到。' },

    { type: 'dialogue', character: 'customer-b', text: '我接第二題——晶片不能賣中國那條:直接影響的是三四家科技公司的毛利表、1 月 1 號開始算。你太太的定存、一樣碰不到。但——這裡 a 剛剛講得很對——我要補一句:你太太真正在感覺的、不是定存變少、是她看新聞看久了、對「AI 這東西靠不靠得住」會有一種疲勞。這個疲勞、是這一整年最真實的東西、而不是任何一支股票的 K 棒。你陪她聊的時候、別只講股票、順便問她:她覺得去年到現在、對 AI 的感覺、是更信任還是更懷疑?她的答案、就是這件事真正在發生的地方。' },

    { type: 'dialogue', character: 'chef', text: '欸——這一句我會抄下來。「真正在發生的、不是股價、是她對這東西的感覺。」這個我今晚回家就會念給她聽。' },

    { type: 'wait', duration: 400 },

    // ── Dad's line, year-end spin ──
    { type: 'dialogue', character: 'customer-b', text: '順便——師傅、我爸退休前有一句話、我大學畢業剛進 desk 的時候、他塞給我的:「週五收盤手上要乾淨、別把煩惱帶回家過週末」。我今年、把它改了一個字——年底收盤手上要乾淨、別把今年的煩惱帶進新年。今天是 12 月 30 號、美股再開兩天、31 號是縮水盤、然後就 2027 年了。我這週接下來、不會再開新倉;今晚進門之前、我把手上的東西都清到「可以過年」那個程度——不是說什麼都賣光、是確保「隨便市場明年頭一天怎麼開、我都不會被吵醒」。' },

    { type: 'dialogue', character: 'customer-a', text: '我跟 b 做法接近、但路徑不一樣——我這邊是把今年年底前「必須做的決定」全部做完、不留到明年年初。該減的減、該加的加、該放著的寫下「放著的理由」。然後新年第一週不操作、等市場自己講話。今晚算是我今年最後一次「正經看盤」、明天跟後天就是打掃。' },

    { type: 'dialogue', character: 'chef', text: '欸這個我也要學——我明天、我會把這個禮拜的進貨單再對一次、年底前該付的錢付完、1 號我就休店一天、2 號正常開。你老婆講的那種「手上要乾淨」、我老婆也講過類似的、她退休前最後一天、是把桌上所有雜物都收乾淨、連訂書針的那個盒子都擦過一次才走——她說「位子要讓下一個人、第一天來就能用」。' },

    { type: 'wait', duration: 400 },

    // ── Menu — Wed year-end warm ──
    { type: 'dialogue', character: 'chef', text: '好啦、兩位今晚不趕時間吧?年の瀬、我今晚準備的是走暖的、不重手——先一合熱燗、兩位都有;お通し、給你們一人一碟「紅白なます」、年末常見的、酸酸甜甜開胃、也象徵「過年前把味覺歸零」;主盤、鰤の照り焼き——這一季最旬的那條黃尾魚、照燒帶點甜鹹;副盤、煮大根——冬天的大根、咬下去是湯;ほうれん草のお浸し、清一下嘴;玉子焼き、溫溫的、暖胃用;締めに——我今晚做一個試作版的「年越しそば」的湯底、不是正式那一碗、正式那碗明天 31 號才吃、今天先讓兩位的舌頭對一下、看看我今年熬的湯底、對不對「過年」的氣。' },

    { type: 'dialogue', character: 'customer-a', text: '鰤の照り焼き——冬天就等這個。師傅、你那個「年越しそば」的試作、我真的想嚐、我家明年我也要熬一鍋。' },

    { type: 'dialogue', character: 'customer-b', text: '一樣——加一碗あさりの味噌汁、我要帶那個「暖到胃底」的感覺回家。先生在家顧小孩、回去我還要給他留一點熱湯。' },

    { type: 'dialogue', character: 'chef', text: '好——來、慢慢吃。我老婆今天下午在家做大掃除、剛剛傳訊息說「廚房已擦完、你可以把今年用完的刀具拿回家磨」。我說欸、我今年還沒磨呢、她說「所以今天才叫你帶回家」。你們看——我家老婆就是這種、什麼時間該做什麼事、她比我清楚。' },

    { type: 'sfx', sound: 'chimes' },
    { type: 'wait', duration: 500 },
    { type: 'move', character: 'chef', toTile: 'stove' },

    {
      type: 'narration',
      text: '禮拜三晚上、東京、年の瀬倒數兩天、商店街燈籠已掛起來一半。今晚師傅老婆的兩題——Google 會不會倒、晶片禁令要不要擔心——落在同一塊板子上。昨晚美股的細切:S&P 500 收 7,393.40、跌 0.3%、58% 成分股收黑;Nasdaq 跌 0.6%;Dow 幾乎平盤——是「兩顆細砂疊在一起」、不是大事件。第一顆、沒排定的信任面:Alphabet 盤後向 SEC 揭露聖誕夜 12/24-25 有人用員工憑證從雲端測試環境複製了 Gemini 4 兩個 model(代號 Hydrogen、Carbon)的 code;揭露明寫「無權重、無客戶資料外流」、FBI 介入;GOOGL 跌 1.4%、網安股反漲。A 的拆:AI 公司資產分四層——code(可偷、食譜)→ weights(訓好的湯、這次沒丟)→ data(熟客訂單、這次沒丟)→ trust(願不願意再進門、最慢補);這次只動第一層、但打到的是第四層。第二顆、排定的國策面:S.6088 法案合併 AI Overwatch/Chip Security/MATCH、12/20 參院 unanimous、12/21 眾院 331-0 通過、1/1 自動生效、封死 Nvidia Blackwell 等級晶片對中國出口至少 18 個月;Micron 盤中 −4%、Nvidia/Broadcom 走弱;反面 IonQ 漲 8.39%(量子/非中國替代)。B 的拆:同一條禁令有兩面、卡住一邊另一邊接。第三層更安靜的、債市:禮拜一美軍空襲古巴後本該湧進美債的避險買盤沒出現;加上同日兩場標售(2 年 $69B、5 年 $70B)需求疲弱、殖利率結標高於預期;10 年殖利率從 5.03% 爬到 5.10%、11 月中以來最高;Treasuries 當日 fail 了 safe-haven test——不是「大家不怕」、是「政府要賣的債太多、吃不下」。回老婆那題:Google 不會倒、程式碼被影印 ≠ 公司消失、是信任要重建;晶片禁令直接影響的是幾家科技公司、定存碰不到;但新聞一直用「AI 被偷」當頭條、她那種存銀行的錢不會變少、她自己對「AI 可不可信」的感覺會變——那個才是這件事真正在發生的地方。B 收尾挑了她父親的名言「週五收盤手上要乾淨、別把煩惱帶回家過週末」(ep44)、改了一個字:年底收盤手上要乾淨、別把今年的煩惱帶進新年。A 跟著:今年底前必須做的決定全做完、新年第一週不操作、等市場自己講話。師傅跟著學:進貨單再對一次、1 號休店一天、2 號正常開。年の瀬一桌、兩人各看一面——A 看四層資產清單(code/weights/data/trust)、B 看「排定 vs 沒排定」同一天結帳的雙訊號——都不是同一家公司、不是約的、只是今晚剛好在這條巷子裡。熱燗、紅白なます、鰤の照り焼き、煮大根、ほうれん草のお浸し、玉子焼き、締めに 年越しそば の試作湯底、あさりの味噌汁。巷子外、東京的紅燈籠繼續亮、距離 2027 剩不到 48 小時。',
      duration: 5800,
    },
  ],
};
