// 由 tools/bundle.mjs 自動產生（node tools/parse-script.mjs 會一併更新），請不要手動修改。
(function () {
'use strict';
const __m = {};
// ── story.js ──
__m["story.js"] = (function () {
// 這個檔案由 tools/parse-script.mjs 從 script.md 自動產生，請不要手動修改。
// 產生時間：2026-12-17T10:04:36.213Z
const __default = {
 "title": "明太子之戀Ⅱ",
 "maxScore": 28,
 "minScore": 15,
 "characters": {
  "yurou": {
   "name": "語柔",
   "tall": false,
   "defaultSprite": "yurou_happy",
   "sprites": [
    "yurou_happy",
    "yurou_sparkle",
    "yurou_shy",
    "yurou_shocked",
    "yurou_moved",
    "yurou_determined"
   ]
  },
  "lingling": {
   "name": "鄺玲玲",
   "tall": false,
   "defaultSprite": "lingling_cold",
   "sprites": [
    "lingling_cold",
    "lingling_smile",
    "lingling_gentle",
    "lingling_scheming",
    "lingling_domineering",
    "lingling_shy",
    "lingling_determined",
    "lingling_surprised",
    "lingling_moved"
   ]
  },
  "orm": {
   "name": "Orm",
   "tall": true,
   "defaultSprite": "orm_seductive",
   "sprites": [
    "orm_seductive",
    "orm_smirk",
    "orm_serious",
    "orm_lonely",
    "orm_surprised"
   ]
  },
  "gen": {
   "name": "惡婆婆亘",
   "tall": false,
   "defaultSprite": "gen_haughty",
   "sprites": [
    "gen_haughty",
    "gen_sneer",
    "gen_flirty",
    "gen_shaken",
    "gen_moved",
    "gen_surprised",
    "gen_shy"
   ]
  },
  "aguo": {
   "name": "田阿國",
   "tall": true,
   "defaultSprite": "aguo_bunnysmile",
   "sprites": [
    "aguo_bunnysmile",
    "aguo_service",
    "aguo_flustered",
    "aguo_serious"
   ]
  }
 },
 "cgs": [
  {
   "id": "cg_birthday_gift",
   "title": "壽星的禮物"
  },
  {
   "id": "cg_family",
   "title": "全家福"
  }
 ],
 "ending": {
  "title": "HAPPY END",
  "subtitle": "明太子之戀Ⅱ",
  "bg": "living_room_night",
  "bgm": "ending_theme",
  "eggs": [
   {
    "min": 25,
    "max": 28,
    "t": "line",
    "who": "惡婆婆亘",
    "text": "……那個丫頭的明太子義大利麵，叫她下次也煮一份給我。不要跟玲玲說是我說的。",
    "char": "gen",
    "expr": "害羞",
    "sprite": "gen_shy",
    "cg": "cg_family"
   },
   {
    "min": 20,
    "max": 24,
    "t": "line",
    "who": "鄺玲玲",
    "text": "明年生日，換我帶你去看真的信天翁。",
    "char": "lingling",
    "expr": "微笑",
    "sprite": "lingling_smile",
    "cg": null
   },
   {
    "min": 15,
    "max": 19,
    "t": "narr",
    "who": "語柔",
    "text": "雖然被伯母嚇了一大跳，不過今天最甜的，還是那個統一布丁……跟玲玲。",
    "cg": null
   }
  ]
 },
 "chapters": [
  {
   "id": "ch1",
   "name": "第一幕",
   "title": "生日早晨",
   "pov": "語柔",
   "thumb": {
    "bg": "bedroom_morning",
    "filter": null
   },
   "minBefore": 0,
   "choices": 2,
   "events": [
    {
     "t": "scene",
     "place": "玲玲豪宅．主臥室．假日早晨，陽光從落地窗灑進來",
     "bg": "bedroom_morning",
     "filter": null,
     "bgm": "piano_soft",
     "wake": true
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "……好香。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "奶油、烤麵包，還有一點點鹹鹹的、熟悉的味道。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我抱著信天翁娃娃「明太子」翻了個身，床的另一邊空空的，還留著一點溫度。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "和玲玲在一起，已經半年了。搬進這間大到會迷路的房子，也快三個月了。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "……等一下，現在幾點？"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "啊！九點了！",
     "char": "yurou",
     "expr": "驚嚇",
     "sprite": "yurou_shocked"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "今天是玲玲的生日。我計畫了一整個月，第一步就是比她早起做早餐……結果鬧鐘被她偷偷關掉了！"
    },
    {
     "t": "scene",
     "place": "開放式廚房",
     "bg": "home_kitchen",
     "filter": null,
     "bgm": "guitar_light"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我睡眼惺忪地走進廚房，然後愣在門口。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "玲玲背對著我站在流理台前，穿著一件白襯衫，袖子捲到手肘。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她轉過身來。襯衫領口開了兩三顆扣子，鎖骨在晨光裡白得發亮。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "……這是什麼犯規的畫面。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "醒了？剛好，蛋快好了。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "今天明明是你生日，怎麼是你做早餐啦……",
     "char": "yurou",
     "expr": "害羞",
     "sprite": "yurou_shy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "我說過，以後的每一個早晨都要給你。生日也一樣。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "盤子上是滿福堡，夾著切開的醣心水煮蛋，淋滿明太子醬。和聖誕樹下她說過的一模一樣。"
    },
    {
     "t": "choice",
     "n": 1,
     "tag": null,
     "q": "看著玲玲準備的早餐，你會？",
     "options": [
      {
       "key": "A",
       "text": "從背後緊緊抱住她：「謝謝你，玲玲，我好喜歡你。」",
       "score": 2,
       "start": 18
      },
      {
       "key": "B",
       "text": "衝過去盯著盤子：「蛋黃是流心的！你怎麼做到的！」",
       "score": 1,
       "start": 21
      }
     ],
     "merge": 23
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我把臉貼在她背上，襯衫上有洗衣精和奶油的味道。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……一早就這樣，我會捨不得讓你吃早餐。",
     "char": "lingling",
     "expr": "害羞",
     "sprite": "lingling_shy"
    },
    {
     "t": "goto",
     "to": 23
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "滾水下鍋，六分半，立刻泡冰水。我練了一個禮拜。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "一個禮拜！你是天才吧！",
     "char": "yurou",
     "expr": "發亮",
     "sprite": "yurou_sparkle"
    },
    {
     "t": "merge",
     "n": 1,
     "closePhone": false
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我最後還是從正面抱住了她，用力地。"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "生日快樂，玲玲！謝謝你的早餐！",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "嗯。有你在，就很快樂了。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我們面對面坐在餐桌前。一口咬下去，蛋黃和明太子醬在嘴裡融成一片。"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "嗚……好好吃……舌尖在跳舞……",
     "char": "yurou",
     "expr": "發亮",
     "sprite": "yurou_sparkle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "你每次都這樣說。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她撐著下巴看我吃，自己的那份幾乎沒動。"
    },
    {
     "t": "choice",
     "n": 2,
     "tag": null,
     "q": "發現玲玲一直在看你吃，你會？",
     "options": [
      {
       "key": "A",
       "text": "叉起一口送到她嘴邊：「壽星要先吃，啊——」",
       "score": 2,
       "start": 32
      },
      {
       "key": "B",
       "text": "害羞地遮住臉：「不要一直看啦，我會吃不下！」",
       "score": 1,
       "start": 36
      }
     ],
     "merge": 38
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……",
     "char": "lingling",
     "expr": "驚訝",
     "sprite": "lingling_surprised",
     "hop": true
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她猶豫了一秒，還是張嘴吃了。耳朵慢慢變紅。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……比我自己吃的好吃。",
     "char": "lingling",
     "expr": "害羞",
     "sprite": "lingling_shy"
    },
    {
     "t": "goto",
     "to": 38
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "你從來沒有吃不下過。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "……這倒是。",
     "char": "yurou",
     "expr": "害羞",
     "sprite": "yurou_shy"
    },
    {
     "t": "merge",
     "n": 2,
     "closePhone": false
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "今天我放了一整天假，手機也關靜音了。",
     "char": "lingling"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "今天的鄺玲玲，只屬於你。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "那我要帶壽星去約會！行程我早就排好了！",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    }
   ]
  },
  {
   "id": "ch2",
   "name": "第二幕",
   "title": "生日約會",
   "pov": "語柔",
   "thumb": {
    "bg": "aquarium",
    "filter": null
   },
   "minBefore": 2,
   "choices": 2,
   "events": [
    {
     "t": "scene",
     "place": "海洋館．上午，藍色光影在地上搖晃",
     "bg": "aquarium",
     "filter": null,
     "bgm": "bells_aquarium"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "今天的行程，是我偷偷排了一個月的「玲玲生日特別企劃」。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "第一站，海洋館。因為玲玲說過，她小時候一次都沒來過。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……人好多。",
     "char": "lingling",
     "expr": "冷淡",
     "sprite": "lingling_cold"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "假日嘛！來，手給我。",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我伸出手，她很自然地扣上來，十指緊扣。半年了，她還是只對我這樣。"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "玲玲你看！那邊有一整面牆的鮭魚！",
     "char": "yurou",
     "expr": "發亮",
     "sprite": "yurou_sparkle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "你看魚的表情，跟看菜單一樣。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "哪、哪有！我是在欣賞！",
     "char": "yurou",
     "expr": "害羞",
     "sprite": "yurou_shy"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "走到海鳥館的時候，玲玲突然停下腳步。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……信天翁。",
     "char": "lingling",
     "expr": "驚訝",
     "sprite": "lingling_surprised",
     "hop": true
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "玻璃後面，一隻真正的信天翁正張開長長的翅膀。跟家裡那隻「明太子」好像。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "原來真的長這樣。比娃娃還呆。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "choice",
     "n": 3,
     "tag": null,
     "q": "要怎麼跟玲玲說？",
     "options": [
      {
       "key": "A",
       "text": "「回家要跟明太子說，我們見到它的親戚了！」",
       "score": 1,
       "start": 14
      },
      {
       "key": "B",
       "text": "靠在她肩上：「去年聖誕節的事，我每天都會想起來。」",
       "score": 2,
       "start": 18
      }
     ],
     "merge": 20
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "它會吃醋。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "那今天晚上讓它睡中間！",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……不行。",
     "char": "lingling",
     "expr": "冷淡",
     "sprite": "lingling_cold"
    },
    {
     "t": "goto",
     "to": 20
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……我也是。",
     "char": "lingling",
     "expr": "害羞",
     "sprite": "lingling_shy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "那天是我人生中，最幸運的一天。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "merge",
     "n": 3,
     "closePhone": false
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我們在信天翁前面拍了一張合照。玲玲在照片裡，笑得像個孩子。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "……那時候，我好像瞄到人群裡有個戴墨鏡的男人，鏡頭對著我們。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "大概是在拍魚吧。我沒有多想。"
    },
    {
     "t": "scene",
     "place": "港邊魚市場．中午",
     "bg": "harbor_market",
     "filter": null,
     "bgm": "market_bustle"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "第二站，是我的主場——港邊魚市場！"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "明太子飯糰！明太子烤魷魚！明太子可樂餅！這裡是天堂吧！",
     "char": "yurou",
     "expr": "發亮",
     "sprite": "yurou_sparkle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "你每次都說哪裡是天堂。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我們手上拿滿了小吃，坐在港邊的長椅上。海風吹得她的長髮亂飛。"
    },
    {
     "t": "line",
     "who": "攤販阿姨",
     "text": "哎唷，兩個小姐感情這麼好喔？是姊妹嗎？"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我愣了一下。這種問題，我們以前被問過好幾次。"
    },
    {
     "t": "choice",
     "n": 4,
     "tag": null,
     "q": "要怎麼回答阿姨？",
     "options": [
      {
       "key": "A",
       "text": "大方地挽住玲玲：「不是喔，她是我女朋友！」",
       "score": 2,
       "start": 32
      },
      {
       "key": "B",
       "text": "看向玲玲，等她回答",
       "score": 1,
       "start": 36
      }
     ],
     "merge": 39
    },
    {
     "t": "line",
     "who": "攤販阿姨",
     "text": "哎呀！那阿姨送你們一支烤魷魚，祝你們長長久久！"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……謝謝阿姨。",
     "char": "lingling",
     "expr": "害羞",
     "sprite": "lingling_shy"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "玲玲握著我的手，握得好緊。"
    },
    {
     "t": "goto",
     "to": 39
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "她是我女朋友。",
     "char": "lingling",
     "expr": "堅定",
     "sprite": "lingling_determined"
    },
    {
     "t": "line",
     "who": "攤販阿姨",
     "text": "哎呀！那阿姨送你們一支烤魷魚！"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她說得一點都不猶豫。我的心臟又漏跳了一拍。"
    },
    {
     "t": "merge",
     "n": 4,
     "closePhone": false
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "玲玲，下午去看電影，然後就是重頭戲了！",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "重頭戲？",
     "char": "lingling"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "晚餐！我訂了你最喜歡的那間法式餐廳！",
     "char": "yurou",
     "expr": "發亮",
     "sprite": "yurou_sparkle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……你什麼時候變得這麼會。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "跟你學的呀！",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    }
   ]
  },
  {
   "id": "ch3",
   "name": "第三幕",
   "title": "高級餐廳慶生",
   "pov": "語柔",
   "thumb": {
    "bg": "french_restaurant",
    "filter": null
   },
   "minBefore": 4,
   "choices": 2,
   "events": [
    {
     "t": "scene",
     "place": "高樓法式餐廳．傍晚，落地窗外是整片夕陽與城市燈火",
     "bg": "french_restaurant",
     "filter": null,
     "bgm": "violin_dinner"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "這間餐廳，我存了三個月的錢才訂到窗邊的位子。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "玲玲換上了一件黑色洋裝，頭髮挽起來，露出細細的後頸。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "……每次看到她認真打扮，我都會緊張到忘記怎麼走路。"
    },
    {
     "t": "line",
     "who": "侍酒師",
     "text": "鄺小姐，好久不見。今天也是談公事嗎？"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "不是。今天是私事。",
     "char": "lingling",
     "expr": "冷淡",
     "sprite": "lingling_cold"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "很重要的私事。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她看著我說這句話。侍酒師識相地退下了。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "前菜是明太子奶油干貝。我發誓，我沒有特別交代，是主廚自己推薦的。"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "玲玲！連法國料理都有明太子！這是命運吧！",
     "char": "yurou",
     "expr": "發亮",
     "sprite": "yurou_sparkle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "是你訂位的時候，在備註寫了『壽星超愛明太子』吧。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "……被發現了。",
     "char": "yurou",
     "expr": "害羞",
     "sprite": "yurou_shy"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "甜點時間，燈光暗了下來。服務生推來一個小蛋糕，上面插著一根蠟燭。"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "玲玲，生日快樂！快許願！",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她閉上眼睛，認真地許了很久的願。燭光映在她臉上，好溫柔。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "然後，輪到我的禮物了。"
    },
    {
     "t": "choice",
     "n": 5,
     "tag": null,
     "q": "要怎麼把禮物交給玲玲？",
     "options": [
      {
       "key": "A",
       "text": "拿出親手織的灰色圍巾，直接幫她圍上",
       "score": 2,
       "start": 17
      },
      {
       "key": "B",
       "text": "拿出一對刻著信天翁的情侶手鍊，把其中一條放進她手心",
       "score": 1,
       "start": 21
      }
     ],
     "merge": 24
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "織了兩個月……中間拆掉重來三次，有一邊有點歪。",
     "char": "yurou",
     "expr": "害羞",
     "sprite": "yurou_shy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……很暖。",
     "char": "lingling",
     "expr": "感動",
     "sprite": "lingling_moved"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "我最喜歡歪掉的那邊。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "goto",
     "to": 24
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "信天翁？",
     "char": "lingling",
     "expr": "驚訝",
     "sprite": "lingling_surprised",
     "hop": true
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "聽說信天翁一輩子只認定一個伴侶喔！",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……那很適合我。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "merge",
     "n": 5,
     "closePhone": false
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "語柔，你知道我剛剛許了什麼願嗎？",
     "char": "lingling"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "許願說出來就不靈了啦！",
     "char": "yurou"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "那我不說。我用做的。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她舉起酒杯，看著我。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "三十一年來，我第一次覺得生日是值得慶祝的日子。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "因為今年，有你在。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "choice",
     "n": 6,
     "tag": null,
     "q": "要怎麼回應她的乾杯？",
     "options": [
      {
       "key": "A",
       "text": "輕輕碰杯：「以後每一年，我都會在。」",
       "score": 2,
       "start": 32
      },
      {
       "key": "B",
       "text": "眼眶一紅：「你、你不要突然說這種話啦，我妝會花掉……」",
       "score": 1,
       "start": 36
      }
     ],
     "merge": 38
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……說好了。不准反悔。",
     "char": "lingling",
     "expr": "害羞",
     "sprite": "lingling_shy"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "勾手指！",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "高級法式餐廳裡，兩個大人認真地打了勾勾。"
    },
    {
     "t": "goto",
     "to": 38
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "花了也很可愛。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "笨蛋！",
     "char": "yurou",
     "expr": "害羞",
     "sprite": "yurou_shy"
    },
    {
     "t": "merge",
     "n": 6,
     "closePhone": false
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "走出餐廳時，夜風有點冷。玲玲把我的手放進她的大衣口袋裡。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "……街角停著一台黑色轎車。車窗降下了一半，好像有人在看我們。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我眨了眨眼，車窗又升了上去，車子開走了。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "怎麼了？",
     "char": "lingling"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "沒事！回家吧！",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "嗯。回家。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我沒有注意到，她說「回家」的時候，眼神變得有點不一樣。"
    }
   ]
  },
  {
   "id": "ch4",
   "name": "第四幕",
   "title": "腹黑反差的夜晚",
   "pov": "語柔",
   "thumb": {
    "bg": "living_room_night",
    "filter": null
   },
   "minBefore": 6,
   "choices": 1,
   "events": [
    {
     "t": "scene",
     "place": "玲玲豪宅．客廳．夜，只開著一盞落地燈",
     "bg": "living_room_night",
     "filter": null,
     "bgm": "cello_night"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "門一關上，屋子裡安靜得只剩下我們的呼吸聲。"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "今天好好玩喔！玲玲，生日過得開心嗎？",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "很開心。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她慢慢解開圍巾，掛好大衣，然後轉過身。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "不過，還差一個禮物。",
     "char": "lingling",
     "expr": "腹黑",
     "sprite": "lingling_scheming"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "欸？禮物不是給過了……",
     "char": "yurou",
     "expr": "驚嚇",
     "sprite": "yurou_shocked"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她一步一步走過來。我一步一步往後退，直到小腿撞上沙發。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "下一秒，天旋地轉。我整個人陷進沙發裡，她撐在我上方，長髮垂下來，像一道簾子把世界隔開。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "今天一整天，牽著我的手到處跑的你，好可愛。",
     "char": "lingling",
     "expr": "腹黑",
     "sprite": "lingling_scheming"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "我忍了很久。",
     "char": "lingling",
     "expr": "腹黑",
     "sprite": "lingling_scheming"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "……這是誰？那個在海洋館看信天翁看到發呆的玲玲，去哪裡了？"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她的眼神變得深沉，嘴角勾著一個我從沒見過的笑。像一隻終於等到獵物的狼。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "壽星最大，對吧？",
     "char": "lingling",
     "expr": "腹黑",
     "sprite": "lingling_scheming"
    },
    {
     "t": "choice",
     "n": 7,
     "tag": null,
     "q": "被玲玲壓在沙發上，你會？",
     "options": [
      {
       "key": "A",
       "text": "伸手勾住她的脖子：「……那壽星想要什麼？」",
       "score": 2,
       "start": 15
      },
      {
       "key": "B",
       "text": "用手遮住發燙的臉：「玲玲……你、你怎麼跟平常不一樣……」",
       "score": 1,
       "start": 20
      }
     ],
     "merge": 23
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……",
     "char": "lingling",
     "expr": "驚訝",
     "sprite": "lingling_surprised",
     "hop": true
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "你知道自己在說什麼嗎？",
     "char": "lingling",
     "expr": "腹黑",
     "sprite": "lingling_scheming"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "知、知道啦……",
     "char": "yurou",
     "expr": "害羞",
     "sprite": "yurou_shy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "很好。那就不准喊停。",
     "char": "lingling",
     "expr": "腹黑",
     "sprite": "lingling_scheming"
    },
    {
     "t": "goto",
     "to": 23
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "平常是給外人看的。",
     "char": "lingling",
     "expr": "腹黑",
     "sprite": "lingling_scheming"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她輕輕拉開我的手，扣在沙發上，十指交纏。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "這個樣子，只有你看得到。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "merge",
     "n": 7,
     "closePhone": false
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她低下頭，吻落在我的額頭、眼角、鼻尖，最後停在唇上。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "那個吻跟聖誕樹下的不一樣。不再小心翼翼，而是又深又長，像要把我整個人吞下去。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "白襯衫的扣子不知道什麼時候又少了一顆。我的指尖碰到她的鎖骨，燙得像要燒起來。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "語柔。",
     "char": "lingling",
     "expr": "腹黑",
     "sprite": "lingling_scheming"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "生日快樂……是我該跟自己說的。因為我有你。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她在我耳邊輕輕笑了一聲，把我抱起來，往臥室走去。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "信天翁「明太子」被留在沙發上，豆豆眼呆呆地看著天花板。"
    },
    {
     "t": "effect",
     "kind": "fadeBlack",
     "lamp": true,
     "bgmFade": true,
     "raw": "畫面淡黑｜落地燈熄滅的音效｜BGM 淡出"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "那一夜很長。長到我記不清楚，是誰先說了「我愛你」。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "只記得最後，她把我圈在懷裡，下巴抵著我的頭頂，小聲地說——"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "明天早上，還是我做早餐。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "effect",
     "kind": "cg",
     "cg": "cg_birthday_gift",
     "title": "壽星的禮物",
     "raw": "CG 解鎖：「壽星的禮物」（被窩裡相擁的背影，窗外月光）"
    }
   ]
  },
  {
   "id": "ch5",
   "name": "第五幕",
   "title": "秘書 Orm 的警告",
   "pov": "玲玲",
   "thumb": {
    "bg": "office",
    "filter": null
   },
   "minBefore": 7,
   "choices": 2,
   "events": [
    {
     "t": "pov",
     "raw": "全黑轉場，畫面中央浮現「鄺玲玲」",
     "name": "鄺玲玲",
     "mode": "full"
    },
    {
     "t": "scene",
     "place": "鄺氏集團總部．總經理辦公室．週一早晨",
     "bg": "office",
     "filter": null,
     "bgm": "strings_tense"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "週一。九點整。"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "出門前，語柔抱著「明太子」縮在被窩裡，迷迷糊糊地跟我說「路上小心」。"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "我在門口站了整整一分鐘，才捨得關上門。"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "……然後，我又變回了大家口中的「冰山總經理」。"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "早安，總經理。",
     "char": "orm",
     "expr": "魅惑",
     "sprite": "orm_seductive"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "Orm 推門進來，高跟鞋敲在地板上，一步一步，不急不徐。"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "貼身的黑色窄裙，酒紅色的唇。她從小就是這樣，走到哪裡都有人回頭。"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "昨天放假，總經理過得很開心吧？",
     "char": "orm",
     "expr": "魅惑",
     "sprite": "orm_seductive"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "頸側那裡……沒遮好喔。",
     "char": "orm",
     "expr": "淺笑",
     "sprite": "orm_smirk"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "她傾身過來，指尖若有似無地擦過我的領口，香水味濃得讓人發暈。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "Orm。手。",
     "char": "lingling",
     "expr": "冷淡",
     "sprite": "lingling_cold"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "好嘛，總經理還是一樣不解風情。",
     "char": "orm",
     "expr": "淺笑",
     "sprite": "orm_smirk"
    },
    {
     "t": "effect",
     "kind": "phoneBuzz",
     "raw": "手機震動｜畫面切成聊天介面"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "口袋裡的手機震了一下。是語柔。"
    },
    {
     "t": "choice",
     "n": 8,
     "tag": "語柔的訊息",
     "q": "要傳什麼給玲玲？",
     "options": [
      {
       "key": "A",
       "text": "📱「玲玲上班加油！今天早餐的滿福堡我吃光光了，明太子醬也舔乾淨了！」",
       "score": 1,
       "start": 17,
       "msg": "玲玲上班加油！今天早餐的滿福堡我吃光光了，明太子醬也舔乾淨了！"
      },
      {
       "key": "B",
       "text": "📱「醒來發現你不在，枕頭都是你的味道。好想你。」附一張抱著明太子的自拍",
       "score": 2,
       "start": 21,
       "msg": "醒來發現你不在，枕頭都是你的味道。好想你。",
       "attach": "附一張抱著明太子的自拍"
      }
     ],
     "merge": 24
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "舔乾淨了。我可以想像她的樣子。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "總經理……你剛剛笑了？",
     "char": "orm",
     "expr": "驚訝",
     "sprite": "orm_surprised",
     "hop": true
    },
    {
     "t": "goto",
     "to": 24
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "照片裡的她頭髮亂翹，眼睛還沒睜開，抱著那隻呆鳥。"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "我把照片設成了桌布。"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "……總經理，你的耳朵紅了。",
     "char": "orm",
     "expr": "驚訝",
     "sprite": "orm_surprised",
     "hop": true
    },
    {
     "t": "merge",
     "n": 8,
     "closePhone": true
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "是語柔小姐吧。",
     "char": "orm",
     "expr": "落寞",
     "sprite": "orm_lonely"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "我抬起頭。我從來沒有在公司提過語柔的名字。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "你怎麼知道？",
     "char": "lingling",
     "expr": "冷淡",
     "sprite": "lingling_cold"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "玲玲。",
     "char": "orm",
     "expr": "認真",
     "sprite": "orm_serious"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "她不叫我總經理了。上一次她這樣叫我，是我們還在念高中的時候。"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "伯母都看到了。海洋館、魚市場、法式餐廳……連你們十指緊扣的照片，都放在她桌上。",
     "char": "orm",
     "expr": "認真",
     "sprite": "orm_serious"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "她要我轉告你——跟那個女孩分手。鄺家的繼承人，不能跟一個『門不當戶不對』的人在一起。",
     "char": "orm",
     "expr": "認真",
     "sprite": "orm_serious"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "我媽憑什麼——",
     "char": "lingling",
     "expr": "霸氣",
     "sprite": "lingling_domineering"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "還有一件事，我必須跟你坦白。",
     "char": "orm",
     "expr": "落寞",
     "sprite": "orm_lonely"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "我會當你的秘書，是伯母安排的。她要我待在你身邊，向她報告你的一舉一動。",
     "char": "orm",
     "expr": "落寞",
     "sprite": "orm_lonely"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "……十年的青梅竹馬。三年的秘書。原來一直是這樣。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "那你為什麼現在要告訴我？",
     "char": "lingling",
     "expr": "冷淡",
     "sprite": "lingling_cold"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "因為我原本以為，只要待在你身邊夠久，總有一天你會回頭看我。",
     "char": "orm",
     "expr": "淺笑",
     "sprite": "orm_smirk"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "可是你看那張照片的表情……是我認識你二十年，從來沒見過的。",
     "char": "orm",
     "expr": "落寞",
     "sprite": "orm_lonely"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "手機又震了一下。"
    },
    {
     "t": "choice",
     "n": 9,
     "tag": "語柔的訊息",
     "q": "要傳什麼給玲玲？",
     "options": [
      {
       "key": "A",
       "text": "📱「晚上想吃什麼？我來煮！雖然只會明太子義大利麵……」",
       "score": 1,
       "start": 41,
       "msg": "晚上想吃什麼？我來煮！雖然只會明太子義大利麵……"
      },
      {
       "key": "B",
       "text": "📱「玲玲，不管今天發生什麼事，你都要記得，我在家等你喔。」",
       "score": 2,
       "start": 44,
       "msg": "玲玲，不管今天發生什麼事，你都要記得，我在家等你喔。"
      }
     ],
     "merge": 46
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "只會明太子義大利麵。可是每一次，都好吃得讓我想哭。"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "我想回家。現在就想。"
    },
    {
     "t": "goto",
     "to": 46
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "……她不可能知道。可是這句話，就像她一直站在我身後。"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "原本緊繃的心情，好像舒緩了一些。"
    },
    {
     "t": "merge",
     "n": 9,
     "closePhone": true
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "Orm，謝謝你告訴我。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "可是對不起。我這輩子能回頭看的人，只有一個。",
     "char": "lingling",
     "expr": "堅定",
     "sprite": "lingling_determined"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "……我知道。我早就知道了。",
     "char": "orm",
     "expr": "落寞",
     "sprite": "orm_lonely"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "伯母今晚約你在『蒼月』吃飯。七點。她說，你一個人來。",
     "char": "orm",
     "expr": "淺笑",
     "sprite": "orm_smirk"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "玲玲，這次我不會跟她報告了。",
     "char": "orm",
     "expr": "認真",
     "sprite": "orm_serious"
    },
    {
     "t": "line",
     "who": "Orm",
     "text": "要是被欺負了，回來我請你喝一杯。……記得帶上你家那位。",
     "char": "orm",
     "expr": "魅惑",
     "sprite": "orm_seductive"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "她轉身離開，高跟鞋的聲音比進來時慢了一點。"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "我看著手機桌布上的語柔，深深吸了一口氣。"
    }
   ]
  },
  {
   "id": "ch6",
   "name": "第六幕",
   "title": "惡婆婆亘的鴻門宴",
   "pov": "玲玲",
   "thumb": {
    "bg": "sougetsu_room",
    "filter": null
   },
   "minBefore": 9,
   "choices": 2,
   "events": [
    {
     "t": "scene",
     "place": "高級割烹「蒼月」．包廂．晚上七點",
     "bg": "sougetsu_room",
     "filter": null,
     "bgm": "shamisen_tense"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "推開包廂紙門，我媽已經坐在主位上了。"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "一身酒紅色旗袍，珍珠項鍊，頭髮梳得一絲不苟。鄺家的女主人，鄺亘。"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "你遲到了兩分鐘。",
     "char": "gen",
     "expr": "高傲",
     "sprite": "gen_haughty"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "塞車。",
     "char": "lingling",
     "expr": "冷淡",
     "sprite": "lingling_cold"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "是捨不得出門吧？家裡有人等著呢。",
     "char": "gen",
     "expr": "冷笑",
     "sprite": "gen_sneer"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "……開場就打直球。不愧是我媽。"
    },
    {
     "t": "line",
     "who": "田阿國",
     "text": "亘姐～晚安！今天也好漂亮喔！",
     "char": "aguo",
     "expr": "兔牙笑",
     "sprite": "aguo_bunnysmile"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "一個黑髮的年輕服務生端著前菜進來，笑起來露出兩顆兔牙，捲起的袖口下是結實的手臂和一截刺青。"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "哎唷～阿國～還是你嘴最甜！來，坐姐姐旁邊陪姐姐聊兩句嘛～",
     "char": "gen",
     "expr": "花痴",
     "sprite": "gen_flirty"
    },
    {
     "t": "line",
     "who": "田阿國",
     "text": "亘、亘姐，我在上班啦……",
     "char": "aguo",
     "expr": "困擾",
     "sprite": "aguo_flustered"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "上班有什麼關係，姐姐跟你們老闆熟得很。你這手臂最近又練粗了吧？讓姐姐捏捏看～",
     "char": "gen",
     "expr": "花痴",
     "sprite": "gen_flirty"
    },
    {
     "t": "line",
     "who": "田阿國",
     "text": "哈、哈哈……亘姐，您的前菜，明太子山藥泥！我先退下囉！",
     "char": "aguo",
     "expr": "營業笑容",
     "sprite": "aguo_service"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "他逃也似地退出去，嘴裡還哼著歌。……我媽每次來這裡，都只點他服務。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "媽，你叫我來，是要看你調戲服務生？",
     "char": "lingling",
     "expr": "冷淡",
     "sprite": "lingling_cold"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "少給我轉移話題。",
     "char": "gen",
     "expr": "高傲",
     "sprite": "gen_haughty"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "她從包包裡拿出一疊照片，一張一張攤在桌上。"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "海洋館的信天翁前。港邊的長椅。法式餐廳的窗邊。每一張，我都在笑。"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "我養你三十一年，從來沒看過你笑成這樣。真是好笑。",
     "char": "gen",
     "expr": "冷笑",
     "sprite": "gen_sneer"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "那個女孩子，普通家庭，普通上班族，連一瓶像樣的紅酒都不會挑。",
     "char": "gen",
     "expr": "高傲",
     "sprite": "gen_haughty"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "你是鄺氏集團的總經理，將來要接整個家族。你要的是能幫你的人，不是一個只會吃的小丫頭。",
     "char": "gen",
     "expr": "高傲",
     "sprite": "gen_haughty"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "門不當，戶不對。玩玩可以，趁早分手。",
     "char": "gen",
     "expr": "高傲",
     "sprite": "gen_haughty"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "我握緊了桌下的拳頭。"
    },
    {
     "t": "pov",
     "raw": "短暫轉場，畫面角落浮現「語柔」",
     "name": "語柔",
     "mode": "short"
    },
    {
     "t": "scene",
     "place": "玲玲豪宅．廚房．同一時間",
     "bg": "home_kitchen",
     "filter": "night",
     "bgm": "guitar_light"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "玲玲傳訊息說，今天要和媽媽吃飯，會晚點回家。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她只打了這一行字。可是我看得出來，她很緊張。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "明太子抱在懷裡，我在廚房轉了三圈。"
    },
    {
     "t": "choice",
     "n": 10,
     "tag": "語柔插曲",
     "q": "要為晚歸的玲玲準備什麼？",
     "options": [
      {
       "key": "A",
       "text": "煮一鍋明太子義大利麵，留一盞燈等她",
       "score": 1,
       "start": 29
      },
      {
       "key": "B",
       "text": "寫一張卡片，貼在她明天要穿的白襯衫口袋裡",
       "score": 2,
       "start": 32
      }
     ],
     "merge": 35
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我把麵煮好，蓋上保鮮膜，在玄關留了一盞小燈。"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "這樣她一開門，就知道有人在等她了！",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "goto",
     "to": 35
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我想了很久，最後只寫了一句話。"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "『不管別人怎麼說，你都是我最驕傲的玲玲。』……好肉麻喔。",
     "char": "yurou",
     "expr": "害羞",
     "sprite": "yurou_shy"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "可是，是真心話。",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "merge",
     "n": 10,
     "closePhone": false
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "做完之後，我還是有點不放心，拿起手機，傳了一則訊息。"
    },
    {
     "t": "pov",
     "raw": "轉回「鄺玲玲」",
     "name": "鄺玲玲",
     "mode": "return"
    },
    {
     "t": "scene",
     "place": "蒼月．包廂",
     "bg": "sougetsu_room",
     "filter": null,
     "bgm": "shamisen_tense"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "下個月，林氏集團的二公子回國。我已經幫你安排好了——",
     "char": "gen",
     "expr": "高傲",
     "sprite": "gen_haughty"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "桌下的手機亮了一下。"
    },
    {
     "t": "choice",
     "n": 11,
     "tag": "語柔的訊息",
     "q": "要傳什麼給正在吃飯的玲玲？",
     "options": [
      {
       "key": "A",
       "text": "📱「玲玲，記得多吃一點喔！不要只顧著聽媽媽說話！」",
       "score": 1,
       "start": 42,
       "msg": "玲玲，記得多吃一點喔！不要只顧著聽媽媽說話！"
      },
      {
       "key": "B",
       "text": "📱「我不知道你媽媽會說什麼，但我想讓你知道：我會一直站在你這邊。」",
       "score": 2,
       "start": 45,
       "msg": "我不知道你媽媽會說什麼，但我想讓你知道：我會一直站在你這邊。"
      }
     ],
     "merge": 47
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "……她連這種時候，都在擔心我有沒有吃飽。"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "我夾起一口明太子山藥泥。是今晚第一次覺得東西有味道。"
    },
    {
     "t": "goto",
     "to": 47
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "螢幕的光映在我的手背上。"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "我一個人坐在這裡，可是我不是一個人。"
    },
    {
     "t": "merge",
     "n": 11,
     "closePhone": true
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "鄺玲玲！我在跟你說話，你在看什麼手機？",
     "char": "gen",
     "expr": "高傲",
     "sprite": "gen_haughty"
    },
    {
     "t": "line",
     "who": "田阿國",
     "text": "亘、亘姐，您的清酒——",
     "char": "aguo",
     "expr": "營業笑容",
     "sprite": "aguo_service"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "阿國乖～放著就好～晚點姐姐請你吃宵夜喔～",
     "char": "gen",
     "expr": "花痴",
     "sprite": "gen_flirty"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "……玲玲，把手機給我。",
     "char": "gen",
     "expr": "高傲",
     "sprite": "gen_haughty"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "她把手伸到我面前。那雙手，我從小牽到大，也從小怕到大。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "媽。在你看之前，我有話要說。",
     "char": "lingling",
     "expr": "堅定",
     "sprite": "lingling_determined"
    }
   ]
  },
  {
   "id": "ch7",
   "name": "第七幕",
   "title": "用愛感化",
   "pov": "玲玲",
   "thumb": {
    "bg": "sougetsu_room",
    "filter": null
   },
   "minBefore": 11,
   "choices": 2,
   "events": [
    {
     "t": "scene",
     "place": "蒼月．包廂",
     "bg": "sougetsu_room",
     "filter": null,
     "bgm": "piano_solo_sad"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "媽，你說她只會吃。對，她很會吃。",
     "char": "lingling",
     "expr": "堅定",
     "sprite": "lingling_determined"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "可是她吃東西的樣子，讓我第一次覺得，坐在餐桌前不是在開會。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "我從小吃的每一頓飯，都在聽你說『坐直』、『不要笑出聲』、『鄺家的人要有鄺家的樣子』。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "她教會我，吃飯可以笑，可以沾到嘴角，可以搶最後一個干貝。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "所以呢？你要為了一個會搶干貝的女孩，把整個家族丟掉？",
     "char": "gen",
     "expr": "冷笑",
     "sprite": "gen_sneer"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "我沒有要丟掉任何東西。公司我會顧好，家族我會扛。",
     "char": "lingling",
     "expr": "堅定",
     "sprite": "lingling_determined"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "我只是不會再把她藏起來。",
     "char": "lingling",
     "expr": "堅定",
     "sprite": "lingling_determined"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "說得好聽。愛情能當飯吃？",
     "char": "gen",
     "expr": "高傲",
     "sprite": "gen_haughty"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "她一把抽走我桌上的手機，螢幕還亮著語柔的訊息。"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "好啊。那我倒要聽聽，那個小丫頭有多大本事。",
     "char": "gen",
     "expr": "冷笑",
     "sprite": "gen_sneer"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "她按下通話鍵，開了擴音，把手機放在桌子中央。"
    },
    {
     "t": "pov",
     "raw": "畫面分割：左半邊蒼月包廂，右半邊豪宅客廳的語柔",
     "name": null,
     "mode": "split"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "玲玲？你吃完了嗎？",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "我是她媽媽。",
     "char": "gen",
     "expr": "高傲",
     "sprite": "gen_haughty"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "欸？！伯、伯母好！",
     "char": "yurou",
     "expr": "驚嚇",
     "sprite": "yurou_shocked"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "我直說了。你們不適合。你配不上我女兒，也幫不了她。你要是真的為她好，就自己離開。",
     "char": "gen",
     "expr": "高傲",
     "sprite": "gen_haughty"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "……電話那頭好安靜。我可以聽見玲玲的呼吸聲。"
    },
    {
     "t": "choice",
     "n": 12,
     "tag": "語柔的回答",
     "q": "要怎麼回答伯母？",
     "options": [
      {
       "key": "A",
       "text": "「伯母說得對，我不是千金小姐，也不懂公司的事。可是我會努力學。」",
       "score": 1,
       "start": 19
      },
      {
       "key": "B",
       "text": "「伯母，我可能真的幫不了玲玲的工作。可是我可以讓她每天回到家都想笑。」",
       "score": 2,
       "start": 22
      }
     ],
     "merge": 24
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "學？你學得完嗎？",
     "char": "gen",
     "expr": "冷笑",
     "sprite": "gen_sneer"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "學不完也會一直學。因為我想站在她旁邊，不是躲在她後面。",
     "char": "yurou",
     "expr": "堅定",
     "sprite": "yurou_determined"
    },
    {
     "t": "goto",
     "to": 24
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "……想笑？",
     "char": "gen",
     "expr": "動搖",
     "sprite": "gen_shaken"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "她在外面要很冷淡、很強硬，才撐得住。所以在家裡，我想讓她不需要偽裝。",
     "char": "yurou",
     "expr": "堅定",
     "sprite": "yurou_determined"
    },
    {
     "t": "merge",
     "n": 12,
     "closePhone": false
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "漂亮話誰都會說。你知不知道，鄺家的媳婦要承受多少眼光？",
     "char": "gen",
     "expr": "高傲",
     "sprite": "gen_haughty"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我握緊懷裡的明太子。指尖在發抖，可是我不想退縮。"
    },
    {
     "t": "choice",
     "n": 13,
     "tag": "語柔的回答",
     "q": "要怎麼回應伯母的質問？",
     "options": [
      {
       "key": "A",
       "text": "「我不知道。所以，伯母可以教我嗎？」",
       "score": 2,
       "start": 28
      },
      {
       "key": "B",
       "text": "「不管要承受多少，我都不會放開她的手。」",
       "score": 1,
       "start": 32
      }
     ],
     "merge": 34
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "……教你？",
     "char": "gen",
     "expr": "驚訝",
     "sprite": "gen_surprised",
     "hop": true
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "您是玲玲的媽媽，一定最知道她有多辛苦。我想知道，該怎麼陪她。",
     "char": "yurou",
     "expr": "堅定",
     "sprite": "yurou_determined"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "……",
     "char": "gen",
     "expr": "動搖",
     "sprite": "gen_shaken"
    },
    {
     "t": "goto",
     "to": 34
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "年輕人都這樣說。",
     "char": "gen",
     "expr": "冷笑",
     "sprite": "gen_sneer"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "那伯母就看著吧。看十年、二十年，我都會在。",
     "char": "yurou",
     "expr": "堅定",
     "sprite": "yurou_determined"
    },
    {
     "t": "merge",
     "n": 13,
     "closePhone": false
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "語柔，謝謝你。剩下的交給我。……家裡見。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "嗯。我等你。",
     "char": "yurou",
     "expr": "感動",
     "sprite": "yurou_moved"
    },
    {
     "t": "pov",
     "raw": "畫面分割結束，回到包廂",
     "name": null,
     "mode": "splitEnd"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "電話掛斷了。包廂裡只剩下三味線的聲音。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "媽。你剛剛問她，知不知道鄺家的媳婦要承受多少眼光。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "你最知道。因為你承受了三十幾年。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "……你在胡說什麼。",
     "char": "gen",
     "expr": "動搖",
     "sprite": "gen_shaken"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "外婆說過，你年輕的時候，喜歡過一個在畫室教畫的窮學生。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "後來你嫁給了爸。門當戶對。然後爸一年回家不到十次。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "我媽的手停在半空中。那串珍珠項鍊，在燈下微微發抖。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "你每次來這裡跟服務生開玩笑，是因為那是你唯一能笑出聲的時候吧。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "媽，我不想變成你。我想要你當年沒有拿到的東西。",
     "char": "lingling",
     "expr": "堅定",
     "sprite": "lingling_determined"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "而且，我希望你也能笑。不是只跟服務生笑，是跟家人一起笑。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "……",
     "char": "gen",
     "expr": "感動",
     "sprite": "gen_moved"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "她別過臉。我第一次看見，那個永遠高高在上的鄺亘，眼眶紅了。"
    },
    {
     "t": "line",
     "who": "田阿國",
     "text": "亘姐！今天的甜點是統一布丁，主廚特別——",
     "char": "aguo",
     "expr": "兔牙笑",
     "sprite": "aguo_bunnysmile"
    },
    {
     "t": "line",
     "who": "田阿國",
     "text": "欸、欸？亘姐你怎麼哭了？是不是我又唱歌唱太大聲……",
     "char": "aguo",
     "expr": "困擾",
     "sprite": "aguo_flustered"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "……阿國，不關你的事。去幫我包兩份布丁，外帶。",
     "char": "gen",
     "expr": "感動",
     "sprite": "gen_moved"
    },
    {
     "t": "line",
     "who": "田阿國",
     "text": "兩份嗎？好的！",
     "char": "aguo",
     "expr": "認真",
     "sprite": "aguo_serious"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "……一份給你，一份給那個丫頭。",
     "char": "gen",
     "expr": "動搖",
     "sprite": "gen_shaken"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "下個禮拜天，帶她回家吃飯。",
     "char": "gen",
     "expr": "高傲",
     "sprite": "gen_haughty"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "我要親眼看看，她到底多會吃。",
     "char": "gen",
     "expr": "高傲",
     "sprite": "gen_haughty"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "她說完就起身，經過阿國身邊時，還是沒忘記捏了一下他的手臂。"
    },
    {
     "t": "line",
     "who": "惡婆婆亘",
     "text": "嗯，果然又練粗了。",
     "char": "gen",
     "expr": "花痴",
     "sprite": "gen_flirty"
    },
    {
     "t": "line",
     "who": "田阿國",
     "text": "亘姐！",
     "char": "aguo",
     "expr": "困擾",
     "sprite": "aguo_flustered"
    },
    {
     "t": "narr",
     "who": "玲玲",
     "text": "……算了。這次，就讓她笑吧。"
    }
   ]
  },
  {
   "id": "ch8",
   "name": "終幕",
   "title": "回家",
   "pov": "語柔",
   "thumb": {
    "bg": "entrance",
    "filter": "dim"
   },
   "minBefore": 13,
   "choices": 1,
   "events": [
    {
     "t": "pov",
     "raw": "全黑轉場，畫面中央浮現「語柔」",
     "name": "語柔",
     "mode": "full"
    },
    {
     "t": "scene",
     "place": "玲玲豪宅．玄關．深夜",
     "bg": "entrance",
     "filter": "dim",
     "bgm": "piano_soft_reprise"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "門鎖「喀」的一聲打開。我抱著明太子從沙發上跳起來。"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "玲玲站在玄關，手上提著一個小紙袋。她看起來好累，可是在看到我的那一秒，笑了。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "我回來了。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "歡迎回家！",
     "char": "yurou",
     "expr": "感動",
     "sprite": "yurou_moved"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "我撲過去抱住她。她的外套上有冬夜的冷空氣，還有一點點清酒的味道。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "我媽要我帶這個給你。統一布丁。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "伯母給我的？！",
     "char": "yurou",
     "expr": "驚嚇",
     "sprite": "yurou_shocked"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "她說，下個禮拜天要親眼看看你有多會吃。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "所以……伯母答應了？",
     "char": "yurou",
     "expr": "發亮",
     "sprite": "yurou_sparkle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "嗯。你在電話裡說的話，她都聽進去了。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "我也是。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "她的手機亮了一下，是 Orm 傳來的訊息。"
    },
    {
     "t": "phone",
     "from": "Orm",
     "text": "伯母剛剛打給我，說『不用再盯了』。總經理，恭喜。……那杯酒的約，我等你們兩個一起來。"
    },
    {
     "t": "phone",
     "from": "Orm",
     "text": "P.S. 語柔小姐，她很難搞，交給你了。"
    },
    {
     "t": "phoneClose"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "Orm 小姐……原來是好人耶。",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "她一直都是。只是今天，才終於做回自己。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "bg",
     "bg": "living_room_night",
     "filter": null
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "玲玲把外套掛好，牽著我走到客廳的落地窗前。城市的燈光像一整片被打翻的星星。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "語柔。今天，我第一次在我媽面前說『我很愛她』。",
     "char": "lingling",
     "expr": "害羞",
     "sprite": "lingling_shy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "說出口之後才發現，原來一點都不難。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "我想以後每天都說。在你面前說，在所有人面前說。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "choice",
     "n": 14,
     "tag": null,
     "q": "你的回答是？",
     "options": [
      {
       "key": "A",
       "text": "踮起腳尖吻她：「那我先說——我也很愛你。」",
       "score": 2,
       "start": 25
      },
      {
       "key": "B",
       "text": "把明太子塞進她懷裡：「它也想聽。現在就說給我們聽！」",
       "score": 2,
       "start": 30
      }
     ],
     "merge": 33
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……被你搶先了。",
     "char": "lingling",
     "expr": "驚訝",
     "sprite": "lingling_surprised",
     "hop": true
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "那今晚，我要加倍還回來。",
     "char": "lingling",
     "expr": "腹黑",
     "sprite": "lingling_scheming"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "等、等一下，你今天已經很累了吧！",
     "char": "yurou",
     "expr": "害羞",
     "sprite": "yurou_shy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "看到你就不累了。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "goto",
     "to": 33
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "……我愛你。也愛這隻呆鳥。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "排名呢？",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "你第一，它第一百。中間空著。",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "merge",
     "n": 14,
     "closePhone": false
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "窗外，又開始下雪了。跟去年聖誕樹下那天一樣。"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "明天早上……",
     "char": "lingling",
     "expr": "溫柔",
     "sprite": "lingling_gentle"
    },
    {
     "t": "line",
     "who": "語柔",
     "text": "滿福堡、水煮蛋、明太子醬！",
     "char": "yurou",
     "expr": "開心",
     "sprite": "yurou_happy"
    },
    {
     "t": "line",
     "who": "鄺玲玲",
     "text": "再加一份。下禮拜天，帶回去給我媽吃。",
     "char": "lingling",
     "expr": "微笑",
     "sprite": "lingling_smile"
    },
    {
     "t": "narr",
     "who": "語柔",
     "text": "那一刻我知道，我們的餐桌，以後會越來越熱鬧。"
    },
    {
     "t": "ending",
     "raw": "雪夜落地窗前，兩人十指緊扣的背影，懷裡夾著信天翁娃娃｜畫面中央浮現標題"
    }
   ]
  }
 ]
};

return { default: __default };
})();

// ── tracks.js ──
__m["tracks.js"] = (function () {
// 程式產生的配樂樂譜。audio.js 會把它們排程成 Web Audio 音符。
// melody：音名+八度/拍數（預設 1 拍），R 為休止，| 只是小節線方便閱讀。
// pattern：依每小節的和弦自動產生伴奏（見 audio.js 的 PATTERNS）。

const PIANO_SOFT_CHORDS = ['C', 'G/B', 'Am', 'Em/G', 'F', 'C/E', 'Dm7', 'G', 'C', 'G/B', 'Am', 'Em', 'F', 'G', 'C', 'C'];
const PIANO_SOFT_MELODY = `
  E5/1.5 D5/.5 C5 G4 | D5/1.5 C5/.5 B4/2 | C5 E5 A5/1.5 G5/.5 | G5/3 R |
  A5/1.5 G5/.5 F5 E5 | G5/1.5 F5/.5 E5 C5 | D5 E5 F5 A5 | G5/3 R |
  E5/1.5 D5/.5 C5 G4 | D5/1.5 C5/.5 B4 G4 | C5 E5 A5 B5 | C6/1.5 B5/.5 G5/2 |
  A5 G5 F5 E5 | D5 E5 F5 D5 | C5/4 | R/3 G4`;

const TITLE_CHORDS = ['F', 'Dm', 'Gm7', 'C7', 'F', 'Am', 'Bb', 'C', 'Dm', 'Am', 'Bb', 'F', 'Gm7', 'C', 'F', 'F'];
const TITLE_MELODY = `
  C5/.5 F5/.5 A5/.5 F5/.5 C6 A5 | D5/.5 F5/.5 A5/.5 D6/.5 C6 A5 | Bb5/.5 A5/.5 G5/.5 F5/.5 G5 D5 | E5/.5 G5/.5 Bb5 A5/.5 G5/.5 E5 |
  F5/.5 A5/.5 C6 D6/.5 C6/.5 A5 | C6/.5 B5/.5 A5 E5 A5 | Bb5/.5 C6/.5 D6 F6/.5 D6/.5 Bb5 | C6/3 R |
  A5/.5 F5/.5 D5 F5/.5 A5/.5 D6 | C6/.5 A5/.5 E5 A5/.5 C6/.5 E6 | D6/.5 C6/.5 Bb5 A5 G5 | A5/.5 C6/.5 F6 C6 A5 |
  Bb5/.5 A5/.5 G5 D6 Bb5 | C6/.5 Bb5/.5 G5/.5 E5/.5 C5 E5 | F5/.5 A5/.5 C6/.5 A5/.5 F5 R | R/2 A5/.5 G5/.5 E5/.5 D5/.5`;

const TRACKS = {
  piano_soft: {
    bpm: 72, bpb: 4, reverb: 0.42,
    chords: PIANO_SOFT_CHORDS,
    parts: [
      { inst: 'piano', vel: 0.5, melody: PIANO_SOFT_MELODY },
      { inst: 'piano', vel: 0.2, pattern: 'arp8' },
      { inst: 'pad', vel: 0.05, pattern: 'pad', from: 8 },
    ],
  },

  piano_soft_reprise: {
    bpm: 66, bpb: 4, reverb: 0.5, transpose: 2,
    chords: PIANO_SOFT_CHORDS,
    parts: [
      { inst: 'piano', vel: 0.46, melody: PIANO_SOFT_MELODY },
      { inst: 'bell', vel: 0.07, melody: PIANO_SOFT_MELODY, shift: 12, from: 8 },
      { inst: 'piano', vel: 0.16, pattern: 'arp8' },
      { inst: 'strings', vel: 0.07, pattern: 'pad' },
      { inst: 'bass', vel: 0.16, pattern: 'root' },
    ],
  },

  guitar_light: {
    bpm: 104, bpb: 4, reverb: 0.25,
    chords: ['G', 'D/F#', 'Em', 'C', 'G', 'D', 'C', 'D', 'Em', 'C', 'G', 'D', 'C', 'D', 'G', 'G'],
    parts: [
      { inst: 'flute', vel: 0.2, melody: `
        B4/.5 D5/.5 G5 F#5/.5 E5/.5 D5 | A4/.5 D5/.5 F#5 E5/.5 D5/.5 A4 | G4/.5 B4/.5 E5 D5/.5 B4/.5 G4 | E5/1.5 D5/.5 C5/2 |
        B4/.5 D5/.5 G5 A5/.5 B5/.5 G5 | A5/1.5 F#5/.5 D5/2 | E5/.5 G5/.5 E5 D5/.5 C5/.5 B4 | A4/3 R |
        B4 E5/.5 F#5/.5 G5 B5/.5 G5/.5 | A5/1.5 G5/.5 E5/2 | D5/.5 G5/.5 B5 A5/.5 G5/.5 D5 | F#5/2 A5/2 |
        G5/.5 E5/.5 C5 E5/.5 G5/.5 C6 | B5/.5 A5/.5 F#5 D5/.5 E5/.5 F#5 | G5/4 | R/2 D5/.5 C5/.5 B4/.5 A4/.5` },
      { inst: 'guitar', vel: 0.24, pattern: 'pick8' },
      { inst: 'bass', vel: 0.22, pattern: 'halves' },
      { inst: 'shaker', vel: 0.025, pattern: 'shaker', from: 8 },
    ],
  },

  bells_aquarium: {
    bpm: 88, bpb: 4, reverb: 0.55,
    chords: ['F', 'C/E', 'Dm', 'Bb', 'F', 'C', 'Bb', 'C', 'Dm', 'Am', 'Bb', 'F', 'Gm', 'C', 'F', 'F'],
    parts: [
      { inst: 'glockWave', vel: 0.3, melody: `
        C6/1.5 A5/.5 F5 A5 | G5/1.5 E5/.5 C5/2 | D5/.5 F5/.5 A5 D6/1.5 C6/.5 | Bb5/3 R |
        A5/.5 C6/.5 F6 E6/.5 D6/.5 C6 | E5/.5 G5/.5 C6 Bb5/.5 A5/.5 G5 | F5 G5 A5 D6 | C6/3 R |
        D6/1.5 C6/.5 A5 F5 | E5/1.5 C5/.5 E5 A5 | Bb5 A5 G5 F5 | A5/2 C6/2 |
        Bb5/.5 A5/.5 G5 D5 G5 | E5/.5 F5/.5 G5 C6 Bb5 | A5/4 | R/2 C5/.5 F5/.5 A5/.5 Bb5/.5` },
      { inst: 'harp', vel: 0.12, pattern: 'arp8', oct: 1 },
      { inst: 'pad', vel: 0.06, pattern: 'pad' },
      { inst: 'bass', vel: 0.16, pattern: 'root' },
    ],
  },

  market_bustle: {
    bpm: 120, bpb: 4, reverb: 0.18, noise: 0.03,
    chords: ['D', 'G', 'A', 'D', 'Bm', 'G', 'A', 'A', 'D', 'G', 'A', 'Bm', 'G', 'A', 'D', 'D'],
    parts: [
      { inst: 'flute', vel: 0.17, melody: `
        F#5/.5 A5/.5 F#5/.5 D5/.5 E5 F#5 | G5/.5 B5/.5 G5/.5 E5/.5 D5 B4 | C#5/.5 E5/.5 A5 G5/.5 F#5/.5 E5 | D5/1.5 A4/.5 D5/2 |
        B4/.5 D5/.5 F#5 B5/.5 A5/.5 F#5 | G5/.5 F#5/.5 E5 D5/.5 E5/.5 G5 | A5 E5/.5 F#5/.5 G5 F#5/.5 E5/.5 | A4/2 R/2 |
        F#5/.5 A5/.5 D6 C#6/.5 B5/.5 A5 | B5/.5 G5/.5 D5 E5/.5 F#5/.5 G5 | A5/.5 G5/.5 F#5/.5 E5/.5 C#5 E5 | D5/.5 F#5/.5 B5 A5/2 |
        G5/.5 A5/.5 B5 D6 B5 | A5/.5 G5/.5 F#5 E5 C#5 | D5 F#5 A5 D6 | R/4` },
      { inst: 'uke', vel: 0.17, pattern: 'strum' },
      { inst: 'bass', vel: 0.24, pattern: 'bounce' },
      { inst: 'shaker', vel: 0.04, pattern: 'shaker' },
    ],
  },

  violin_dinner: {
    bpm: 84, bpb: 3, reverb: 0.5,
    chords: ['D', 'Bm', 'G', 'A', 'D/F#', 'G', 'Em7', 'A7', 'D', 'F#m', 'G', 'D/F#', 'Em', 'A', 'D', 'D'],
    parts: [
      { inst: 'violin', vel: 0.2, melody: `
        F#5/2 A5 | B5/1.5 A5/.5 F#5 | G5/2 E5 | A5/3 |
        F#5/2 E5/.5 D5/.5 | B4/2 D5 | E5/1.5 F#5/.5 G5 | E5/3 |
        A5/2 D6 | C#6/1.5 B5/.5 A5 | B5/2 G5 | A5/1.5 F#5/.5 D5 |
        G5/1.5 F#5/.5 E5 | C#5 E5 G5 | F#5/3 | R/2 A4` },
      { inst: 'harp', vel: 0.15, pattern: 'waltz' },
      { inst: 'strings', vel: 0.07, pattern: 'pad' },
      { inst: 'bass', vel: 0.18, pattern: 'root' },
    ],
  },

  cello_night: {
    bpm: 60, bpb: 4, reverb: 0.48,
    chords: ['Dm9', 'Bbmaj7', 'Gm9', 'A7sus4', 'Dm9', 'Bbmaj7', 'Gm7', 'A7', 'Fmaj7', 'Bbmaj7', 'Gm9', 'Dm/A', 'Bbmaj7', 'Gm7', 'A7sus4', 'A7'],
    parts: [
      { inst: 'cello', vel: 0.3, melody: `
        D3/2 F3 A3 | A3/3 G3 | Bb3/2 A3 G3 | A3/4 |
        D4/2 C4 A3 | F3/3 E3 | G3/2 Bb3 D4 | C#4/2 E4/2 |
        F4/2 E4 C4 | D4/3 A3 | Bb3/2 A3 G3 | F3/2 E3 F3 |
        A3/3 F3 | G3/2 Bb3 G3 | E3/4 | A2/2 R/2` },
      { inst: 'epiano', vel: 0.13, pattern: 'block' },
      { inst: 'pad', vel: 0.05, pattern: 'pad' },
      { inst: 'bass', vel: 0.2, pattern: 'root' },
    ],
  },

  strings_tense: {
    bpm: 70, bpb: 4, reverb: 0.4,
    chords: ['Cm', 'Cm', 'Ab', 'G', 'Fm', 'Cm/Eb', 'Ddim', 'G7', 'Cm', 'Bb', 'Ab', 'Fm', 'Cm/G', 'Ab', 'G', 'G'],
    parts: [
      { inst: 'violin', vel: 0.13, melody: `
        G4/4 | Ab4/2 G4/2 | C5/3 Bb4 | B4/4 |
        C5/2 Ab4/2 | G4/3 Eb4 | F4/2 Ab4/2 | G4/4 |
        Eb5/3 D5 | D5/2 F5/2 | Eb5/2 C5/2 | Ab4/4 |
        G4/2 C5/2 | Eb5/2 D5 C5 | B4/4 | R/4` },
      { inst: 'cello', vel: 0.16, pattern: 'ostinato' },
      { inst: 'strings', vel: 0.08, pattern: 'pad' },
      { inst: 'timpani', vel: 0.22, pattern: 'pulse' },
    ],
  },

  shamisen_tense: {
    bpm: 116, bpb: 4, reverb: 0.3,
    chords: ['E5', 'E5', 'D5', 'E5', 'A5', 'A5', 'F5', 'E5', 'E5', 'E5', 'A5', 'E5', 'A5', 'F5', 'E5', 'E5'],
    parts: [
      { inst: 'shamisen', vel: 0.28, melody: `
        E5/.5 E5/.25 F5/.25 A5/.5 B5/.5 A5/.5 F5/.5 E5 | B4/.5 C5/.5 E5/.5 F5/.5 E5/2 |
        D5/.5 D5/.25 E5/.25 F5/.5 A5/.5 F5/.5 E5/.5 D5 | E5/1.5 R/.5 B4/.5 C5/.5 B4 |
        A5/.5 A5/.25 B5/.25 C6/.5 B5/.5 A5/.5 F5/.5 E5 | F5/.5 A5/.5 B5 C6/.5 B5/.5 A5 |
        F5/.5 E5/.5 C5/.5 B4/.5 C5 F5 | E5/3 R |
        B5/.5 B5/.25 C6/.25 E6/.5 C6/.5 B5/.5 A5/.5 F5 | E5/.5 F5/.5 A5/.5 B5/.5 A5/2 |
        C6/.5 B5/.5 A5/.5 F5/.5 E5 F5 | E5/2 R/2 |
        A5/.25 A5/.25 A5/.5 C6/.5 B5/.5 A5 F5 | F5/.5 E5/.5 C5 B4 C5 |
        B4/.5 C5/.5 E5 F5/.5 E5/.5 B4 | E5/2 R/2` },
      { inst: 'shamisen', vel: 0.12, pattern: 'shami' },
      { inst: 'taiko', vel: 0.32, pattern: 'taiko' },
      { inst: 'pad', vel: 0.035, pattern: 'drone' },
    ],
  },

  piano_solo_sad: {
    bpm: 58, bpb: 4, reverb: 0.52,
    chords: ['Am', 'F', 'C', 'G', 'Am', 'F', 'Dm', 'E', 'F', 'G', 'Em', 'Am', 'Dm', 'G', 'Esus4', 'E'],
    parts: [
      { inst: 'piano', vel: 0.44, melody: `
        E5/1.5 D5/.5 C5 B4 | C5/2 A4/2 | G4 C5 E5 G5 | F5/1.5 E5/.5 D5/2 |
        E5/1.5 A5/.5 G5 E5 | F5/1.5 E5/.5 C5/2 | D5 F5 A5 G5/.5 F5/.5 | E5/2 G#4/2 |
        A4 C5 F5 A5 | G5/1.5 F5/.5 D5/2 | E5 G5 B5 A5/.5 G5/.5 | A5/2 E5/2 |
        F5/1.5 E5/.5 D5 A4 | B4/1.5 C5/.5 D5 G5 | A5/2 G#5/2 | E5/3 R` },
      { inst: 'piano', vel: 0.18, pattern: 'arp8' },
    ],
  },

  title_theme: {
    bpm: 132, bpb: 4, reverb: 0.3,
    chords: TITLE_CHORDS,
    parts: [
      { inst: 'glock', vel: 0.26, melody: TITLE_MELODY },
      { inst: 'flute', vel: 0.08, melody: TITLE_MELODY, shift: -12, from: 8 },
      { inst: 'guitar', vel: 0.13, pattern: 'offbeat' },
      { inst: 'bass', vel: 0.24, pattern: 'bounce' },
      { inst: 'shaker', vel: 0.035, pattern: 'shaker' },
      { inst: 'snap', vel: 0.05, pattern: 'backbeat' },
    ],
  },

  ending_theme: {
    bpm: 76, bpb: 4, reverb: 0.55,
    chords: TITLE_CHORDS,
    parts: [
      { inst: 'piano', vel: 0.42, melody: TITLE_MELODY },
      { inst: 'bell', vel: 0.06, melody: TITLE_MELODY, shift: 12, from: 8 },
      { inst: 'piano', vel: 0.15, pattern: 'arp8' },
      { inst: 'strings', vel: 0.07, pattern: 'pad' },
      { inst: 'bass', vel: 0.16, pattern: 'root' },
    ],
  },
};

return { TRACKS };
})();

// ── audio.js ──
__m["audio.js"] = (function () {
// 背景音樂與音效。全部用 Web Audio API 即時合成；
// assets/bgm/<曲目id>.mp3 存在時，改播該檔案。
const { TRACKS } = __m["tracks.js"];

const LOOKAHEAD = 1.2;      // 秒：預先排程的時間（分頁在背景時計時器會變慢）
const TICK_MS = 120;
const CROSSFADE = 1.5;

let ctx = null;
let master, musicBus, sfxBus, reverb, reverbIn, noiseBuf;
let tickTimer = null;
const players = new Set();
let current = null;          // { id, player }
let wantedId = null;         // 在 AudioContext 建立前就要求播放的曲目
const mp3Status = {};        // id → Promise<boolean>
const compiled = {};
let vol = { bgm: 0.7, sfx: 0.8, muted: false };

// ───────────────────────── 樂理小工具 ─────────────────────────

const PC = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const QUAL = {
  '': [0, 4, 7], m: [0, 3, 7], '7': [0, 4, 7, 10], maj7: [0, 4, 7, 11], m7: [0, 3, 7, 10],
  m9: [0, 3, 7, 10, 14], '9': [0, 4, 7, 10, 14], sus4: [0, 5, 7], '7sus4': [0, 5, 7, 10],
  add9: [0, 4, 7, 14], dim: [0, 3, 6], m7b5: [0, 3, 6, 10], '5': [0, 7],
};
const pcOf = s => (PC[s[0]] + (s[1] === '#' ? 1 : s[1] === 'b' ? -1 : 0) + 12) % 12;

function parseChord(sym) {
  const [main, slash] = sym.split('/');
  const m = main.match(/^([A-G][#b]?)(.*)$/);
  const root = pcOf(m[1]);
  const ivs = QUAL[m[2]];
  if (!ivs) throw new Error(`未知和弦：${sym}`);
  return { root, ivs, pcs: ivs.map(i => (root + i) % 12), bass: slash ? pcOf(slash) : root };
}
// 從 low 開始往上找 count 個和弦音
function tonesFrom(ch, low, count) {
  const out = [];
  for (let n = low; out.length < count && n < low + 48; n++) if (ch.pcs.includes(((n % 12) + 12) % 12)) out.push(n);
  return out;
}
const near = (pc, low) => low + ((pc - low) % 12 + 12) % 12;

function parseMelody(str) {
  const out = [];
  let beat = 0;
  for (const tok of str.replace(/\|/g, ' ').trim().split(/\s+/)) {
    const m = tok.match(/^([A-G][#b]?|R)(-?\d)?(?:\/([\d.]+))?$/);
    if (!m) throw new Error(`看不懂的音符：${tok}`);
    const dur = m[3] ? parseFloat(m[3]) : 1;
    if (m[1] !== 'R') out.push({ beat, dur, midi: pcOf(m[1]) + (parseInt(m[2], 10) + 1) * 12 });
    beat += dur;
  }
  return { notes: out, length: beat };
}

// 伴奏型：回傳 [拍位置, 長度, midi, 力度倍率]
const PATTERNS = {
  arp8(ch, bpb, o) {
    const bass = near(ch.bass, 36 + o), up = tonesFrom(ch, bass + 7, 4);
    const seq = bpb === 3 ? [bass, up[0], up[1], up[2], up[1], up[0]] : [bass, up[0], up[1], up[2], up[3], up[2], up[1], up[0]];
    return seq.map((n, i) => [i * 0.5, 1.2, n, i === 0 ? 1 : 0.75]);
  },
  pick8(ch, bpb, o) {
    const bass = near(ch.bass, 40 + o), up = tonesFrom(ch, 55 + o, 3);
    const seq = [bass, up[1], up[2], up[1], bass + 7, up[1], up[2], up[0]];
    return seq.map((n, i) => [i * 0.5, 0.9, n, i % 2 ? 0.7 : 1]);
  },
  pad(ch, bpb, o) { return tonesFrom(ch, 55 + o, 4).map(n => [0, bpb, n, 1]); },
  drone(ch, bpb, o) { return [[0, bpb, near(ch.root, 40 + o), 1], [0, bpb, near(ch.root, 40 + o) + 7, 0.7]]; },
  block(ch, bpb, o) {
    const t = tonesFrom(ch, 57 + o, 4);
    return [0, 2].flatMap(b => t.map((n, i) => [b + i * 0.03, 1.8, n, b ? 0.7 : 1]));
  },
  strum(ch, bpb, o) {
    const t = tonesFrom(ch, 60 + o, 4);
    return [[0, 1], [1, 0.6], [1.5, 0.7], [2.5, 0.8], [3, 0.6], [3.5, 0.7]].flatMap(([b, v], k) =>
      t.map((n, i) => [b + (k % 2 ? (3 - i) : i) * 0.012, 0.35, n, v]));
  },
  offbeat(ch, bpb, o) {
    const t = tonesFrom(ch, 64 + o, 3);
    return [0.5, 1.5, 2.5, 3.5].flatMap(b => t.map(n => [b, 0.22, n, 0.8]));
  },
  waltz(ch, bpb, o) {
    const bass = near(ch.bass, 40 + o), t = tonesFrom(ch, 60 + o, 3);
    return [[0, 1.2, bass, 1], ...[1, 2].flatMap(b => t.map(n => [b, 0.8, n, 0.6]))];
  },
  root(ch, bpb, o) { return [[0, bpb, near(ch.bass, 36 + o), 1]]; },
  halves(ch, bpb, o) { const r = near(ch.bass, 36 + o); return [[0, 1.8, r, 1], [2, 1.8, r + 7, 0.8]]; },
  bounce(ch, bpb, o) {
    const r = near(ch.bass, 36 + o);
    return [[0, 0.45, r, 1], [1, 0.45, r + 12, 0.6], [2, 0.45, r + 7, 0.85], [3, 0.45, r + 12, 0.6]];
  },
  ostinato(ch, bpb, o) {
    const r = near(ch.bass, 36 + o);
    return Array.from({ length: 8 }, (_, i) => [i * 0.5, 0.42, i % 2 ? r + 12 : r, i % 4 === 0 ? 1 : 0.7]);
  },
  shaker(ch, bpb) { return Array.from({ length: bpb * 2 }, (_, i) => [i * 0.5, 0.05, 0, i % 2 ? 0.55 : 1]); },
  backbeat() { return [[1, 0.05, 0, 1], [3, 0.05, 0, 1]]; },
  pulse(ch) { return [[0, 1, near(ch.root, 36), 1], [2.5, 1, near(ch.root, 36), 0.5]]; },
  taiko(ch, bpb, o, bar) {
    const hits = [[0, 1], [1.5, 0.6], [2, 0.85], [3, 0.7]];
    if (bar % 4 === 3) hits.push([3.5, 0.6], [3.75, 0.7]);
    return hits.map(([b, v]) => [b, 0.4, 0, v]);
  },
  shami(ch, bpb, o) {
    const r = near(ch.root, 64 + o);
    return [[0, 0.2, r, 1], [0.75, 0.2, r, 0.6], [1.5, 0.2, r + 12, 0.8], [2, 0.2, r, 0.7], [3, 0.2, r + 7, 0.8], [3.5, 0.2, r, 0.6]];
  },
};

function compile(id) {
  if (compiled[id]) return compiled[id];
  const def = TRACKS[id];
  const chords = def.chords.map(parseChord);
  const bars = chords.length;
  const loopBeats = bars * def.bpb;
  const events = [];
  const tr = def.transpose || 0;
  for (const part of def.parts) {
    const from = part.from || 0, to = part.to || bars;
    if (part.melody) {
      const mel = parseMelody(part.melody);
      if (Math.abs(mel.length - loopBeats) > 1e-6) console.warn(`[audio] ${id} 旋律長度 ${mel.length} 拍，應為 ${loopBeats} 拍`);
      for (const n of mel.notes) {
        const bar = Math.floor(n.beat / def.bpb);
        if (bar < from || bar >= to) continue;
        events.push({ beat: n.beat, dur: n.dur, midi: n.midi + tr + (part.shift || 0), inst: part.inst, vel: part.vel });
      }
    } else {
      const gen = PATTERNS[part.pattern];
      for (let bar = from; bar < to; bar++) {
        for (const [b, d, n, v] of gen(chords[bar], def.bpb, part.oct ? part.oct * 12 : 0, bar)) {
          events.push({ beat: bar * def.bpb + b, dur: d, midi: n + tr, inst: part.inst, vel: part.vel * v });
        }
      }
    }
  }
  events.sort((a, b) => a.beat - b.beat);
  return (compiled[id] = { events, loopBeats, spb: 60 / def.bpm, reverb: def.reverb ?? 0.35, noise: def.noise || 0 });
}

// ───────────────────────── 音色 ─────────────────────────

const hz = m => 440 * Math.pow(2, (m - 69) / 12);

function env(g, t, a, peak, decayTau, sustain, tOff, rel) {
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + a);
  g.gain.setTargetAtTime(peak * sustain, t + a, decayTau);
  g.gain.setTargetAtTime(0, tOff, rel / 4);
}
function osc(type, f, t, stop, dest, detune = 0) {
  const o = ctx.createOscillator();
  o.type = type; o.frequency.setValueAtTime(f, t); o.detune.value = detune;
  o.connect(dest); o.start(t); o.stop(stop);
  return o;
}
function gainNode(v, dest) { const g = ctx.createGain(); g.gain.value = v; g.connect(dest); return g; }
function lp(freq, q, dest) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = freq; f.Q.value = q; f.connect(dest); return f; }
function vibrato(target, t, stop, rate, depthCents, delay = 0) {
  const l = ctx.createOscillator(), g = ctx.createGain();
  l.frequency.value = rate; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(depthCents, t + delay + 0.01);
  l.connect(g); g.connect(target); l.start(t); l.stop(stop);
}

const VOICES = {
  piano(t, m, dur, v, out) {
    const f = hz(m), tOff = t + Math.max(dur, 0.15), stop = tOff + 1.2;
    const g = gainNode(0, out);
    const filt = lp(Math.min(f * 7, 9000), 0.5, g);
    filt.frequency.setTargetAtTime(Math.min(f * 3, 5000), t, 0.5);
    osc('triangle', f, t, stop, filt);
    const h = gainNode(0.22, filt); osc('sine', f * 2, t, stop, h);
    const h3 = gainNode(0.06, filt); osc('sine', f * 3.01, t, stop, h3);
    const decay = Math.max(0.5, 1.6 - (m - 60) * 0.03);
    env(g, t, 0.006, v, decay, 0.0, tOff, 0.5);
  },
  epiano(t, m, dur, v, out) {
    const f = hz(m), tOff = t + dur, stop = tOff + 1;
    const g = gainNode(0, out);
    osc('sine', f, t, stop, g);
    const bell = gainNode(0, g); osc('sine', f * 4, t, stop, bell);
    bell.gain.setValueAtTime(0.25, t); bell.gain.setTargetAtTime(0, t, 0.12);
    env(g, t, 0.01, v, 1.2, 0.15, tOff, 0.6);
  },
  pad(t, m, dur, v, out) {
    const f = hz(m), tOff = t + dur, stop = tOff + 2;
    const g = gainNode(0, out), filt = lp(1100, 0.3, g);
    osc('triangle', f, t, stop, filt, -6); osc('triangle', f, t, stop, filt, 6);
    osc('sawtooth', f, t, stop, gainNode(0.25, filt));
    env(g, t, 0.8, v, 1, 0.9, tOff, 1.6);
  },
  strings(t, m, dur, v, out, cutoff = 1900) {
    const f = hz(m), tOff = t + dur, stop = tOff + 1.5;
    const g = gainNode(0, out), filt = lp(cutoff, 0.4, g);
    const a = osc('sawtooth', f, t, stop, filt, -7), b = osc('sawtooth', f, t, stop, filt, 7);
    vibrato(a.detune, t, stop, 5.2, 8, 0.3); vibrato(b.detune, t, stop, 5.6, 8, 0.3);
    env(g, t, 0.35, v, 1, 0.9, tOff, 1.0);
  },
  violin(t, m, dur, v, out) {
    const f = hz(m), tOff = t + dur * 0.97, stop = tOff + 1.2;
    const g = gainNode(0, out), filt = lp(2600, 0.7, g);
    const a = osc('sawtooth', f, t, stop, filt);
    vibrato(a.detune, t, stop, 5.5, 14, Math.min(0.35, dur * 0.4));
    osc('triangle', f, t, stop, gainNode(0.4, filt));
    env(g, t, 0.12, v, 0.8, 0.8, tOff, 0.5);
  },
  cello(t, m, dur, v, out) {
    const f = hz(m), tOff = t + dur * 0.95, stop = tOff + 1.4;
    const g = gainNode(0, out), filt = lp(950, 0.6, g);
    const a = osc('sawtooth', f, t, stop, filt);
    vibrato(a.detune, t, stop, 4.8, 12, 0.25);
    osc('sine', f, t, stop, gainNode(0.6, filt));
    env(g, t, 0.15, v, 0.8, 0.85, tOff, 0.6);
  },
  bass(t, m, dur, v, out) {
    const f = hz(m), tOff = t + dur, stop = tOff + 0.6;
    const g = gainNode(0, out), filt = lp(520, 0.5, g);
    osc('triangle', f, t, stop, filt); osc('sine', f, t, stop, gainNode(0.7, filt));
    env(g, t, 0.012, v, 0.6, 0.45, tOff, 0.25);
  },
  guitar(t, m, dur, v, out) {
    const f = hz(m), tOff = t + dur, stop = tOff + 0.9;
    const g = gainNode(0, out), filt = lp(f * 9, 1.6, g);
    filt.frequency.setTargetAtTime(f * 2.2, t, 0.09);
    osc('sawtooth', f, t, stop, filt); osc('triangle', f * 2, t, stop, gainNode(0.3, filt));
    env(g, t, 0.003, v, 0.35, 0.0, tOff, 0.3);
  },
  uke(t, m, dur, v, out) {
    const f = hz(m), tOff = t + dur, stop = tOff + 0.6;
    const g = gainNode(0, out), filt = lp(f * 7, 1.2, g);
    filt.frequency.setTargetAtTime(f * 2.5, t, 0.05);
    osc('triangle', f, t, stop, filt); osc('sawtooth', f, t, stop, gainNode(0.35, filt));
    env(g, t, 0.003, v, 0.18, 0.0, tOff, 0.2);
  },
  harp(t, m, dur, v, out) {
    const f = hz(m), stop = t + dur + 1.2;
    const g = gainNode(0, out);
    osc('triangle', f, t, stop, g); osc('sine', f * 2, t, stop, gainNode(0.15, g));
    env(g, t, 0.004, v, 0.6, 0.0, t + dur, 0.6);
  },
  glock(t, m, dur, v, out, wave = false) {
    const f = hz(m), stop = t + 2;
    let dest = out;
    if (wave) {
      // 水波般的顫音：串一個被低頻振盪器輕輕搖晃的音量節點
      dest = gainNode(0.75, out);
      const l = ctx.createOscillator(), depth = gainNode(0.25, dest.gain);
      l.frequency.value = 6.5; l.connect(depth); l.start(t); l.stop(stop);
    }
    const g = gainNode(0, dest);
    osc('sine', f, t, stop, g);
    const p2 = gainNode(0, g); osc('sine', f * 2.76, t, stop, p2);
    p2.gain.setValueAtTime(0.35, t); p2.gain.setTargetAtTime(0, t, 0.12);
    const p3 = gainNode(0, g); osc('sine', f * 5.4, t, stop, p3);
    p3.gain.setValueAtTime(0.12, t); p3.gain.setTargetAtTime(0, t, 0.05);
    env(g, t, 0.002, v, 0.55, 0.0, t + Math.max(dur, 0.6), 0.5);
  },
  glockWave(t, m, dur, v, out) { VOICES.glock(t, m, dur, v, out, true); },
  bell(t, m, dur, v, out) {
    const f = hz(m), stop = t + 3;
    const g = gainNode(0, out);
    osc('sine', f, t, stop, g); osc('sine', f * 3, t, stop, gainNode(0.08, g));
    env(g, t, 0.003, v, 1.1, 0.0, t + Math.max(dur, 1), 1);
  },
  flute(t, m, dur, v, out) {
    const f = hz(m), tOff = t + dur * 0.9, stop = tOff + 0.5;
    const g = gainNode(0, out);
    const a = osc('sine', f, t, stop, g);
    osc('triangle', f, t, stop, gainNode(0.25, g));
    vibrato(a.detune, t, stop, 5, 10, 0.15);
    env(g, t, 0.04, v, 0.4, 0.75, tOff, 0.15);
  },
  shamisen(t, m, dur, v, out) {
    const f = hz(m), stop = t + 0.9;
    const g = gainNode(0, out), bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = Math.min(f * 3, 4000); bp.Q.value = 0.9; bp.connect(g);
    const a = osc('sawtooth', f * 1.03, t, stop, bp);
    a.frequency.setTargetAtTime(f, t, 0.012);
    osc('square', f, t, stop, gainNode(0.3, bp));
    env(g, t, 0.002, v * 1.4, 0.13, 0.0, t + Math.min(dur, 0.6), 0.1);
    noiseHit(t, v * 0.5, 3000, 0.015, g);   // 撥子的「喀」
  },
  taiko(t, m, dur, v, out) {
    const g = gainNode(0, out);
    const o = osc('sine', 110, t, t + 0.6, g);
    o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(48, t + 0.25);
    env(g, t, 0.003, v, 0.18, 0.0, t + 0.4, 0.2);
    noiseHit(t, v * 0.3, 800, 0.03, out);
  },
  timpani(t, m, dur, v, out) {
    const f = hz(m), g = gainNode(0, out);
    const o = osc('sine', f * 1.05, t, t + 1.4, g); o.frequency.setTargetAtTime(f, t, 0.03);
    osc('triangle', f * 1.5, t, t + 1.4, gainNode(0.15, g));
    env(g, t, 0.005, v, 0.45, 0.0, t + 1, 0.4);
  },
  shaker(t, m, dur, v, out) { noiseHit(t, v, 7000, 0.035, out, 'highpass'); },
  snap(t, m, dur, v, out) { noiseHit(t, v, 2200, 0.05, out, 'bandpass'); },
};

function noiseHit(t, v, freq, tau, dest, type = 'highpass') {
  const src = ctx.createBufferSource(); src.buffer = noiseBuf;
  const f = ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq;
  const g = ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.setTargetAtTime(0, t, tau);
  src.connect(f); f.connect(g); g.connect(dest);
  src.start(t, Math.random() * 1.5); src.stop(t + tau * 8);
}

// ───────────────────────── 播放器 ─────────────────────────

class SynthPlayer {
  constructor(id) {
    this.id = id;
    this.def = compile(id);
    this.out = ctx.createGain(); this.out.gain.value = 0;
    this.out.connect(musicBus);
    this.send = gainNode(this.def.reverb, reverbIn); this.out.connect(this.send);
    this.cursor = 0;
    this.loopStart = ctx.currentTime + 0.08;
    if (this.def.noise) this.startNoiseBed();
  }
  startNoiseBed() {
    // 遠遠的人聲：濾過的白噪音，帶一點起伏
    const src = ctx.createBufferSource(); src.buffer = noiseBuf; src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 0.7;
    const g = ctx.createGain(); g.gain.value = this.def.noise;
    const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = 0.23; lg.gain.value = this.def.noise * 0.5;
    l.connect(lg); lg.connect(g.gain);
    const l2 = ctx.createOscillator(), lg2 = ctx.createGain(); l2.frequency.value = 0.11; lg2.gain.value = 350;
    l2.connect(lg2); lg2.connect(bp.frequency);
    src.connect(bp); bp.connect(g); g.connect(this.out);
    src.start(); l.start(); l2.start();
    this.bed = [src, l, l2];
  }
  fadeTo(level, sec) {
    const now = ctx.currentTime;
    this.out.gain.cancelScheduledValues(now);
    this.out.gain.setValueAtTime(this.out.gain.value, now);
    this.out.gain.linearRampToValueAtTime(level, now + sec);
  }
  tick() {
    if (this.stopped) return;
    const { events, loopBeats, spb } = this.def;
    const horizon = ctx.currentTime + LOOKAHEAD;
    let guard = 0;
    while (guard++ < 2000) {
      const ev = events[this.cursor];
      const t = this.loopStart + ev.beat * spb;
      if (t > horizon) break;
      if (t >= ctx.currentTime - 0.02) {
        try { VOICES[ev.inst](t, ev.midi, ev.dur * spb, ev.vel, this.out); } catch (e) { console.warn('[audio]', e); }
      }
      if (++this.cursor >= events.length) { this.cursor = 0; this.loopStart += loopBeats * spb; }
    }
  }
  stop(sec) {
    this.fadeTo(0, sec);
    setTimeout(() => {
      this.stopped = true;
      players.delete(this);
      if (this.bed) this.bed.forEach(n => { try { n.stop(); } catch { /* 已停止 */ } });
      setTimeout(() => { this.out.disconnect(); this.send.disconnect(); }, LOOKAHEAD * 1000 + 3000);
    }, sec * 1000 + 50);
  }
}

class Mp3Player {
  constructor(id, el) {
    this.id = id; this.el = el; this.level = 0; this.target = 0;
    el.loop = true; el.volume = 0;
    el.currentTime = 0;
    const p = el.play(); if (p && p.catch) p.catch(() => {});
  }
  apply() { this.el.volume = Math.max(0, Math.min(1, this.level * (vol.muted ? 0 : vol.bgm))); }
  fadeTo(level, sec) {
    clearInterval(this.timer);
    const start = this.level, t0 = performance.now();
    this.timer = setInterval(() => {
      const k = Math.min(1, (performance.now() - t0) / (sec * 1000 || 1));
      this.level = start + (level - start) * k; this.apply();
      if (k >= 1) clearInterval(this.timer);
    }, 40);
  }
  tick() {}
  stop(sec) {
    this.fadeTo(0, sec);
    setTimeout(() => { this.el.pause(); players.delete(this); }, sec * 1000 + 80);
  }
}

function probeMp3(id) {
  if (mp3Status[id]) return mp3Status[id];
  mp3Status[id] = new Promise(resolve => {
    const el = new Audio();
    let done = false;
    const finish = ok => { if (done) return; done = true; resolve(ok ? el : null); };
    el.preload = 'auto';
    el.addEventListener('canplaythrough', () => finish(true), { once: true });
    el.addEventListener('error', () => finish(false), { once: true });
    setTimeout(() => finish(el.readyState >= 3), 2500);
    el.src = `assets/bgm/${id}.mp3`;
  });
  return mp3Status[id];
}

function makeImpulse(seconds = 2.6, decay = 2.8) {
  const rate = ctx.sampleRate, len = Math.floor(rate * seconds);
  const buf = ctx.createBuffer(2, len, rate);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return buf;
}

function applyVolumes() {
  if (!ctx) return;
  const now = ctx.currentTime;
  musicBus.gain.setTargetAtTime(vol.muted ? 0 : vol.bgm, now, 0.05);
  sfxBus.gain.setTargetAtTime(vol.muted ? 0 : vol.sfx, now, 0.05);
  for (const p of players) if (p instanceof Mp3Player) p.apply();
}

// ───────────────────────── 對外介面 ─────────────────────────

const audio = {
  get ready() { return !!ctx; },
  get currentId() { return current ? current.id : null; },
  get mode() { return current ? (current.player instanceof Mp3Player ? 'mp3' : 'synth') : null; },

  // 要在使用者點擊（手勢）當下呼叫
  init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -14; comp.ratio.value = 3; comp.connect(ctx.destination);
    master = gainNode(0.9, comp);
    musicBus = gainNode(0, master);
    sfxBus = gainNode(0, master);
    reverbIn = ctx.createGain();
    reverb = ctx.createConvolver(); reverb.buffer = makeImpulse();
    reverbIn.connect(reverb); reverb.connect(gainNode(0.9, musicBus));
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const nd = noiseBuf.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    applyVolumes();
    tickTimer = setInterval(() => { for (const p of players) p.tick(); }, TICK_MS);
    document.addEventListener('visibilitychange', () => {
      if (!ctx) return;
      if (document.hidden) { ctx.suspend(); for (const p of players) if (p instanceof Mp3Player) p.el.pause(); }
      else { ctx.resume(); for (const p of players) if (p instanceof Mp3Player && !p.stopped) p.el.play().catch(() => {}); }
    });
    if (ctx.state === 'suspended') ctx.resume();
    if (wantedId) { const id = wantedId; wantedId = null; this.play(id); }
  },

  setVolumes(v) { vol = { ...vol, ...v }; applyVolumes(); },

  async play(id, fade = CROSSFADE) {
    if (!id) return;
    if (!ctx) { wantedId = id; return; }
    if (current && current.id === id) return;
    const token = {};
    this._token = token;
    const old = current;
    current = { id, player: null };
    if (old && old.player) old.player.stop(fade);
    const el = await probeMp3(id);
    if (this._token !== token) return;
    const p = el ? new Mp3Player(id, el) : new SynthPlayer(id);
    current.player = p;
    players.add(p);
    if (!el) p.tick();
    p.fadeTo(1, old ? fade : Math.min(fade, 0.8));
  },

  fadeOut(sec = 1) {
    wantedId = null;
    this._token = {};
    if (current && current.player) current.player.stop(sec);
    current = null;
  },

  sfx(name) {
    if (!ctx || vol.muted) return;
    const t = ctx.currentTime + 0.01;
    const out = sfxBus;
    switch (name) {
      case 'pop': {
        const g = gainNode(0, out);
        const o = osc('sine', 680, t, t + 0.12, g); o.frequency.exponentialRampToValueAtTime(330, t + 0.07);
        env(g, t, 0.004, 0.09, 0.03, 0, t + 0.06, 0.04);
        break;
      }
      case 'ding': {
        for (const [f, v] of [[1568, 0.16], [2349, 0.08], [3136, 0.04]]) {
          const g = gainNode(0, out); osc('sine', f, t, t + 1.2, g); env(g, t, 0.003, v, 0.28, 0, t + 0.5, 0.3);
        }
        break;
      }
      case 'love': {
        [[72, 0], [76, 0.12], [79, 0.12], [84, 0.12]].forEach(([m, d]) => {
          const g = gainNode(0, out), tt = t + d; osc('triangle', hz(m), tt, tt + 1.2, g);
          osc('sine', hz(m) * 2, tt, tt + 1.2, gainNode(0.2, g));
          env(g, tt, 0.006, 0.1, 0.4, 0.2, tt + 0.6, 0.4);
        });
        break;
      }
      case 'buzz': {
        for (const d of [0, 0.2]) {
          const g = gainNode(0, out), f = lp(260, 1, g);
          osc('sawtooth', 92, t + d, t + d + 0.16, f); osc('square', 46, t + d, t + d + 0.16, gainNode(0.4, f));
          env(g, t + d, 0.01, 0.22, 1, 1, t + d + 0.12, 0.04);
        }
        break;
      }
      case 'click': {
        noiseHit(t, 0.35, 2500, 0.008, out, 'highpass');
        const g = gainNode(0, out); const o = osc('sine', 160, t, t + 0.12, g);
        o.frequency.exponentialRampToValueAtTime(70, t + 0.06);
        env(g, t, 0.002, 0.15, 0.02, 0, t + 0.04, 0.03);
        break;
      }
      case 'whoosh': {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2;
        f.frequency.setValueAtTime(400, t); f.frequency.exponentialRampToValueAtTime(2400, t + 0.35);
        const g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.06, t + 0.15); g.gain.linearRampToValueAtTime(0, t + 0.4);
        src.connect(f); f.connect(g); g.connect(out); src.start(t); src.stop(t + 0.45);
        break;
      }
      case 'sent': {
        const g = gainNode(0, out);
        const o = osc('sine', 880, t, t + 0.25, g); o.frequency.exponentialRampToValueAtTime(1320, t + 0.08);
        env(g, t, 0.004, 0.08, 0.06, 0, t + 0.12, 0.05);
        break;
      }
      default: break;
    }
  },

  // 測試用
  get musicGain() { return musicBus ? musicBus.gain.value : null; },
  get activePlayers() { return players.size; },
  _compileAll() { return Object.keys(TRACKS).map(id => ({ id, notes: compile(id).events.length })); },
};

return { audio };
})();

// ── storage.js ──
__m["storage.js"] = (function () {
// localStorage 小幫手：所有 key 都加 mentaiko2_ 前綴；任何讀寫失敗都不影響遊戲，只是不存檔。
const PREFIX = 'mentaiko2_';

function loadKey(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    if (raw == null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function saveKey(key, value) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function removeKey(key) {
  try { window.localStorage.removeItem(PREFIX + key); } catch { /* 無法存取就算了 */ }
}

function clearAllKeys(keep = []) {
  try {
    const ls = window.localStorage;
    const keys = [];
    for (let i = 0; i < ls.length; i++) {
      const k = ls.key(i);
      if (k && k.startsWith(PREFIX) && !keep.includes(k.slice(PREFIX.length))) keys.push(k);
    }
    keys.forEach(k => ls.removeItem(k));
  } catch { /* 無法存取就算了 */ }
}

const DEFAULT_SETTINGS = { bgm: 70, sfx: 80, muted: false, speed: 'mid', auto: 20 };

function loadSettings() {
  const s = loadKey('settings', {});
  return { ...DEFAULT_SETTINGS, ...(s && typeof s === 'object' ? s : {}) };
}

return { loadKey, saveKey, removeKey, clearAllKeys, DEFAULT_SETTINGS, loadSettings };
})();

// ── game.js ──
__m["game.js"] = (function () {
// 遊戲進行中的一切：執行劇情事件、舞台、背景、手機、分割畫面、選項、存檔。
const STORY = __m["story.js"].default;
const { audio } = __m["audio.js"];
const { loadKey, saveKey, removeKey } = __m["storage.js"];

const $ = (sel, root = document) => root.querySelector(sel);
const ABORT = { abort: true };
const SPEEDS = { slow: 70, mid: 38, fast: 16, instant: 0 };
// 語柔一律站右邊（分割畫面在下半部的右邊），其他人站左邊
const PREF_SIDE = { yurou: 'R', lingling: 'L', orm: 'L', gen: 'L', aguo: 'L' };
const CH_INDEX = Object.fromEntries(STORY.chapters.map((c, i) => [c.id, i]));
const ALL_SPRITES = Object.values(STORY.characters).flatMap(c => c.sprites);

const spriteSrc = id => `assets/sprites/${id}.webp`;
// 同一角色各張表情圖的對齊微調（k：大小倍率、dx：水平位移 % 圖寬、dy：垂直位移 % 圖高），
// 由頭和肩膀輪廓對齊算出來，基準圖是 yurou_happy、lingling_smile、orm_seductive、aguo_bunnysmile、gen_haughty。
const SPRITE_FIX = {"yurou_determined":{"k":0.99,"dx":2.25,"dy":0.0},"yurou_moved":{"k":0.98,"dx":1.5,"dy":0.0},"yurou_shocked":{"k":0.99,"dx":1.43,"dy":0.34},"yurou_shy":{"k":0.99,"dx":1.98,"dy":0.34},"yurou_sparkle":{"k":1.0,"dx":1.44,"dy":0.0},"lingling_domineering":{"k":1.005,"dx":0.0,"dy":0.0},"lingling_gentle":{"k":1.005,"dx":0.0,"dy":0.0},"lingling_scheming":{"k":1.005,"dx":0.0,"dy":0.0},"lingling_surprised":{"k":0.995,"dx":0.0,"dy":0.0},"orm_lonely":{"k":1.005,"dx":0.0,"dy":0.0},"orm_serious":{"k":1.005,"dx":0.0,"dy":0.0},"orm_smirk":{"k":1.005,"dx":0.0,"dy":0.0},"orm_surprised":{"k":0.985,"dx":0.0,"dy":0.34},"aguo_serious":{"k":1.005,"dx":0.0,"dy":0.0},"gen_flirty":{"k":0.995,"dx":0.6,"dy":0.0},"gen_moved":{"k":0.99,"dx":0.61,"dy":0.0},"gen_shaken":{"k":0.995,"dx":0.6,"dy":0.0},"gen_shy":{"k":0.99,"dx":0.61,"dy":0.0},"gen_sneer":{"k":1.005,"dx":0.0,"dy":0.0},"gen_surprised":{"k":0.99,"dx":0.0,"dy":0.0}};
function applySpriteFix(node, id) {
  const f = SPRITE_FIX[id] || {};
  node.style.setProperty('--k', f.k ?? 1);
  node.style.setProperty('--dx', f.dx ?? 0);
  node.style.setProperty('--dy', f.dy ?? 0);
}
// 變暗用的立繪複本：同一張圖（瀏覽器已經載過，不會再下載一次），換表情時跟著換
function setShade(shade, id) {
  shade.src = spriteSrc(id);
  shade.dataset.sprite = id;
  applySpriteFix(shade, id);
}
const bgSrc = id => `assets/bg/${id}.jpg`;
const cgSrc = id => `assets/cg/${id}.jpg`;

// ───────────── 圖片預先載入 ─────────────
// 手機網路慢的時候，圖片會在台詞出現後才一格一格載入（人物晚出現、背景從上往下畫出來）。
// 所以每一幕開始前，先把這一幕會用到的背景、立繪、CG 全部下載並解碼好再開演。
const imgCache = new Map();   // 網址 → Promise<boolean>
const imgKeep = [];           // 留住 Image 物件，解碼好的圖才不會被丟掉
function loadImage(src) {
  let p = imgCache.get(src);
  if (!p) {
    p = new Promise(res => {
      const i = new Image();
      i.onload = () => (i.decode ? i.decode() : Promise.resolve()).then(() => res(true), () => res(true));
      i.onerror = () => res(false);
      i.src = src;
      imgKeep.push(i);
    });
    imgCache.set(src, p);
  }
  return p;
}
// 語柔的手機：頭像是信天翁「明太子」，自拍是抱著明太子的照片
const AVATAR_YUROU = 'assets/ui/albatross_avatar.webp';
const SELFIE_YUROU = 'assets/ui/selfie_yurou.webp';
function chapterImages(ch) {
  const set = new Set();
  for (const e of ch.events) {
    if (e.bg) set.add(bgSrc(e.bg));
    if (e.sprite) set.add(spriteSrc(e.sprite));
    if (e.cg) set.add(cgSrc(e.cg));
    if (e.t === 'pov' && e.mode === 'split') { set.add(bgSrc('sougetsu_room')); set.add(bgSrc('living_room_night')); }
    if (e.t === 'choice' && e.tag === '語柔的訊息') { set.add(AVATAR_YUROU); set.add(SELFIE_YUROU); }
    if (e.t === 'ending') {
      set.add(bgSrc(STORY.ending.bg));
      for (const egg of STORY.ending.eggs) { if (egg.sprite) set.add(spriteSrc(egg.sprite)); if (egg.cg) set.add(cgSrc(egg.cg)); }
    }
  }
  return [...set];
}
const chapterLoads = new Map();
// 回傳 { promise, total, loaded, done }；同一幕只會載一次。最多等 25 秒，網路再差也會繼續玩。
function ensureChapter(ch) {
  let r = chapterLoads.get(ch.id);
  if (r) return r;
  const urls = chapterImages(ch);
  r = { total: urls.length, loaded: 0, done: false };
  const all = Promise.all(urls.map(u => loadImage(u).then(() => { r.loaded++; })));
  r.promise = Promise.race([all, new Promise(res => setTimeout(res, 25000))]).then(() => { r.done = true; });
  chapterLoads.set(ch.id, r);
  return r;
}

function freshState(aff = 0) {
  return {
    chapter: STORY.chapters[0].id, idx: 0, aff,
    bg: null, blur: 0, wake: 0, lampDim: false, black: false,
    bgm: null, stage: {}, lastSprite: {}, spoke: {}, tick: 0,
    split: false, interlude: false, snow: false,
    phone: { open: false, contact: '', thread: '' }, threads: {},
    log: [],
  };
}

function createGame(ui) {
  // ui：{ ts, settings(), confirm(msg, ok, cancel), toast(msg), openSettings(), onExit(), onNewGame(), onStateChange() }
  const el = {
    game: $('#game'), play: $('#screen-play'), bgA: $('#bg-a'), bgB: $('#bg-b'), bgLayer: $('#bg-layer'), tint: $('#night-tint'),
    stage: $('#stage'), split: $('#split'), snow: $('#snow'), vignette: $('#vignette'), blackout: $('#blackout'),
    phone: $('#phone'), phoneContact: $('.phone-contact'), phoneMsgs: $('.phone-msgs'), phoneReplies: $('.phone-replies'),
    dialog: $('#dialog'), name: $('.nameplate'), text: $('.dialog-text'), choices: $('#choices'),
    aff: $('#affection'), affNum: $('.aff-num'), menu: $('#menu'), log: $('#log'), logList: $('.log-list'),
    pov: $('#pov'), povName: $('.pov-name'), card: $('#chapter-card'), cardName: $('.cc-name'), cardTitle: $('.cc-title'),
    back: $('#btn-back'), loading: $('#loading'), loadingNum: $('#loading .ld-num'),
    cg: $('#cg-view'), cgImg: $('#cg-view img'), ending: $('#ending'), mute: $('#btn-mute'),
  };
  // 對話框裡有沒有字，記在 #screen-play 上（手機的位置跟著它變；只用來擋人物下緣的空白框不算）
  new MutationObserver(() => el.play.classList.toggle('dialog-on', el.dialog.classList.contains('show') && !el.dialog.classList.contains('idle')))
    .observe(el.dialog, { attributes: true, attributeFilter: ['class'] });
  // 舊瀏覽器不支援 overflow: clip 時，畫面被捲動就立刻拉回來
  el.play.addEventListener('scroll', () => { if (el.play.scrollLeft || el.play.scrollTop) { el.play.scrollLeft = 0; el.play.scrollTop = 0; } });
  const slotEl = {};
  document.querySelectorAll('#screen-play .slot').forEach(s => { slotEl[s.dataset.slot] = s; });

  let state = freshState();
  let session = 0;
  let paused = 0;
  let pending = null;        // 等待玩家前進：{ resolve, reject, wasRead, len }
  let typing = null;         // 打字中：{ finish }
  let cgWait = null;
  let auto = false, skip = false;
  let autoTimer = null;
  let restoring = false;
  let bgFront = el.bgA;
  let snowAnim = null;
  let lastWaiting = '';
  let history = [];          // 上一句：每一句台詞／選項當下的進度（和「繼續遊戲」的存檔同一種）

  // ───────────── 小工具 ─────────────
  const T = ms => ms * ui.ts;
  function wait(ms) {
    const my = session;
    return new Promise((res, rej) => setTimeout(() => (my === session ? res() : rej(ABORT)), T(ms)));
  }
  const nextFrame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  function setWaiting(kind) { lastWaiting = kind; el.game.dataset.waiting = kind; syncBack(); ui.onStateChange && ui.onStateChange(); }
  const chapterOf = id => STORY.chapters[CH_INDEX[id]];

  // ───────────── 存檔與進度 ─────────────
  function persist(idx) {
    state.idx = idx;
    const copy = JSON.parse(JSON.stringify(state));
    copy.log = copy.log.slice(-300);
    saveKey('save', { v: 1, time: Date.now(), state: copy });
    el.game.dataset.chapter = state.chapter;
    el.game.dataset.idx = idx;
    return copy;
  }
  // ───────────── 上一句 ─────────────
  function remember(copy) {
    const last = history[history.length - 1];
    if (last && last.chapter === copy.chapter && last.idx === copy.idx) history[history.length - 1] = copy;
    else { history.push(copy); if (history.length > 150) history.shift(); }
    syncBack();
  }
  function syncBack() {
    el.back.disabled = !(history.length >= 2 && ['line', 'typing', 'choice'].includes(lastWaiting));
  }
  function goBack() {
    if (paused || el.back.disabled || history.length < 2) return;
    history.pop();
    audio.sfx('pop');
    restoreSnapshot(history[history.length - 1]);
  }
  // 把畫面直接還原到某一句（讀檔和上一句共用）：對話框不做淡入，人物的下緣不會露出來
  function restoreSnapshot(snap) {
    resetView();
    state = { ...freshState(), ...JSON.parse(JSON.stringify(snap)) };
    const chIdx = CH_INDEX[state.chapter];
    el.game.dataset.chapter = state.chapter;
    el.dialog.style.transition = 'none';
    applyState();
    void el.dialog.offsetWidth;
    requestAnimationFrame(() => requestAnimationFrame(() => { el.dialog.style.transition = ''; }));
    restoring = true;
    run(chIdx, state.idx || 0, true);
  }
  function markRead(chId, idx) {
    const read = loadKey('read', {});
    const arr = Array.isArray(read[chId]) ? read[chId] : [];
    const was = arr.includes(idx);
    if (!was) { arr.push(idx); read[chId] = arr; saveKey('read', read); }
    return was;
  }
  function unlockChapter(id) {
    const u = loadKey('unlocked', []);
    if (!u.includes(id)) { u.push(id); saveKey('unlocked', u); }
  }
  function unlockCg(id) {
    const u = loadKey('cgs', []);
    if (!u.includes(id)) { u.push(id); saveKey('cgs', u); }
  }

  // ───────────── 背景 ─────────────
  function setBg(id, filter, instant = false) {
    state.bg = { id, filter: filter || null };
    const next = bgFront === el.bgA ? el.bgB : el.bgA;
    const prev = bgFront;
    next.style.backgroundImage = `url("${bgSrc(id)}")`;
    if (instant) {
      next.style.transition = prev.style.transition = 'none';
      next.classList.add('show'); prev.classList.remove('show');
      void next.offsetWidth;
      next.style.transition = prev.style.transition = '';
    } else {
      next.style.zIndex = 2; prev.style.zIndex = 1;
      next.classList.add('show');
      const my = session;
      setTimeout(() => { if (my === session && bgFront === next) prev.classList.remove('show'); }, T(650));
    }
    bgFront = next;
    el.tint.classList.toggle('night', state.bg.filter === 'night');
    applyBgFilter();
  }
  function applyBgFilter() {
    const f = state.bg ? state.bg.filter : null;
    let b = f === 'night' ? 0.5 : f === 'dim' ? 0.8 : 1;
    if (state.lampDim) b = 0.25;
    const parts = [`brightness(${b})`];
    if (f === 'night') parts.push('saturate(0.85)');
    if (state.blur > 0) parts.push(`blur(${state.blur}px)`);
    el.bgLayer.style.filter = parts.join(' ');
  }

  // ───────────── 舞台與立繪 ─────────────
  function poolFor(char) {
    if (state.split) return char === 'yurou' ? ['B'] : ['TL', 'TR'];
    return ['L', 'R'];
  }
  function placeChar(char) {
    const pool = poolFor(char);
    if (char === 'yurou' && pool.includes('R')) {
      // 語柔固定在右邊：右邊原本的人移到左邊（左邊也有人時，留下比較近說過話的那個）
      const r = state.stage.R, l = state.stage.L;
      if (r && r.char !== 'yurou') {
        const keepL = l && l.char !== 'yurou' && (state.spoke[l.char] || 0) >= (state.spoke[r.char] || 0);
        if (!keepL) { state.stage.L = r; renderSlot('L', r); }
      } else if (l && l.char === 'yurou') { delete state.stage.L; renderSlot('L', null); }
      return 'R';
    }
    // 語柔站右邊時，其他人只能用左邊（不會把語柔擠走）
    if (pool.includes('R') && state.stage.R && state.stage.R.char === 'yurou') pool.splice(pool.indexOf('R'), 1);
    const here = pool.find(s => state.stage[s] && state.stage[s].char === char);
    if (here) return here;
    const prefSide = PREF_SIDE[char] || 'L';
    const pref = pool.length === 1 ? pool[0] : pool.find(s => s.endsWith(prefSide));
    if (!state.stage[pref]) return pref;
    const free = pool.find(s => !state.stage[s]);
    if (free) return free;
    // 滿了：優先讓配角退場，否則讓最久沒說話的人退場
    const ranked = pool.slice().sort((a, b) => {
      const ca = state.stage[a].char, cb = state.stage[b].char;
      const pa = ca === 'aguo' ? -1e9 : 0, pb = cb === 'aguo' ? -1e9 : 0;
      return (pa + (state.spoke[ca] || 0)) - (pb + (state.spoke[cb] || 0));
    });
    return ranked[0];
  }

  function renderSlot(slot, data, { hop = false, instant = false } = {}) {
    const host = slotEl[slot];
    const cur = host.querySelector('.fig:not(.leave)');
    if (!data) {
      if (cur) leaveFig(cur, instant);
      return;
    }
    const tall = STORY.characters[data.char] && STORY.characters[data.char].tall;
    if (cur && cur.dataset.char === data.char) {
      const wrap = cur.querySelector('.hop-wrap');
      const imgs = wrap.querySelectorAll('img:not(.shade)');
      const img = imgs[imgs.length - 1];
      if (!img || img.dataset.sprite !== data.sprite) {
        const n = new Image();
        n.src = spriteSrc(data.sprite); n.dataset.sprite = data.sprite; n.alt = '';
        applySpriteFix(n, data.sprite);
        const shade = wrap.querySelector('.shade');
        if (instant) { imgs.forEach(i => i.remove()); wrap.insertBefore(n, shade); setShade(shade, data.sprite); }
        else {
          // 換表情：新表情先在舊表情上面淡入，淡入完才把舊表情淡出再拿掉。
          // 兩張的姿勢不同的地方（例如手的位置）也是慢慢消失，不會突然跳掉。
          const older = [...imgs];
          n.className = 'fading';
          wrap.insertBefore(n, shade);
          const show = () => {
            setShade(shade, data.sprite);
            requestAnimationFrame(() => requestAnimationFrame(() => {
              n.classList.remove('fading');
              setTimeout(() => {
                older.forEach(i => i.classList.add('fading'));
                setTimeout(() => older.forEach(i => i.remove()), T(220));
              }, T(200));
            }));
          };
          loadImage(n.src).then(() => (n.decode ? n.decode() : null)).then(show, show);
        }
      }
      if (hop) { cur.classList.remove('hop'); void cur.offsetWidth; cur.classList.add('hop'); }
      return;
    }
    if (cur) leaveFig(cur, instant);
    const fig = document.createElement('div');
    fig.className = 'fig' + (tall ? ' tall' : '') + (instant ? '' : ' enter');
    fig.dataset.char = data.char;
    const wrap = document.createElement('div'); wrap.className = 'hop-wrap';
    const img = new Image(); img.src = spriteSrc(data.sprite); img.dataset.sprite = data.sprite; img.alt = '';
    applySpriteFix(img, data.sprite);
    const shade = new Image(); shade.className = 'shade'; shade.alt = '';
    setShade(shade, data.sprite);
    wrap.appendChild(img); wrap.appendChild(shade); fig.appendChild(wrap); host.appendChild(fig);
    if (!el.dialog.classList.contains('show')) hideDialog();   // 人物一上場，空的對話框就先出來擋住下緣
    if (!instant) loadImage(img.src).then(() => requestAnimationFrame(() => requestAnimationFrame(() => fig.classList.remove('enter'))));
    if (hop) fig.classList.add('hop');
  }
  function leaveFig(fig, instant) {
    if (instant) { fig.remove(); syncDialog(); return; }
    fig.classList.add('leave');
    setTimeout(() => { fig.remove(); syncDialog(); }, T(300));
  }
  function clearStage(instant = false) {
    state.stage = {};
    for (const s of Object.keys(slotEl)) renderSlot(s, null, { instant });
  }
  function renderStage(instant = true) {
    for (const s of Object.keys(slotEl)) renderSlot(s, state.stage[s] || null, { instant });
  }
  function setSpeaking(char, half) {
    document.querySelectorAll('#screen-play .fig:not(.leave)').forEach(f => {
      const on = char && f.dataset.char === char;
      f.classList.toggle('speaking', !!on);
      f.classList.toggle('dim', !on);
    });
    if (state.split) {
      $('.half.top').classList.toggle('dim', half === 'bottom');
      $('.half.bottom').classList.toggle('dim', half === 'top');
    }
  }

  // ───────────── 對話框與打字 ─────────────
  // 立繪只畫到腰或大腿，切口一直藏在對話框後面。所以畫面上還有人物時，對話框不收起來，只把字清空；
  // 人物都離場（淡出完、從畫面拿掉）之後，空的對話框才收起來。這樣永遠看不到沒有下半身的立繪。
  function figsOnStage(includeLeaving) {
    if (el.play.classList.contains('phone-on')) return false;   // 手機拿出來時人物已經淡掉，不用對話框擋
    return !!el.play.querySelector(includeLeaving ? '.fig' : '.fig:not(.leave)');
  }
  // 對話框配色依劇情調性（css/style.css 的 data-tone）
  const BG_TONE = { bedroom_morning: 'morning', home_kitchen: 'morning', aquarium: 'aqua', harbor_market: 'market',
    french_restaurant: 'sunset', living_room_night: 'night', office: 'office', sougetsu_room: 'tense', entrance: 'lamp' };
  function toneFor() {
    const ch = state.chapter, bg = state.bg && state.bg.id;
    if (ch === 'ch8') return 'lamp';                        // 終幕＋結局：深夜回家的暖燈
    if (state.split || ch === 'ch7') return 'thaw';         // 第七幕：用愛感化
    if (ch === 'ch6' && bg === 'home_kitchen') return 'lamp'; // 鴻門宴同一時間，家裡的廚房
    return BG_TONE[bg] || 'morning';
  }
  // 只在對話框要出現時換色，畫面上正在顯示的對話框不會突然變色
  function applyTone() { const t = toneFor(); if (el.game.dataset.tone !== t) el.game.dataset.tone = t; }
  function hideDialog() {
    el.dialog.classList.remove('done', 'prompt');
    if (figsOnStage(true)) {
      el.name.textContent = ''; el.text.textContent = '';
      el.dialog.classList.remove('narr');
      el.dialog.classList.toggle('in-split', state.split);
      if (!el.dialog.classList.contains('show')) applyTone();
      el.dialog.classList.add('show', 'idle');
    } else el.dialog.classList.remove('show', 'idle');
  }
  function syncDialog() {
    if (el.dialog.classList.contains('idle') && !figsOnStage(true)) el.dialog.classList.remove('show', 'idle', 'prompt');
  }
  function typeText(text) {
    const speed = skip ? 0 : SPEEDS[ui.settings().speed] ?? 38;
    el.text.textContent = '';
    if (!speed) { el.text.textContent = text; return Promise.resolve(); }
    return new Promise(res => {
      const t0 = performance.now();
      let shown = 0, done = false;
      const finish = () => { if (done) return; done = true; clearInterval(iv); el.text.textContent = text; typing = null; res(); };
      const iv = setInterval(() => {
        const n = Math.min(text.length, Math.floor((performance.now() - t0) / speed) + 1);
        if (n !== shown) { shown = n; el.text.textContent = text.slice(0, n); }
        if (n >= text.length) finish();
      }, 16);
      typing = { finish };
    });
  }
  async function showText(text, { name = '', narr = false, wasRead = false } = {}) {
    el.name.textContent = name;
    el.dialog.classList.toggle('narr', narr);
    el.dialog.classList.toggle('in-split', state.split);
    el.dialog.classList.remove('done', 'idle', 'prompt');
    if (!el.dialog.classList.contains('show') || el.game.dataset.tone !== toneFor()) applyTone();
    el.dialog.classList.add('show');
    setWaiting('typing');
    const my = session;
    await typeText(text);
    if (my !== session) throw ABORT;
    el.dialog.classList.add('done');
    await waitAdvance(wasRead, text.length);
  }
  function waitAdvance(wasRead, len) {
    setWaiting('line');
    return new Promise((resolve, reject) => {
      pending = { resolve, reject, wasRead, len };
      if (skip) {
        if (wasRead) scheduleAdvance(70);
        else { setSkip(false); ui.toast('已快轉到未讀的句子'); }
      }
      if (auto && !skip) scheduleAuto();
    });
  }
  function scheduleAdvance(ms) {
    clearTimeout(autoTimer);
    autoTimer = setTimeout(() => {
      if (!pending) return;
      if (paused) { pending.resumeAuto = true; return; }
      advance();
    }, ms);
  }
  function scheduleAuto() {
    if (!pending) return;
    const s = ui.settings();
    scheduleAdvance(s.auto * 100 + pending.len * 45);
  }
  function advance() {
    if (!pending) return;
    clearTimeout(autoTimer);
    const p = pending; pending = null;
    audio.sfx('pop');
    p.resolve();
  }

  // ───────────── 玩家輸入 ─────────────
  function onTap(e) {
    if (!el.play.classList.contains('active')) return;
    if (e && e.target.closest('#hud, #menu, #choices, .phone-replies, .panel, #modal, #ending .ending-score')) return;
    if (el.menu.classList.contains('show')) { toggleMenu(false); return; }
    if (paused) return;
    if (cgWait) { const c = cgWait; cgWait = null; c(); return; }
    if (typing) { typing.finish(); return; }
    if (pending) advance();
  }
  el.play.addEventListener('click', onTap);
  el.cg.addEventListener('click', () => { if (cgWait && el.play.classList.contains('active')) onTap(null); });
  document.addEventListener('keydown', e => {
    if (!el.play.classList.contains('active')) return;
    if (e.key === ' ' || e.key === 'Enter') {
      if ($('#modal').classList.contains('show') || $('#settings').classList.contains('show') || el.log.classList.contains('show')) return;
      e.preventDefault();
      onTap(null);
    } else if (e.key === 'Escape') {
      if (el.log.classList.contains('show')) closeLog();
      else if (el.menu.classList.contains('show')) toggleMenu(false);
    }
  });

  function pause() { paused++; clearTimeout(autoTimer); }
  function resume() {
    paused = Math.max(0, paused - 1);
    if (!paused && pending) {
      if (skip && pending.wasRead) scheduleAdvance(70);
      else if (auto) scheduleAuto();
    }
  }

  // ───────────── HUD、選單、紀錄 ─────────────
  function setAff(n, animate) {
    el.affNum.textContent = n;
    el.game.dataset.aff = n;
    if (!animate) return;
    el.aff.classList.remove('pop'); void el.aff.offsetWidth; el.aff.classList.add('pop');
    const f = document.createElement('span');
    f.className = 'aff-float'; f.textContent = `♥ +${animate}`;
    el.aff.appendChild(f);
    setTimeout(() => f.remove(), 2500);
    // 幾顆小愛心從愛心旁邊輕輕飄上去
    [-1, 0, 1].forEach((d, i) => {
      const p = document.createElement('span');
      p.className = 'aff-spark'; p.textContent = '♥';
      p.style.left = `${18 + i * 4}%`; p.style.setProperty('--sx', `${d * 3}cqw`);
      p.style.animationDelay = `${i * 140}ms`;
      el.aff.appendChild(p);
      setTimeout(() => p.remove(), 1900);
    });
    audio.sfx('love');
  }
  function toggleMenu(show) {
    const on = show ?? !el.menu.classList.contains('show');
    if (on === el.menu.classList.contains('show')) return;
    el.menu.classList.toggle('show', on);
    if (on) { pause(); syncMenu(); } else resume();
  }
  function syncMenu() {
    for (const [k, v] of [['auto', auto], ['skip', skip]]) {
      const st = el.menu.querySelector(`[data-menu="${k}"] .state`);
      st.textContent = v ? 'ON' : 'OFF'; st.classList.toggle('on', v);
    }
    el.play.classList.toggle('auto', auto);
    el.play.classList.toggle('skip', skip);
  }
  function setAuto(v) { auto = v; if (v) skip = false; syncMenu(); }
  function setSkip(v) { skip = v; if (v) auto = false; syncMenu(); if (v && typing) typing.finish(); }
  function openLog() {
    el.logList.innerHTML = '';
    if (!state.log.length) el.logList.innerHTML = '<p class="log-empty">還沒有對話紀錄</p>';
    for (const item of state.log) {
      const d = document.createElement('div');
      d.className = `log-item ${item.k}`;
      if (item.n) { const b = document.createElement('b'); b.textContent = item.n; d.appendChild(b); }
      d.appendChild(document.createTextNode(item.t));
      el.logList.appendChild(d);
    }
    el.log.classList.add('show');
    el.logList.scrollTop = el.logList.scrollHeight;
    pause();
  }
  function closeLog() { if (el.log.classList.contains('show')) { el.log.classList.remove('show'); resume(); } }
  function addLog(k, n, t) {
    if (restoring) { const l = state.log[state.log.length - 1]; if (l && l.k === k && l.n === n && l.t === t) return; }
    state.log.push({ k, n, t });
    if (state.log.length > 400) state.log.shift();
  }

  el.menu.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    const what = b.dataset.menu;
    toggleMenu(false);
    if (what === 'log') openLog();
    else if (what === 'auto') { setAuto(!auto); if (auto && pending) scheduleAuto(); ui.toast(auto ? '自動播放：開' : '自動播放：關'); }
    else if (what === 'skip') { setSkip(!skip); if (skip && pending && pending.wasRead) scheduleAdvance(70); ui.toast(skip ? '快轉已讀的句子' : '快轉：關'); }
    else if (what === 'settings') { pause(); ui.openSettings(() => resume()); }
    else if (what === 'home') askHome();
  });
  $('#btn-menu').addEventListener('click', e => { e.stopPropagation(); audio.sfx('pop'); toggleMenu(); });
  el.mute.addEventListener('click', e => { e.stopPropagation(); ui.toggleMute(); });
  el.back.addEventListener('click', e => { e.stopPropagation(); goBack(); });
  el.log.querySelector('[data-action="close-log"]').addEventListener('click', closeLog);
  el.ending.querySelector('[data-action="end-home"]').addEventListener('click', () => { audio.sfx('ding'); exit(); });
  el.ending.querySelector('[data-action="end-again"]').addEventListener('click', () => { audio.sfx('ding'); ui.onNewGame(); });

  async function askHome() {
    if (el.ending.classList.contains('score-on')) { exit(); return; }
    toggleMenu(false);
    pause();
    const yes = await ui.confirm('要回到主畫面嗎？目前進度已自動儲存。', '回主畫面', '繼續遊戲');
    if (yes) exit(); else resume();
  }

  // ───────────── 疊層：章節卡、視角切換、CG ─────────────
  async function chapterCard(ch, ready) {
    el.cardName.textContent = ch.name;
    el.cardTitle.textContent = ch.title;
    el.card.classList.add('on');
    await wait(1200);
    if (ready && !ready.done) {
      const my = session;
      showLoading(ready);
      await ready.promise;
      hideLoading();
      if (my !== session) throw ABORT;
    }
    el.card.classList.remove('on');
    await wait(300);
  }
  async function showCg(id, { unlock = true } = {}) {
    hideDialog();
    el.cgImg.src = cgSrc(id);
    el.cg.classList.add('show');
    await nextFrame();
    el.cg.classList.add('visible');
    if (unlock) unlockCg(id);
    setWaiting('cg');
    await wait(1200);
    await new Promise(res => { cgWait = res; });
    el.cg.classList.remove('visible');
    await wait(500);
    el.cg.classList.remove('show');
  }

  // ───────────── 手機 ─────────────
  function renderPhone() {
    const name = String(state.phone.contact || '').replace(/\s*🐣/u, '');   // 舊存檔裡的名字帶小雞
    el.phoneContact.textContent = '';
    if (state.phone.thread === 'yurou') {
      const a = new Image(); a.className = 'phone-avatar'; a.src = AVATAR_YUROU; a.alt = '';
      el.phoneContact.appendChild(a);
    }
    el.phoneContact.appendChild(document.createTextNode(name));
    el.phoneMsgs.innerHTML = '';
    const msgs = state.threads[state.phone.thread] || [];
    for (const m of msgs.slice(-4)) el.phoneMsgs.appendChild(msgEl(m, true));
  }
  function msgEl(m, older) {
    const d = document.createElement('div');
    // 這是玲玲的手機：訊息都是對方（語柔、Orm）傳來的，一律放左邊
    d.className = `msg them${older ? ' older' : ''}`;
    if (m.photo || m.text === '📷 抱著明太子的自拍') {
      d.classList.add('photo');
      const img = new Image(); img.className = 'ph-img'; img.src = SELFIE_YUROU; img.alt = '語柔的自拍：抱著明太子';
      d.appendChild(img);
    } else d.textContent = m.text;
    return d;
  }
  async function openPhone(contact, thread) {
    if (state.phone.open && state.phone.thread === thread) return;
    if (state.phone.open) await closePhone();
    state.phone = { open: true, contact, thread };
    renderPhone();
    el.phone.classList.remove('leaving', 'with-replies');
    el.phone.classList.add('show');
    el.game.dataset.phone = thread;
    audio.sfx('whoosh');
    // 傳訊息時：人物和背景淡淡退到後面，畫面只留手機；人物淡完才收掉空的對話框
    el.play.classList.add('phone-on');
    // 手機一路滑到畫面正中間；人物淡完以後才收起空白的對話框，下緣不會露出來
    if (el.dialog.classList.contains('show')) { el.dialog.classList.add('idle'); el.dialog.classList.remove('done'); el.name.textContent = ''; el.text.textContent = ''; }
    await wait(420);
    hideDialog();
    await wait(130);
  }
  async function closePhone() {
    if (!state.phone.open) return;
    state.phone = { open: false, contact: '', thread: '' };
    el.phone.classList.add('leaving');
    el.phoneReplies.classList.remove('show');
    el.game.dataset.phone = '';
    await wait(500);
    el.phone.classList.remove('show', 'leaving', 'with-replies');
    // 收起手機：先讓對話框出來，人物再淡回來，下緣不會露出來
    el.play.classList.remove('phone-on');
    if (!el.dialog.classList.contains('show')) hideDialog();
  }
  function pushMsg(thread, m) {
    (state.threads[thread] = state.threads[thread] || []).push(m);
    const node = msgEl(m, false);
    el.phoneMsgs.appendChild(node);
    while (el.phoneMsgs.children.length > 6) el.phoneMsgs.firstChild.remove();
    return node;
  }

  // ───────────── 分割畫面 ─────────────
  async function enterSplit(instant = false) {
    clearStage(instant);
    state.split = true;
    el.split.querySelector('.top .half-bg').style.backgroundImage = `url("${bgSrc(state.bg ? state.bg.id : 'sougetsu_room')}")`;
    el.split.querySelector('.bottom .half-bg').style.backgroundImage = `url("${bgSrc('living_room_night')}")`;
    el.game.dataset.split = '1';
    if (instant) { el.split.classList.add('on'); return; }
    el.split.classList.add('entering', 'on');
    audio.sfx('whoosh');
    await nextFrame();
    el.split.classList.remove('entering');
    await wait(750);
  }
  async function exitSplit() {
    clearStage();
    el.split.classList.add('entering');
    await wait(700);
    el.split.classList.remove('on', 'entering');
    $('.half.top').classList.remove('dim'); $('.half.bottom').classList.remove('dim');
    state.split = false;
    el.game.dataset.split = '';
  }

  // ───────────── 飄雪 ─────────────
  function setSnow(on) {
    state.snow = on;
    el.snow.classList.toggle('on', on);
    if (on && !snowAnim) startSnow();
  }
  function startSnow() {
    const c = el.snow, g = c.getContext('2d');
    const flakes = [];
    let w = 0, h = 0, last = performance.now();
    const fit = () => { const r = c.getBoundingClientRect(); const d = Math.min(2, window.devicePixelRatio || 1); w = c.width = Math.max(1, r.width * d); h = c.height = Math.max(1, r.height * d); };
    fit();
    for (let i = 0; i < 90; i++) flakes.push({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 2.2, s: 0.02 + Math.random() * 0.05, p: Math.random() * 6.28 });
    const step = now => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!state.snow && !c.classList.contains('on')) { snowAnim = null; g.clearRect(0, 0, w, h); return; }
      if (c.width !== Math.round(c.getBoundingClientRect().width * Math.min(2, window.devicePixelRatio || 1))) fit();
      g.clearRect(0, 0, w, h);
      const k = w / 390;
      for (const f of flakes) {
        f.y += f.s * dt * 2.2; f.p += dt * 1.3;
        if (f.y > 1.02) { f.y = -0.02; f.x = Math.random(); }
        const x = (f.x + Math.sin(f.p) * 0.012) * w, y = f.y * h;
        g.beginPath(); g.fillStyle = `rgba(255,255,255,${0.55 + f.r / 6})`;
        g.arc(x, y, f.r * k, 0, 6.283); g.fill();
      }
      snowAnim = requestAnimationFrame(step);
    };
    snowAnim = requestAnimationFrame(step);
  }

  // ───────────── 事件執行 ─────────────
  async function doScene(ev, instant) {
    clearStage(instant);
    hideDialog();
    state.black = false; state.lampDim = false;
    el.blackout.classList.remove('on');
    state.blur = ev.wake ? 6 : 0;
    state.wake = ev.wake ? 3 : 0;
    el.bgLayer.classList.remove('waking');
    setBg(ev.bg, ev.filter, instant);
    if (ev.bgm) { state.bgm = ev.bgm; audio.play(ev.bgm); }
    el.game.dataset.bg = ev.bg;
    if (!instant) await wait(650);
  }

  async function doPov(ch, idx, ev) {
    hideDialog();
    if (ev.mode === 'split') { await enterSplit(); return idx + 1; }
    if (ev.mode === 'splitEnd') { await exitSplit(); return idx + 1; }
    const short = ev.mode === 'short';
    el.pov.classList.toggle('corner', short);
    el.povName.textContent = ev.name || '';
    el.pov.classList.add('on');
    await wait(short ? 350 : 550);
    clearStage(true);
    if (state.phone.open) { state.phone.open = false; el.phone.classList.remove('show', 'leaving'); }
    state.interlude = short;
    el.vignette.classList.toggle('on', short);
    el.pov.classList.add('name');
    // 黑幕底下先把下一個場景換好
    let next = idx + 1;
    if (ch.events[next] && ch.events[next].t === 'scene') { await doScene(ch.events[next], true); next++; }
    await wait(short ? 700 : 1300);
    el.pov.classList.remove('name');
    await wait(200);
    el.pov.classList.remove('on');
    await wait(450);
    return next;
  }

  async function doEffect(ev) {
    hideDialog();
    switch (ev.kind) {
      case 'phoneBuzz':
        el.play.classList.remove('shake'); void el.play.offsetWidth; el.play.classList.add('shake');
        audio.sfx('buzz');
        try { if (navigator.vibrate) navigator.vibrate([80, 60, 80]); } catch { /* 不支援就略過 */ }
        await wait(320);
        el.play.classList.remove('shake');
        await openPhone('語柔', 'yurou');
        break;
      case 'fadeBlack':
        if (ev.lamp) {
          state.lampDim = true; applyBgFilter();
          await wait(700);
          audio.sfx('click');
        }
        if (ev.bgmFade) { audio.fadeOut(1.2); state.bgm = null; }
        state.black = true;
        el.blackout.classList.add('on');
        await wait(1100);
        break;
      case 'cg':
        await showCg(ev.cg);
        break;
      case 'shake':
        el.play.classList.add('shake'); await wait(320); el.play.classList.remove('shake');
        break;
      case 'flash':
        el.blackout.style.background = '#fff'; el.blackout.classList.add('on'); await wait(400);
        el.blackout.classList.remove('on'); await wait(600); el.blackout.style.background = '';
        break;
      default: break;
    }
  }

  function wakeStep() {
    if (state.wake > 0) {
      state.wake--;
      state.blur = Math.round((6 * state.wake) / 3);
      el.bgLayer.classList.add('waking');
      applyBgFilter();
    }
  }

  async function doSpeech(ch, idx, ev) {
    if (state.phone.open && ev.t !== 'phone' && state.phone.thread === 'orm') await closePhone();
    wakeStep();
    state.tick++;
    let half = null;
    if (ev.t === 'line' && ev.char) {
      const slot = placeChar(ev.char);
      const sprite = ev.sprite || state.lastSprite[ev.char] || STORY.characters[ev.char].defaultSprite;
      state.lastSprite[ev.char] = sprite;
      state.spoke[ev.char] = state.tick;
      state.stage[slot] = { char: ev.char, sprite };
      renderSlot(slot, state.stage[slot], { hop: !!ev.hop && !restoring });
      half = ev.char === 'yurou' ? 'bottom' : 'top';
      setSpeaking(ev.char, half);
    } else {
      half = ev.t === 'narr' ? (ev.who === '語柔' ? 'bottom' : 'top') : 'top';
      setSpeaking(null, half);
    }
    el.game.dataset.stage = JSON.stringify(state.stage);
    remember(persist(idx));
    const wasRead = markRead(ch.id, idx);
    if (ev.t === 'phone') {
      addLog('phone', ev.from, ev.text);
      await openPhone(ev.from, ev.from === 'Orm' ? 'orm' : ev.from);
      hideDialog();
      el.phoneReplies.innerHTML = '<p class="hint">點擊畫面繼續 ▼</p>';
      el.phoneReplies.classList.add('show');
      if (!restoring) {
        const typingBubble = pushMsg(state.phone.thread, { me: false, text: '・・・' });
        typingBubble.classList.add('typing');
        state.threads[state.phone.thread].pop();
        await wait(skip ? 100 : 650);
        typingBubble.remove();
      }
      const already = (state.threads[state.phone.thread] || []).some(m => m.text === ev.text);
      if (!already) { pushMsg(state.phone.thread, { me: false, text: ev.text }); audio.sfx('sent'); }
      else if (restoring) renderPhone();
      restoring = false;
      await waitAdvance(wasRead, ev.text.length);
      el.phoneReplies.classList.remove('show');
      return idx + 1;
    }
    if (ev.t === 'narr') addLog('narr', '', ev.text);
    else addLog('line', ev.who, `「${ev.text}」`);
    restoring = false;
    await showText(ev.text, { name: ev.t === 'line' ? ev.who : '', narr: ev.t === 'narr', wasRead });
    return idx + 1;
  }

  async function doChoice(ch, idx, ev) {
    hideDialog();
    remember(persist(idx));
    restoring = false;
    if (skip) { setSkip(false); }
    const msgMode = ev.tag === '語柔的訊息';
    const inSplit = ev.tag === '語柔的回答' && state.split;
    if (msgMode) {
      if (!state.phone.open || state.phone.thread !== 'yurou') {
        audio.sfx('buzz');
        try { if (navigator.vibrate) navigator.vibrate([80, 60, 80]); } catch { /* 略過 */ }
        await openPhone('語柔', 'yurou');
      }
    }
    if (inSplit) setSpeaking(null, 'bottom');
    const pick = await new Promise(resolve => {
      const host = msgMode ? el.phoneReplies : el.choices;
      host.innerHTML = '';
      if (msgMode) {
        el.phone.classList.add('with-replies');
        const h = document.createElement('p'); h.className = 'hint'; h.textContent = ev.q; host.appendChild(h);
      } else if (inSplit) {
        const q = document.createElement('div'); q.className = 'question'; q.textContent = ev.q; host.appendChild(q);
      } else {
        // 題目寫在對話框裡：對話框也順便蓋住立繪的切口
        el.name.textContent = ''; el.text.textContent = ev.q;
        el.dialog.classList.remove('narr', 'idle', 'done', 'in-split');
        applyTone();
        el.dialog.classList.add('show', 'prompt');
      }
      el.choices.classList.toggle('in-split', inSplit);
      el.choices.classList.toggle('in-box', !inSplit && !msgMode);
      ev.options.forEach((o, i) => {
        const b = document.createElement('button');
        b.className = msgMode ? 'reply-btn' : 'choice-btn';
        b.dataset.choice = o.key;
        if (msgMode) {
          b.textContent = o.msg;
          if (o.attach) { const a = document.createElement('span'); a.className = 'att'; a.textContent = `📎 ${o.attach}`; b.appendChild(a); }
        } else b.textContent = o.text;
        b.addEventListener('click', e => {
          e.stopPropagation();
          if (paused || host.dataset.locked) return;
          host.dataset.locked = '1';
          b.classList.add('picked');
          host.querySelectorAll('button').forEach(x => { if (x !== b) x.classList.add('faded'); });
          audio.sfx('ding');
          resolve(i);
        });
        host.appendChild(b);
      });
      delete host.dataset.locked;
      host.classList.add('show');
      setWaiting('choice');
    });
    const opt = ev.options[pick];
    addLog('choice', '', msgMode ? `📱「${opt.msg}」` : opt.text);
    await wait(260);
    el.choices.classList.remove('show', 'in-split', 'in-box');
    el.phoneReplies.classList.remove('show');
    el.choices.innerHTML = '';
    el.phoneReplies.innerHTML = '';
    el.phone.classList.remove('with-replies');
    if (el.dialog.classList.contains('prompt')) hideDialog();
    state.aff += opt.score;
    setAff(state.aff, opt.score);
    if (msgMode) {
      await wait(200);
      pushMsg('yurou', { me: false, text: opt.msg });
      audio.sfx('sent');
      if (opt.attach) {
        await wait(350);
        const m = { me: false, photo: 'selfie', text: '📷 抱著明太子的自拍' };
        el.phoneMsgs.appendChild(msgEl(m, false));
        state.threads.yurou.push(m);
      }
      await wait(1000);
    } else {
      await wait(400);
    }
    return opt.start;
  }

  async function doEnding() {
    hideDialog();
    setWaiting('ending');
    if (state.phone.open) await closePhone();
    el.blackout.classList.add('on');
    audio.play(STORY.ending.bgm, 2);
    state.bgm = STORY.ending.bgm;
    await wait(1100);
    clearStage(true);
    if (state.split) { el.split.classList.remove('on'); state.split = false; }
    state.interlude = false; el.vignette.classList.remove('on');
    state.lampDim = false; state.blur = 0;
    setBg(STORY.ending.bg, null, true);
    el.game.dataset.bg = STORY.ending.bg;
    setSnow(false);   // 結局畫面不下雪
    el.blackout.classList.remove('on');
    state.black = false;
    el.play.classList.add('no-hud');
    $('.he', el.ending).textContent = STORY.ending.title;
    $('.he-sub', el.ending).textContent = STORY.ending.subtitle;
    el.ending.className = 'show';
    await nextFrame();
    el.ending.classList.add('title-on');
    await wait(1800);
    await tapOrWait(2500);

    // 依好感度顯示彩蛋台詞
    const eggs = STORY.ending.eggs;
    const aff = state.aff;
    const egg = eggs.find(e => aff >= e.min && aff <= e.max) || (aff > eggs[0].max ? eggs[0] : eggs[eggs.length - 1]);
    el.ending.classList.add('raised');
    await wait(500);
    const char = egg.char || 'yurou';
    const sprite = egg.sprite || STORY.characters[char].defaultSprite;
    state.stage = { L: null };
    state.stage[PREF_SIDE[char] === 'R' ? 'R' : 'L'] = { char, sprite };
    renderStage(false);
    setSpeaking(egg.t === 'line' ? char : null);
    addLog(egg.t, egg.t === 'line' ? egg.who : '', egg.text);
    await showText(egg.text, { name: egg.t === 'line' ? egg.who : '', narr: egg.t === 'narr' });
    clearStage();
    hideDialog();
    if (egg.cg) await showCg(egg.cg);

    // 破關：解鎖全部章節，清掉進行中的存檔
    saveKey('cleared', true);
    saveKey('unlocked', STORY.chapters.map(c => c.id));
    removeKey('save');
    $('.score-line', el.ending).innerHTML = `<span class="heart">♥</span> 玲玲好感度 ${aff} / ${STORY.maxScore}`;
    el.ending.classList.add('score-on');
    setWaiting('ending-score');
  }
  function tapOrWait(ms) {
    return new Promise(res => {
      const my = session;
      const t = setTimeout(() => { cgWait = null; res(); }, T(ms));
      cgWait = () => { clearTimeout(t); if (my === session) res(); };
    });
  }

  async function exec(ch, idx) {
    const ev = ch.events[idx];
    el.game.dataset.idx = idx;
    switch (ev.t) {
      case 'scene': await doScene(ev, false); return idx + 1;
      case 'bg':
        setBg(ev.bg, ev.filter, false);
        el.game.dataset.bg = ev.bg;
        await wait(650);
        return idx + 1;
      case 'snow': setSnow(ev.on); return idx + 1;
      case 'pov': return doPov(ch, idx, ev);
      case 'effect': await doEffect(ev); return idx + 1;
      case 'merge': if (ev.closePhone) await closePhone(); return idx + 1;
      case 'phoneClose': await closePhone(); return idx + 1;
      case 'goto': return ev.to;
      case 'choice': return doChoice(ch, idx, ev);
      case 'line': case 'narr': case 'phone': return doSpeech(ch, idx, ev);
      case 'ending': await doEnding(); return ch.events.length;
      default: console.warn('未知事件', ev); return idx + 1;
    }
  }

  async function chapterStart(ch) {
    unlockChapter(ch.id);
    const snaps = loadKey('snapshots', {});
    snaps[ch.id] = state.aff;
    saveKey('snapshots', snaps);
    state.chapter = ch.id;
    el.game.dataset.chapter = ch.id;
    hideDialog();
    if (state.phone.open) await closePhone();
    clearStage();
    // 換幕時連背景一起淡掉：幕卡後面是全黑，下一幕的第一個場景再從黑畫面淡入
    // （以前幕卡消失後會先閃回上一幕的背景）
    state.bg = null; delete el.game.dataset.bg;
    el.bgA.classList.remove('show'); el.bgB.classList.remove('show');
    el.tint.classList.remove('night');
    state.interlude = false; el.vignette.classList.remove('on');
    persist(0);
    const ready = ensureChapter(ch);
    await chapterCard(ch, ready);
    // 這一幕開演時，順便在背景先載下一幕
    const next = STORY.chapters[CH_INDEX[ch.id] + 1];
    if (next) ensureChapter(next);
  }
  let loadingTimer = null;
  function showLoading(r) {
    const upd = () => { el.loadingNum.textContent = r.total ? `${Math.min(r.loaded, r.total)} / ${r.total}` : ''; };
    upd();
    clearInterval(loadingTimer);
    loadingTimer = setInterval(upd, 200);
    el.loading.classList.add('on');
  }
  function hideLoading() { clearInterval(loadingTimer); loadingTimer = null; el.loading.classList.remove('on'); }

  async function run(chIdx, idx, resumed) {
    const my = ++session;
    try {
      while (chIdx < STORY.chapters.length) {
        const ch = STORY.chapters[chIdx];
        if (idx === 0 && !resumed) await chapterStart(ch);
        resumed = false;
        while (idx < ch.events.length) {
          if (my !== session) return;
          idx = await exec(ch, idx);
        }
        if (ch.events.some(e => e.t === 'ending')) return;
        chIdx++; idx = 0;
      }
    } catch (e) {
      if (e !== ABORT) { console.error(e); throw e; }
    }
  }

  // ───────────── 畫面還原 ─────────────
  function resetView() {
    session++;
    if (pending) { pending = null; }
    if (typing) typing = null;
    cgWait = null;
    clearTimeout(autoTimer);
    paused = 0;
    auto = false; skip = false; syncMenu();
    toggleMenu(false);
    el.menu.classList.remove('show');
    el.log.classList.remove('show');
    el.choices.classList.remove('show', 'in-split', 'in-box'); el.choices.innerHTML = '';
    hideDialog();
    hideLoading();
    el.phone.classList.remove('show', 'leaving', 'with-replies'); el.phoneReplies.classList.remove('show');
    el.split.classList.remove('on', 'entering');
    $('.half.top').classList.remove('dim'); $('.half.bottom').classList.remove('dim');
    el.pov.classList.remove('on', 'name'); el.card.classList.remove('on');
    el.cg.classList.remove('show', 'visible');
    el.ending.className = '';
    el.play.classList.remove('no-hud', 'shake', 'phone-on');
    el.blackout.classList.remove('on');
    el.vignette.classList.remove('on');
    el.snow.classList.remove('on');
    el.bgA.classList.remove('show'); el.bgB.classList.remove('show');
    el.bgLayer.style.filter = ''; el.bgLayer.style.transform = '';
    el.tint.classList.remove('night');
    for (const s of Object.values(slotEl)) s.innerHTML = '';
    el.dialog.classList.remove('show', 'idle', 'prompt', 'done');
    for (const k of ['chapter', 'idx', 'bg', 'split', 'phone', 'stage', 'waiting']) delete el.game.dataset[k];
    lastWaiting = ''; el.back.disabled = true;
  }

  function applyState() {
    if (state.bg) { setBg(state.bg.id, state.bg.filter, true); el.game.dataset.bg = state.bg.id; }
    applyBgFilter();
    if (state.split) {
      el.split.querySelector('.top .half-bg').style.backgroundImage = `url("${bgSrc(state.bg ? state.bg.id : 'sougetsu_room')}")`;
      el.split.querySelector('.bottom .half-bg').style.backgroundImage = `url("${bgSrc('living_room_night')}")`;
      el.split.classList.add('on'); el.game.dataset.split = '1';
    }
    renderStage(true);
    setSpeaking(null);
    el.vignette.classList.toggle('on', state.interlude);
    el.blackout.classList.toggle('on', state.black);
    if (state.snow) setSnow(true);
    if (state.phone.open) {
      renderPhone();
      el.play.classList.add('phone-on');
      el.phone.classList.add('show');
      el.game.dataset.phone = state.phone.thread;
    }
    setAff(state.aff, 0);
    if (state.bgm) audio.play(state.bgm); else audio.fadeOut(0.5);
  }

  function exit() {
    resetView();
    ui.onExit();
  }

  // ───────────── 對外 ─────────────
  return {
    newGame() {
      resetView();
      history = [];
      state = freshState(0);
      setAff(0, 0);
      run(0, 0, false);
    },
    startChapter(chId) {
      resetView();
      history = [];
      const ch = chapterOf(chId);
      const snaps = loadKey('snapshots', {});
      const aff = typeof snaps[chId] === 'number' ? snaps[chId] : ch.minBefore;
      state = freshState(aff);
      state.chapter = chId;
      setAff(aff, 0);
      run(CH_INDEX[chId], 0, false);
      return aff;
    },
    resume(save) {
      resetView();
      history = [];
      state = { ...freshState(), ...save.state };
      const chIdx = CH_INDEX[state.chapter];
      if (chIdx == null) return false;
      el.game.dataset.chapter = state.chapter;
      const my = session;
      const ready = ensureChapter(STORY.chapters[chIdx]);
      const go = () => {
        if (my !== session) return;
        hideLoading();
        restoreSnapshot(state);
      };
      if (ready.done) go();
      else { el.blackout.classList.add('on'); showLoading(ready); ready.promise.then(go); }
      return true;
    },
    stop() { resetView(); history = []; },
    back() { goBack(); },
    canBack() { return !el.back.disabled; },
    syncMute(muted) { el.mute.classList.toggle('muted', !!muted); el.mute.setAttribute('aria-label', muted ? '開啟聲音' : '靜音'); },
    preload() {
      // 一幕一幕依序載，第一幕最先好；最後再補上沒用到的立繪
      (async () => {
        for (const ch of STORY.chapters) await ensureChapter(ch).promise;
        for (const s of ALL_SPRITES) loadImage(spriteSrc(s));
      })();
    },
    debug() {
      return {
        chapter: state.chapter, idx: state.idx, aff: state.aff, bg: state.bg, bgm: state.bgm,
        stage: state.stage, split: state.split, phone: state.phone.open ? state.phone.thread : null,
        waiting: lastWaiting, black: state.black, snow: state.snow, interlude: state.interlude,
        dom: {
          sprites: [...document.querySelectorAll('#screen-play .fig:not(.leave)')].map(f => {
            const imgs = f.querySelectorAll('img:not(.shade)');
            return { slot: f.parentElement.dataset.slot, char: f.dataset.char, sprite: imgs.length ? imgs[imgs.length - 1].dataset.sprite : null };
          }),
          dialog: el.dialog.classList.contains('show') ? el.text.textContent : null,
          name: el.name.textContent,
        },
      };
    },
  };
}

return { spriteSrc, bgSrc, cgSrc, freshState, createGame };
})();

// ── main.js ──
__m["main.js"] = (function () {
// 進入點：主畫面、章節選擇、回憶相簿、設定、確認視窗。
const STORY = __m["story.js"].default;
const { audio } = __m["audio.js"];
const { loadKey, saveKey, removeKey, clearAllKeys, loadSettings } = __m["storage.js"];
const { createGame, bgSrc, cgSrc } = __m["game.js"];

const $ = (sel, root = document) => root.querySelector(sel);
const gameEl = $('#game');

// 測試用：網址加 ?fast 會把轉場時間縮短（不影響一般遊玩）
const params = new URLSearchParams(location.search);
const TS = params.has('fast') ? 0.12 : 1;
gameEl.style.setProperty('--ts', String(TS));

let settings = loadSettings();
function saveSettings() { saveKey('settings', settings); }
function applyAudioSettings() {
  audio.setVolumes({ bgm: settings.bgm / 100, sfx: settings.sfx / 100, muted: settings.muted });
  game.syncMute(settings.muted);
}

// ───────────── 共用：提示、確認視窗 ─────────────
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1800);
}
function confirmBox(msg, okLabel = '確定', cancelLabel = '取消') {
  return new Promise(resolve => {
    const m = $('#modal');
    $('.modal-msg', m).textContent = msg;
    const btns = $('.modal-btns', m);
    btns.innerHTML = '';
    const mk = (label, val, cls) => {
      const b = document.createElement('button');
      b.className = `btn ${cls}`; b.textContent = label; b.dataset.modal = val ? 'ok' : 'cancel';
      b.addEventListener('click', e => { e.stopPropagation(); audio.sfx('pop'); m.classList.remove('show'); resolve(val); });
      btns.appendChild(b);
    };
    mk(okLabel, true, '');
    mk(cancelLabel, false, 'primary');
    m.classList.add('show');
  });
}

// ───────────── 畫面切換 ─────────────
let currentScreen = null;
function show(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === `screen-${id}`));
  currentScreen = id;
  gameEl.dataset.screen = id;
}

// ───────────── 設定面板 ─────────────
let settingsClose = null;
function openSettings(onClose) {
  settingsClose = onClose || null;
  syncSettingsUI();
  $('#settings').classList.add('show');
}
function closeSettings() {
  $('#settings').classList.remove('show');
  const cb = settingsClose; settingsClose = null;
  if (cb) cb();
}
function syncSettingsUI() {
  $('#set-bgm').value = settings.bgm; $('#out-bgm').textContent = settings.bgm;
  $('#set-sfx').value = settings.sfx; $('#out-sfx').textContent = settings.sfx;
  $('#set-mute').checked = settings.muted;
  $('#set-auto').value = settings.auto; $('#out-auto').textContent = `${(settings.auto / 10).toFixed(1)} 秒`;
  document.querySelectorAll('#set-speed button').forEach(b => b.classList.toggle('on', b.dataset.v === settings.speed));
}
$('#set-bgm').addEventListener('input', e => { settings.bgm = +e.target.value; $('#out-bgm').textContent = settings.bgm; applyAudioSettings(); saveSettings(); });
$('#set-sfx').addEventListener('input', e => { settings.sfx = +e.target.value; $('#out-sfx').textContent = settings.sfx; applyAudioSettings(); saveSettings(); });
$('#set-sfx').addEventListener('change', () => audio.sfx('ding'));
$('#set-mute').addEventListener('change', e => { settings.muted = e.target.checked; applyAudioSettings(); saveSettings(); });
$('#set-auto').addEventListener('input', e => { settings.auto = +e.target.value; syncSettingsUI(); saveSettings(); });
$('#set-speed').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  settings.speed = b.dataset.v; syncSettingsUI(); saveSettings(); audio.sfx('pop');
});
$('#settings [data-action="close-settings"]').addEventListener('click', () => { audio.sfx('pop'); closeSettings(); });
$('#btn-clear').addEventListener('click', async () => {
  if (!(await confirmBox('要清除所有存檔嗎？\n（進度、章節、回憶相簿都會重置）', '清除', '取消'))) return;
  if (!(await confirmBox('真的要清除嗎？這個動作無法復原。', '確定清除', '先不要'))) return;
  clearAllKeys(['settings']);
  refreshTitle();
  toast('存檔已清除');
});

