// 這個檔案由 tools/parse-script.mjs 從 script.md 自動產生，請不要手動修改。
// 產生時間：2026-12-17T06:07:45.408Z
export default {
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
    "text": "雖然被伯母嚇了一大跳，不過今天最甜的，還是那個焦糖布丁……跟玲玲。",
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
     "text": "我媽要我帶這個給你。明太子布丁。",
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
     "t": "snow",
     "on": true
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