function toggleMute() {
  settings.muted = !settings.muted;
  applyAudioSettings(); saveSettings();
  toast(settings.muted ? '已靜音' : '已開啟聲音');
}

// ───────────── 遊戲本體 ─────────────
const game = createGame({
  ts: TS,
  settings: () => settings,
  confirm: confirmBox,
  toast,
  openSettings,
  toggleMute,
  onExit: () => goTitle(),
  onNewGame: () => startNew(true),
  onStateChange: () => {},
});

function startNew(skipConfirm) {
  game.stop();
  show('play');
  game.newGame();
}

// ───────────── 主畫面 ─────────────
const titleEl = $('#screen-title');
function refreshTitle() {
  const save = loadKey('save', null);
  $('[data-action="continue"]', titleEl).disabled = !(save && save.state && save.state.chapter);
}
function goTitle() {
  game.stop();
  show('title');
  refreshTitle();
  if (audio.ready) audio.play('title_theme');
}

$('#tap-start').addEventListener('click', () => {
  audio.init();
  applyAudioSettings();
  audio.play('title_theme');
  audio.sfx('ding');
  $('#tap-start').classList.add('hidden');
  titleEl.classList.add('started');
  game.preload();
});

titleEl.addEventListener('click', async e => {
  const b = e.target.closest('[data-action]'); if (!b) return;
  audio.sfx('pop');
  switch (b.dataset.action) {
    case 'new': {
      const save = loadKey('save', null);
      if (save && save.state && !(await confirmBox('會從第一幕重新開始，目前的進度會被覆蓋。確定嗎？', '重新開始', '取消'))) return;
      startNew();
      break;
    }
    case 'continue': {
      const save = loadKey('save', null);
      if (!save || !save.state) { refreshTitle(); return; }
      show('play');
      if (!game.resume(save)) { toast('存檔讀取失敗'); goTitle(); }
      break;
    }
    case 'chapters': renderChapters(); show('chapters'); break;
    case 'gallery': renderGallery(); show('gallery'); break;
    case 'settings': openSettings(); break;
    default: break;
  }
});

// 標題連點 7 下：全部解鎖（測試用）
let taps = 0, tapTimer;
$('#title-logo').addEventListener('click', () => {
  taps++;
  clearTimeout(tapTimer);
  tapTimer = setTimeout(() => { taps = 0; }, 1500);
  if (taps >= 7) {
    taps = 0;
    saveKey('unlocked', STORY.chapters.map(c => c.id));
    saveKey('cgs', STORY.cgs.map(c => c.id));
    audio.sfx('love');
    toast('🔓 已解鎖全部章節與 CG（測試用）');
  }
});

// ───────────── 章節選擇 ─────────────
function renderChapters() {
  const list = $('#chapter-list');
  list.innerHTML = '';
  list.scrollTop = 0;
  const unlocked = new Set(loadKey('unlocked', []));
  unlocked.add(STORY.chapters[0].id);
  if (loadKey('cleared', false)) STORY.chapters.forEach(c => unlocked.add(c.id));
  for (const ch of STORY.chapters) {
    const open = unlocked.has(ch.id);
    const card = document.createElement('button');
    card.className = 'chapter-card' + (open ? '' : ' locked');
    card.dataset.chapter = ch.id;
    card.disabled = !open;
    const th = document.createElement('span');
    th.className = 'thumb' + (ch.thumb && ch.thumb.filter === 'night' ? ' night' : '');
    if (ch.thumb) th.style.backgroundImage = `url("${bgSrc(ch.thumb.bg)}")`;
    const meta = document.createElement('span'); meta.className = 'meta';
    const nm = document.createElement('span'); nm.className = 'ch-name';
    nm.textContent = `${ch.name}：`;
    const small = document.createElement('small'); small.textContent = ch.title; nm.appendChild(small);
    const tag = document.createElement('span'); tag.className = 'pov-tag' + (ch.pov === '玲玲' ? ' ling' : ''); tag.textContent = `${ch.pov}視角`;
    meta.append(nm, tag);
    card.append(th, meta);
    card.setAttribute('aria-label', `${ch.name}：${ch.title}${open ? '' : '（未解鎖）'}`);
    list.appendChild(card);
  }
}
$('#chapter-list').addEventListener('click', e => {
  const c = e.target.closest('.chapter-card'); if (!c || c.disabled) return;
  audio.sfx('ding');
  show('play');
  game.startChapter(c.dataset.chapter);
});

// ───────────── 回憶相簿 ─────────────
function renderGallery() {
  const grid = $('#gallery-grid');
  grid.innerHTML = '';
  const got = new Set(loadKey('cgs', []));
  for (const cg of STORY.cgs) {
    const open = got.has(cg.id);
    const b = document.createElement('button');
    b.className = 'cg-card' + (open ? '' : ' locked');
    b.dataset.cg = cg.id;
    const th = document.createElement('span'); th.className = 'cg-thumb';
    if (open) th.style.backgroundImage = `url("${cgSrc(cg.id)}")`;
    const t = document.createElement('span'); t.className = 'cg-title'; t.textContent = open ? cg.title : '？？？';
    b.append(th, t);
    grid.appendChild(b);
  }
}
$('#gallery-grid').addEventListener('click', e => {
  const c = e.target.closest('.cg-card'); if (!c || c.classList.contains('locked')) return;
  audio.sfx('pop');
  const v = $('#cg-view');
  $('img', v).src = cgSrc(c.dataset.cg);
  v.classList.add('show');
  requestAnimationFrame(() => requestAnimationFrame(() => v.classList.add('visible')));
});
$('#cg-view').addEventListener('click', () => {
  if (currentScreen !== 'gallery') return;
  const v = $('#cg-view');
  v.classList.remove('visible');
  setTimeout(() => v.classList.remove('show'), 300);
});

document.querySelectorAll('.sub-screen [data-action="back"]').forEach(b => b.addEventListener('click', () => {
  audio.sfx('pop'); show('title'); refreshTitle();
}));

// ───────────── 啟動 ─────────────
applyAudioSettings();
show('title');
refreshTitle();
gameEl.classList.remove('booting');

// 給自動測試讀取目前狀態用
window.__mentaiko = {
  state: () => ({ screen: currentScreen, audio: { id: audio.currentId, mode: audio.mode, gain: audio.musicGain, players: audio.activePlayers }, ...game.debug() }),
  storage: { load: loadKey, remove: removeKey },
};

return {  };
})();

})();
