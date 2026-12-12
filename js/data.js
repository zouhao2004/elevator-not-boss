/* 自动生成：node tools/build.js —— 勿手改 */
(function (root) {
  var DATA = {
 "meta": {
  "title": "电梯不做主",
  "subtitle": "一张告示，一部电梯，一群不肯让步的人",
  "version": 1,
  "builtAt": "2026-12-12T16:53:55.660Z"
 },
 "chapters": [
  {
   "id": "ch1",
   "name": "第一章 · 早班",
   "subtitle": "把顺序排对",
   "accent": "blue",
   "blurb": "六层楼，三部电梯的告示，先从最简单的先后关系学起。",
   "levels": [
    {
     "id": "1-1",
     "name": "上岗第一班",
     "chapter": 1,
     "floors": 6,
     "intro": "你第一天值班。四名乘客，六层楼，先把谁先下、谁后下搞明白。",
     "trips": [
      {
       "passengers": [
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 1,
         "to": 3
        },
        {
         "id": "wang",
         "name": "老王",
         "trait": "owner",
         "color": "blue",
         "from": 1,
         "to": 4
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 1,
         "to": 5
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 1,
         "to": 6
        }
       ],
       "rules": [
        {
         "kind": "exitFirst",
         "params": {
          "a": "man"
         },
         "tier": 3,
         "id": "r1-1",
         "text": "「小满必须第一个离开轿厢」"
        }
       ],
       "time": "08:00",
       "startFloor": 1,
       "hint": "小满第一个走，所以第一站就得排 3F。"
      },
      {
       "passengers": [
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 1,
         "to": 2
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 1,
         "to": 5
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 1,
         "to": 4
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 1,
         "to": 3
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 1,
         "to": 6
        }
       ],
       "rules": [
        {
         "kind": "exitFirst",
         "params": {
          "a": "ge"
         },
         "tier": 3,
         "id": "r2-1",
         "text": "「小哥必须第一个离开轿厢」"
        },
        {
         "kind": "exitLast",
         "params": {
          "a": "yu"
         },
         "tier": 3,
         "id": "r2-2",
         "text": "「小雨必须最后一个离开轿厢」"
        }
       ],
       "time": "08:20",
       "startFloor": 1,
       "hint": "小哥第一个走，所以第一站就得排 2F。"
      },
      {
       "passengers": [
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 1,
         "to": 6
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 1,
         "to": 4
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 1,
         "to": 5
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 1,
         "to": 3
        },
        {
         "id": "wang",
         "name": "老王",
         "trait": "owner",
         "color": "blue",
         "from": 1,
         "to": 2
        }
       ],
       "rules": [
        {
         "kind": "exitFirst",
         "params": {
          "a": "ge"
         },
         "tier": 3,
         "id": "r3-1",
         "text": "「小哥必须第一个离开轿厢」"
        },
        {
         "kind": "exitLast",
         "params": {
          "a": "fang"
         },
         "tier": 3,
         "id": "r3-2",
         "text": "「方姐必须最后一个离开轿厢」"
        }
       ],
       "time": "08:40",
       "startFloor": 1,
       "hint": "小哥第一个走，所以第一站就得排 6F。"
      }
     ],
     "shiftRules": []
    },
    {
     "id": "1-2",
     "name": "蛋糕在轿厢",
     "chapter": 1,
     "floors": 6,
     "intro": "小满抱着蛋糕。物业说，蛋糕在轿厢里的时候，四楼不能停。",
     "trips": [
      {
       "passengers": [
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 5,
         "to": 1
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 4,
         "to": 2
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 4,
         "to": 5
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 4,
         "to": 6
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 4,
         "to": 3
        }
       ],
       "rules": [
        {
         "id": "r1-1",
         "kind": "noStopWhile",
         "params": {
          "a": "man",
          "floor": 4
         },
         "tier": 2,
         "text": "「小满抱着蛋糕时，电梯不得停靠4F」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "man",
          "n": 2
         },
         "tier": 3,
         "id": "r1-2",
         "text": "「小满必须是第2个离开轿厢的人」"
        }
       ],
       "time": "09:00",
       "startFloor": 1,
       "hint": "小满第 2 个走：1F 前面要正好有 1 个下客站。"
      },
      {
       "passengers": [
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 6,
         "to": 1
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 4,
         "to": 3
        },
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 1,
         "to": 5
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 1,
         "to": 2
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 1,
         "to": 4
        }
       ],
       "rules": [
        {
         "id": "r2-1",
         "kind": "noStopWhile",
         "params": {
          "a": "man",
          "floor": 4
         },
         "tier": 2,
         "text": "「小满抱着蛋糕时，电梯不得停靠4F」"
        },
        {
         "kind": "exitLast",
         "params": {
          "a": "hong"
         },
         "tier": 3,
         "id": "r2-2",
         "text": "「红姐必须最后一个离开轿厢」"
        }
       ],
       "time": "09:20",
       "startFloor": 1,
       "hint": "红姐最后走，所以 5F 要排在最后一个停靠。"
      },
      {
       "passengers": [
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 5,
         "to": 1
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 4,
         "to": 3
        },
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 4,
         "to": 2
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 4,
         "to": 6
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 4,
         "to": 5
        }
       ],
       "rules": [
        {
         "id": "r3-1",
         "kind": "noStopWhile",
         "params": {
          "a": "man",
          "floor": 4
         },
         "tier": 2,
         "text": "「小满抱着蛋糕时，电梯不得停靠4F」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "man",
          "n": 2
         },
         "tier": 3,
         "id": "r3-2",
         "text": "「小满必须是第2个离开轿厢的人」"
        },
        {
         "kind": "noStopWhile",
         "params": {
          "a": "liu",
          "floor": 2
         },
         "tier": 2,
         "id": "r3-3",
         "text": "「大刘在轿厢里时，电梯不得停靠2F」"
        }
       ],
       "time": "09:40",
       "startFloor": 1,
       "hint": "小满第 2 个走：1F 前面要正好有 1 个下客站。"
      }
     ],
     "shiftRules": []
    },
    {
     "id": "1-3",
     "name": "上上下下",
     "chapter": 1,
     "floors": 6,
     "intro": "有人上楼，有人下楼。电梯只有一部，顺序只有一种。",
     "trips": [
      {
       "passengers": [
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 3,
         "to": 6
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 3,
         "to": 5
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 3,
         "to": 2
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 3,
         "to": 1
        },
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 3,
         "to": 4
        }
       ],
       "rules": [
        {
         "id": "r1-1",
         "kind": "stopOrder",
         "params": {
          "first": 5,
          "second": 2
         },
         "tier": 2,
         "text": "「必须先停靠5F，再停靠2F」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "ge",
          "n": 4
         },
         "tier": 3,
         "id": "r1-2",
         "text": "「小哥必须是第4个离开轿厢的人」"
        }
       ],
       "time": "10:00",
       "startFloor": 1,
       "hint": "小哥第 4 个走：5F 前面要正好有 3 个下客站。"
      },
      {
       "passengers": [
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 6,
         "to": 4
        },
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 6,
         "to": 5
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 6,
         "to": 3
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 6,
         "to": 1
        },
        {
         "id": "wang",
         "name": "老王",
         "trait": "owner",
         "color": "blue",
         "from": 6,
         "to": 2
        }
       ],
       "rules": [
        {
         "kind": "exitFirst",
         "params": {
          "a": "fang"
         },
         "tier": 3,
         "id": "r2-1",
         "text": "「方姐必须第一个离开轿厢」"
        },
        {
         "kind": "exitLast",
         "params": {
          "a": "hong"
         },
         "tier": 3,
         "id": "r2-2",
         "text": "「红姐必须最后一个离开轿厢」"
        },
        {
         "kind": "exitBefore",
         "params": {
          "a": "man",
          "b": "yu"
         },
         "tier": 2,
         "id": "r2-3",
         "text": "「小满必须先于小雨离开轿厢」"
        }
       ],
       "time": "10:20",
       "startFloor": 1,
       "hint": "方姐第一个走，所以第一站就得排 4F。"
      },
      {
       "passengers": [
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 1,
         "to": 4
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 1,
         "to": 5
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 1,
         "to": 3
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 1,
         "to": 2
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 1,
         "to": 6
        }
       ],
       "rules": [
        {
         "kind": "exitFirst",
         "params": {
          "a": "yu"
         },
         "tier": 3,
         "id": "r3-1",
         "text": "「小雨必须第一个离开轿厢」"
        },
        {
         "kind": "exitLast",
         "params": {
          "a": "aju"
         },
         "tier": 3,
         "id": "r3-2",
         "text": "「阿橘必须最后一个离开轿厢」"
        },
        {
         "kind": "exitBefore",
         "params": {
          "a": "liu",
          "b": "po"
         },
         "tier": 2,
         "id": "r3-3",
         "text": "「大刘必须先于阿婆离开轿厢」"
        }
       ],
       "time": "10:40",
       "startFloor": 1,
       "hint": "小雨第一个走，所以第一站就得排 4F。"
      }
     ],
     "shiftRules": []
    }
   ]
  },
  {
   "id": "ch2",
   "name": "第二章 · 午间",
   "subtitle": "告示开始打架",
   "accent": "mustard",
   "blurb": "不是所有告示都能同时满足。先判断哪一张可以不作数。",
   "levels": [
    {
     "id": "2-1",
     "name": "两张都写“第一”",
     "chapter": 2,
     "floors": 7,
     "intro": "两张告示都写着“第一个离开”。它们不可能同时成立。",
     "trips": [
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 1,
         "to": 3
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 1,
         "to": 7
        },
        {
         "id": "wang",
         "name": "老王",
         "trait": "owner",
         "color": "blue",
         "from": 1,
         "to": 6
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 1,
         "to": 4
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 1,
         "to": 2
        }
       ],
       "rules": [
        {
         "id": "r1-1",
         "kind": "exitFirst",
         "params": {
          "a": "hong"
         },
         "tier": 2,
         "group": "G1",
         "text": "「红姐必须第一个离开轿厢」"
        },
        {
         "id": "r1-2",
         "kind": "exitFirst",
         "params": {
          "a": "chen"
         },
         "tier": 3,
         "group": "G1",
         "text": "「陈爷爷必须第一个离开轿厢」"
        },
        {
         "kind": "exitLast",
         "params": {
          "a": "wang"
         },
         "tier": 3,
         "id": "r1-3",
         "text": "「老王必须最后一个离开轿厢」"
        }
       ],
       "time": "11:00",
       "startFloor": 1,
       "hint": "老王最后走，所以 6F 要排在最后一个停靠。"
      },
      {
       "passengers": [
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 2,
         "to": 4
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 2,
         "to": 3
        },
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 2,
         "to": 6
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 2,
         "to": 1
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 2,
         "to": 5
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 2,
         "to": 7
        }
       ],
       "rules": [
        {
         "kind": "exitFirst",
         "params": {
          "a": "po"
         },
         "tier": 3,
         "id": "r2-1",
         "text": "「阿婆必须第一个离开轿厢」"
        },
        {
         "kind": "exitLast",
         "params": {
          "a": "ge"
         },
         "tier": 3,
         "id": "r2-2",
         "text": "「小哥必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "hong",
          "n": 2
         },
         "tier": 3,
         "id": "r2-3",
         "text": "「红姐必须是第2个离开轿厢的人」"
        }
       ],
       "time": "11:20",
       "startFloor": 1,
       "hint": "阿婆第一个走，所以第一站就得排 4F。"
      },
      {
       "passengers": [
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 4,
         "to": 2
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 4,
         "to": 1
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 4,
         "to": 7
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 4,
         "to": 3
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 4,
         "to": 5
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 4,
         "to": 6
        }
       ],
       "rules": [
        {
         "id": "r3-1",
         "kind": "exitFirst",
         "params": {
          "a": "yu"
         },
         "tier": 2,
         "group": "G1",
         "text": "「小雨必须第一个离开轿厢」"
        },
        {
         "id": "r3-2",
         "kind": "exitFirst",
         "params": {
          "a": "liu"
         },
         "tier": 3,
         "group": "G1",
         "text": "「大刘必须第一个离开轿厢」"
        },
        {
         "kind": "exitLast",
         "params": {
          "a": "man"
         },
         "tier": 3,
         "id": "r3-3",
         "text": "「小满必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "ge",
          "n": 2
         },
         "tier": 3,
         "id": "r3-4",
         "text": "「小哥必须是第2个离开轿厢的人」"
        }
       ],
       "time": "11:40",
       "startFloor": 1,
       "hint": "小满最后走，所以 7F 要排在最后一个停靠。"
      }
     ],
     "shiftRules": []
    },
    {
     "id": "2-2",
     "name": "第几个走",
     "chapter": 2,
     "floors": 7,
     "intro": "这次不光是先后，还有“第几个”。数错一次，全盘重来。",
     "trips": [
      {
       "passengers": [
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 6,
         "to": 7
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 6,
         "to": 5
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 6,
         "to": 1
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 6,
         "to": 3
        },
        {
         "id": "wang",
         "name": "老王",
         "trait": "owner",
         "color": "blue",
         "from": 6,
         "to": 4
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 6,
         "to": 2
        }
       ],
       "rules": [
        {
         "id": "r1-1",
         "kind": "exitNth",
         "params": {
          "a": "yu",
          "n": 2
         },
         "tier": 2,
         "text": "「小雨必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "fang",
          "n": 3
         },
         "tier": 3,
         "id": "r1-2",
         "text": "「方姐必须是第3个离开轿厢的人」"
        },
        {
         "kind": "exitBefore",
         "params": {
          "a": "chen",
          "b": "yu"
         },
         "tier": 2,
         "id": "r1-3",
         "text": "「陈爷爷必须先于小雨离开轿厢」"
        }
       ],
       "time": "12:00",
       "startFloor": 1,
       "hint": "小雨第 2 个走：7F 前面要正好有 1 个下客站。"
      },
      {
       "passengers": [
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 1,
         "to": 5
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 1,
         "to": 3
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 1,
         "to": 2
        },
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 1,
         "to": 4
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 1,
         "to": 7
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 1,
         "to": 6
        }
       ],
       "rules": [
        {
         "id": "r2-1",
         "kind": "exitNth",
         "params": {
          "a": "yu",
          "n": 3
         },
         "tier": 2,
         "text": "「小雨必须是第3个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "chen",
          "n": 2
         },
         "tier": 3,
         "id": "r2-2",
         "text": "「陈爷爷必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitBefore",
         "params": {
          "a": "man",
          "b": "yu"
         },
         "tier": 2,
         "id": "r2-3",
         "text": "「小满必须先于小雨离开轿厢」"
        }
       ],
       "time": "12:20",
       "startFloor": 1,
       "hint": "小雨第 3 个走：5F 前面要正好有 2 个下客站。"
      },
      {
       "passengers": [
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 3,
         "to": 2
        },
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 3,
         "to": 4
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 3,
         "to": 1
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 3,
         "to": 7
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 3,
         "to": 6
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 3,
         "to": 5
        }
       ],
       "rules": [
        {
         "id": "r3-1",
         "kind": "exitFirst",
         "params": {
          "a": "hong"
         },
         "tier": 2,
         "group": "G1",
         "text": "「红姐必须第一个离开轿厢」"
        },
        {
         "id": "r3-2",
         "kind": "exitFirst",
         "params": {
          "a": "chen"
         },
         "tier": 3,
         "group": "G1",
         "text": "「陈爷爷必须第一个离开轿厢」"
        },
        {
         "kind": "exitLast",
         "params": {
          "a": "yu"
         },
         "tier": 3,
         "id": "r3-3",
         "text": "「小雨必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "fang",
          "n": 2
         },
         "tier": 3,
         "id": "r3-4",
         "text": "「方姐必须是第2个离开轿厢的人」"
        }
       ],
       "time": "12:40",
       "startFloor": 1,
       "hint": "小雨最后走，所以 2F 要排在最后一个停靠。"
      }
     ],
     "shiftRules": []
    },
    {
     "id": "2-3",
     "name": "消防通道",
     "chapter": 2,
     "floors": 7,
     "intro": "消防条例贴在最高处。它说话的时候，物业和乘客都得让路。",
     "trips": [
      {
       "passengers": [
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 6,
         "to": 1
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 4,
         "to": 2
        },
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 4,
         "to": 5
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 4,
         "to": 7
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 4,
         "to": 6
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 4,
         "to": 3
        }
       ],
       "rules": [
        {
         "id": "r1-1",
         "kind": "noStopWhile",
         "params": {
          "a": "man",
          "floor": 4
         },
         "tier": 1,
         "text": "「小满抱着蛋糕时，电梯不得停靠4F」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "man",
          "n": 2
         },
         "tier": 3,
         "id": "r1-2",
         "text": "「小满必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "ge",
          "n": 3
         },
         "tier": 3,
         "id": "r1-3",
         "text": "「小哥必须是第3个离开轿厢的人」"
        }
       ],
       "time": "13:00",
       "startFloor": 1,
       "hint": "小满第 2 个走：1F 前面要正好有 1 个下客站。"
      },
      {
       "passengers": [
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 7,
         "to": 1
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 4,
         "to": 3
        },
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 7,
         "to": 5
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 7,
         "to": 6
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 7,
         "to": 4
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 7,
         "to": 2
        }
       ],
       "rules": [
        {
         "id": "r2-1",
         "kind": "noStopWhile",
         "params": {
          "a": "man",
          "floor": 4
         },
         "tier": 1,
         "text": "「小满抱着蛋糕时，电梯不得停靠4F」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "man",
          "n": 4
         },
         "tier": 3,
         "id": "r2-2",
         "text": "「小满必须是第4个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "hong",
          "n": 2
         },
         "tier": 3,
         "id": "r2-3",
         "text": "「红姐必须是第2个离开轿厢的人」"
        }
       ],
       "time": "13:20",
       "startFloor": 1,
       "hint": "小满第 4 个走：1F 前面要正好有 3 个下客站。"
      },
      {
       "passengers": [
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 6,
         "to": 1
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 4,
         "to": 2
        },
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 6,
         "to": 7
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 6,
         "to": 3
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 6,
         "to": 5
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 6,
         "to": 4
        }
       ],
       "rules": [
        {
         "id": "r3-1",
         "kind": "noStopWhile",
         "params": {
          "a": "man",
          "floor": 4
         },
         "tier": 1,
         "text": "「小满抱着蛋糕时，电梯不得停靠4F」"
        },
        {
         "id": "r3-2",
         "kind": "exitFirst",
         "params": {
          "a": "hong"
         },
         "tier": 2,
         "group": "G1",
         "text": "「红姐必须第一个离开轿厢」"
        },
        {
         "id": "r3-3",
         "kind": "exitFirst",
         "params": {
          "a": "yu"
         },
         "tier": 3,
         "group": "G1",
         "text": "「小雨必须第一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "man",
          "n": 4
         },
         "tier": 3,
         "id": "r3-4",
         "text": "「小满必须是第4个离开轿厢的人」"
        }
       ],
       "time": "13:40",
       "startFloor": 1,
       "hint": "小满第 4 个走：1F 前面要正好有 3 个下客站。"
      }
     ],
     "shiftRules": []
    }
   ]
  },
  {
   "id": "ch3",
   "name": "第三章 · 晚高峰",
   "subtitle": "三趟一起算账",
   "accent": "green",
   "blurb": "这个班次要跑三趟。有些告示，三趟都算数。",
   "levels": [
    {
     "id": "3-1",
     "name": "班次告示",
     "chapter": 3,
     "floors": 8,
     "intro": "这个班次要跑三趟。有些告示，三趟都算数。",
     "trips": [
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 5,
         "to": 1
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 5,
         "to": 2
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 5,
         "to": 8
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 5,
         "to": 4
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 5,
         "to": 6
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 5,
         "to": 7
        }
       ],
       "rules": [
        {
         "kind": "exitLast",
         "params": {
          "a": "yu"
         },
         "tier": 3,
         "id": "r1-1",
         "text": "「小雨必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "aju",
          "n": 2
         },
         "tier": 3,
         "id": "r1-2",
         "text": "「阿橘必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "man",
          "n": 3
         },
         "tier": 3,
         "id": "r1-3",
         "text": "「小满必须是第3个离开轿厢的人」"
        }
       ],
       "time": "17:00",
       "startFloor": 1,
       "hint": "小雨最后走，所以 2F 要排在最后一个停靠。"
      },
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 4,
         "to": 1
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 4,
         "to": 2
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 4,
         "to": 3
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 4,
         "to": 6
        },
        {
         "id": "wang",
         "name": "老王",
         "trait": "owner",
         "color": "blue",
         "from": 4,
         "to": 8
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 4,
         "to": 5
        }
       ],
       "rules": [
        {
         "kind": "exitLast",
         "params": {
          "a": "fang"
         },
         "tier": 3,
         "id": "r2-1",
         "text": "「方姐必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "ge",
          "n": 2
         },
         "tier": 3,
         "id": "r2-2",
         "text": "「小哥必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "po",
          "n": 3
         },
         "tier": 3,
         "id": "r2-3",
         "text": "「阿婆必须是第3个离开轿厢的人」"
        }
       ],
       "time": "17:20",
       "startFloor": 1,
       "hint": "方姐最后走，所以 2F 要排在最后一个停靠。"
      },
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 7,
         "to": 3
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 7,
         "to": 8
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 7,
         "to": 4
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 7,
         "to": 1
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 7,
         "to": 6
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 7,
         "to": 2
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 7,
         "to": 5
        }
       ],
       "rules": [
        {
         "kind": "exitLast",
         "params": {
          "a": "yu"
         },
         "tier": 3,
         "id": "r3-1",
         "text": "「小雨必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "aju",
          "n": 2
         },
         "tier": 3,
         "id": "r3-2",
         "text": "「阿橘必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "po",
          "n": 3
         },
         "tier": 3,
         "id": "r3-3",
         "text": "「阿婆必须是第3个离开轿厢的人」"
        },
        {
         "kind": "exitBefore",
         "params": {
          "a": "hong",
          "b": "liu"
         },
         "tier": 2,
         "id": "r3-4",
         "text": "「红姐必须先于大刘离开轿厢」"
        }
       ],
       "time": "17:40",
       "startFloor": 1,
       "hint": "小雨最后走，所以 8F 要排在最后一个停靠。"
      }
     ],
     "shiftRules": [
      {
       "id": "s1",
       "kind": "exitNotFirst",
       "params": {
        "a": "hong"
       },
       "tier": 2,
       "shiftWide": true,
       "text": "「红姐不能第一个离开轿厢」"
      }
     ]
    },
    {
     "id": "3-2",
     "name": "三趟总账",
     "chapter": 3,
     "floors": 8,
     "intro": "班次结束要交总账：三趟都合格，才算过关。",
     "trips": [
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 6,
         "to": 3
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 6,
         "to": 8
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 6,
         "to": 7
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 6,
         "to": 2
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 6,
         "to": 4
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 6,
         "to": 5
        }
       ],
       "rules": [
        {
         "kind": "exitFirst",
         "params": {
          "a": "hong"
         },
         "tier": 3,
         "id": "r1-1",
         "text": "「红姐必须第一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "aju",
          "n": 2
         },
         "tier": 3,
         "id": "r1-2",
         "text": "「阿橘必须是第2个离开轿厢的人」"
        }
       ],
       "time": "18:00",
       "startFloor": 1,
       "hint": "陈爷爷最后走，所以 8F 要排在最后一个停靠。"
      },
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 6,
         "to": 5
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 6,
         "to": 3
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 6,
         "to": 7
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 6,
         "to": 1
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 6,
         "to": 8
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 6,
         "to": 4
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 6,
         "to": 2
        }
       ],
       "rules": [
        {
         "kind": "exitFirst",
         "params": {
          "a": "hong"
         },
         "tier": 3,
         "id": "r2-1",
         "text": "「红姐必须第一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "po",
          "n": 2
         },
         "tier": 3,
         "id": "r2-2",
         "text": "「阿婆必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "aju",
          "n": 3
         },
         "tier": 3,
         "id": "r2-3",
         "text": "「阿橘必须是第3个离开轿厢的人」"
        }
       ],
       "time": "18:20",
       "startFloor": 1,
       "hint": "陈爷爷最后走，所以 3F 要排在最后一个停靠。"
      },
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 4,
         "to": 1
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 4,
         "to": 5
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 4,
         "to": 6
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 4,
         "to": 8
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 4,
         "to": 7
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 4,
         "to": 2
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 4,
         "to": 3
        }
       ],
       "rules": [
        {
         "kind": "exitFirst",
         "params": {
          "a": "hong"
         },
         "tier": 3,
         "id": "r3-1",
         "text": "「红姐必须第一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "man",
          "n": 2
         },
         "tier": 3,
         "id": "r3-2",
         "text": "「小满必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "ge",
          "n": 3
         },
         "tier": 3,
         "id": "r3-3",
         "text": "「小哥必须是第3个离开轿厢的人」"
        }
       ],
       "time": "18:40",
       "startFloor": 1,
       "hint": "陈爷爷最后走，所以 5F 要排在最后一个停靠。"
      }
     ],
     "shiftRules": [
      {
       "id": "s1",
       "kind": "exitLast",
       "params": {
        "a": "chen"
       },
       "tier": 2,
       "shiftWide": true,
       "text": "「陈爷爷必须最后一个离开轿厢」"
      }
     ]
    },
    {
     "id": "3-3",
     "name": "满员",
     "chapter": 3,
     "floors": 8,
     "intro": "满员晚高峰。每个人都觉得自己应该先走。",
     "trips": [
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 3,
         "to": 6
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 3,
         "to": 5
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 3,
         "to": 4
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 3,
         "to": 2
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 3,
         "to": 8
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 3,
         "to": 1
        },
        {
         "id": "wang",
         "name": "老王",
         "trait": "owner",
         "color": "blue",
         "from": 3,
         "to": 7
        }
       ],
       "rules": [
        {
         "kind": "exitLast",
         "params": {
          "a": "chen"
         },
         "tier": 3,
         "id": "r1-1",
         "text": "「陈爷爷必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "aju",
          "n": 2
         },
         "tier": 3,
         "id": "r1-2",
         "text": "「阿橘必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "po",
          "n": 3
         },
         "tier": 3,
         "id": "r1-3",
         "text": "「阿婆必须是第3个离开轿厢的人」"
        },
        {
         "kind": "exitBefore",
         "params": {
          "a": "hong",
          "b": "man"
         },
         "tier": 2,
         "id": "r1-4",
         "text": "「红姐必须先于小满离开轿厢」"
        }
       ],
       "time": "19:00",
       "startFloor": 1,
       "hint": "陈爷爷最后走，所以 5F 要排在最后一个停靠。"
      },
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 7,
         "to": 5
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 7,
         "to": 3
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 7,
         "to": 6
        },
        {
         "id": "wang",
         "name": "老王",
         "trait": "owner",
         "color": "blue",
         "from": 7,
         "to": 1
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 7,
         "to": 8
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 7,
         "to": 4
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 7,
         "to": 2
        }
       ],
       "rules": [
        {
         "kind": "exitLast",
         "params": {
          "a": "chen"
         },
         "tier": 3,
         "id": "r2-1",
         "text": "「陈爷爷必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "po",
          "n": 2
         },
         "tier": 3,
         "id": "r2-2",
         "text": "「阿婆必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "wang",
          "n": 3
         },
         "tier": 3,
         "id": "r2-3",
         "text": "「老王必须是第3个离开轿厢的人」"
        },
        {
         "kind": "exitBefore",
         "params": {
          "a": "hong",
          "b": "man"
         },
         "tier": 2,
         "id": "r2-4",
         "text": "「红姐必须先于小满离开轿厢」"
        }
       ],
       "time": "19:20",
       "startFloor": 1,
       "hint": "陈爷爷最后走，所以 3F 要排在最后一个停靠。"
      },
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 6,
         "to": 3
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 6,
         "to": 4
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 6,
         "to": 2
        },
        {
         "id": "wang",
         "name": "老王",
         "trait": "owner",
         "color": "blue",
         "from": 6,
         "to": 5
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 6,
         "to": 8
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 6,
         "to": 7
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 6,
         "to": 1
        }
       ],
       "rules": [
        {
         "kind": "exitLast",
         "params": {
          "a": "chen"
         },
         "tier": 3,
         "id": "r3-1",
         "text": "「陈爷爷必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "po",
          "n": 2
         },
         "tier": 3,
         "id": "r3-2",
         "text": "「阿婆必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "wang",
          "n": 3
         },
         "tier": 3,
         "id": "r3-3",
         "text": "「老王必须是第3个离开轿厢的人」"
        },
        {
         "kind": "exitBefore",
         "params": {
          "a": "hong",
          "b": "liu"
         },
         "tier": 2,
         "id": "r3-4",
         "text": "「红姐必须先于大刘离开轿厢」"
        }
       ],
       "time": "19:40",
       "startFloor": 1,
       "hint": "陈爷爷最后走，所以 4F 要排在最后一个停靠。"
      }
     ],
     "shiftRules": [
      {
       "id": "s1",
       "kind": "exitNotFirst",
       "params": {
        "a": "hong"
       },
       "tier": 2,
       "shiftWide": true,
       "text": "「红姐不能第一个离开轿厢」"
      }
     ]
    }
   ]
  },
  {
   "id": "ch4",
   "name": "第四章 · 夜班",
   "subtitle": "告示会变",
   "accent": "red",
   "blurb": "第二趟开始前，告示栏会被换掉。别背上一趟的答案。",
   "levels": [
    {
     "id": "4-1",
     "name": "临时告示",
     "chapter": 4,
     "floors": 9,
     "intro": "第二趟开始前，物业把告示栏整个换了一遍。",
     "trips": [
      {
       "passengers": [
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 8,
         "to": 1
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 6,
         "to": 7
        },
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 6,
         "to": 3
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 6,
         "to": 4
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 6,
         "to": 9
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 6,
         "to": 5
        }
       ],
       "rules": [
        {
         "kind": "stopOrder",
         "params": {
          "first": 1,
          "second": 6
         },
         "tier": 2,
         "id": "r1-1",
         "text": "「必须先停靠1F，再停靠6F」"
        },
        {
         "kind": "exitLast",
         "params": {
          "a": "yu"
         },
         "tier": 3,
         "id": "r1-2",
         "text": "「小雨必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "hong",
          "n": 2
         },
         "tier": 3,
         "id": "r1-3",
         "text": "「红姐必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "liu",
          "n": 3
         },
         "tier": 3,
         "id": "r1-4",
         "text": "「大刘必须是第3个离开轿厢的人」"
        }
       ],
       "time": "21:00",
       "startFloor": 1,
       "hint": "先排 1F，再排 6F，顺序不能反。"
      },
      {
       "passengers": [
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 9,
         "to": 1
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 5,
         "to": 3
        },
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 7,
         "to": 5
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 7,
         "to": 8
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 7,
         "to": 2
        },
        {
         "id": "wang",
         "name": "老王",
         "trait": "owner",
         "color": "blue",
         "from": 7,
         "to": 6
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 7,
         "to": 9
        }
       ],
       "rules": [
        {
         "id": "r2-1",
         "kind": "noStopWhile",
         "params": {
          "a": "man",
          "floor": 5
         },
         "tier": 2,
         "text": "「小满抱着蛋糕时，电梯不得停靠5F」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "man",
          "n": 2
         },
         "tier": 3,
         "id": "r2-2",
         "text": "「小满必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "ge",
          "n": 4
         },
         "tier": 3,
         "id": "r2-3",
         "text": "「小哥必须是第4个离开轿厢的人」"
        },
        {
         "kind": "exitLast",
         "params": {
          "a": "yu"
         },
         "tier": 3,
         "id": "r2-4",
         "text": "「小雨必须最后一个离开轿厢」"
        }
       ],
       "time": "21:20",
       "startFloor": 1,
       "hint": "小满第 2 个走：1F 前面要正好有 1 个下客站。",
       "feed": {
        "added": [
         "「小满抱着蛋糕时，电梯不得停靠5F」",
         "「小满必须是第2个离开轿厢的人」"
        ],
        "removed": [
         "「必须先停靠1F，再停靠6F」",
         "「红姐必须是第2个离开轿厢的人」"
        ]
       }
      },
      {
       "passengers": [
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 7,
         "to": 1
        },
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 7,
         "to": 5
        },
        {
         "id": "wang",
         "name": "老王",
         "trait": "owner",
         "color": "blue",
         "from": 7,
         "to": 2
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 7,
         "to": 4
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 7,
         "to": 3
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 7,
         "to": 6
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 7,
         "to": 9
        }
       ],
       "rules": [
        {
         "kind": "exitFirst",
         "params": {
          "a": "man"
         },
         "tier": 3,
         "id": "r3-1",
         "text": "「小满必须第一个离开轿厢」"
        },
        {
         "kind": "exitLast",
         "params": {
          "a": "hong"
         },
         "tier": 3,
         "id": "r3-2",
         "text": "「红姐必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "wang",
          "n": 2
         },
         "tier": 3,
         "id": "r3-3",
         "text": "「老王必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "fang",
          "n": 3
         },
         "tier": 3,
         "id": "r3-4",
         "text": "「方姐必须是第3个离开轿厢的人」"
        },
        {
         "kind": "noStopWhile",
         "params": {
          "a": "po",
          "floor": 6
         },
         "tier": 2,
         "id": "r3-5",
         "text": "「阿婆在轿厢里时，电梯不得停靠6F」"
        }
       ],
       "time": "21:40",
       "startFloor": 1,
       "hint": "小满第一个走，所以第一站就得排 1F。",
       "feed": {
        "added": [
         "「小满必须第一个离开轿厢」",
         "「红姐必须最后一个离开轿厢」"
        ],
        "removed": [
         "「小满抱着蛋糕时，电梯不得停靠5F」",
         "「小满必须是第2个离开轿厢的人」"
        ]
       }
      }
     ],
     "shiftRules": []
    },
    {
     "id": "4-2",
     "name": "撤回",
     "chapter": 4,
     "floors": 9,
     "intro": "第二趟开始前，上一趟的告示被撕了，换上了新的。",
     "trips": [
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 9,
         "to": 7
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 9,
         "to": 1
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 9,
         "to": 5
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 9,
         "to": 8
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 9,
         "to": 3
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 9,
         "to": 2
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 9,
         "to": 6
        }
       ],
       "rules": [
        {
         "id": "r1-1",
         "kind": "exitLast",
         "params": {
          "a": "hong"
         },
         "tier": 2,
         "text": "「红姐必须最后一个离开轿厢」"
        },
        {
         "kind": "exitFirst",
         "params": {
          "a": "chen"
         },
         "tier": 3,
         "id": "r1-2",
         "text": "「陈爷爷必须第一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "yu",
          "n": 2
         },
         "tier": 3,
         "id": "r1-3",
         "text": "「小雨必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "man",
          "n": 3
         },
         "tier": 3,
         "id": "r1-4",
         "text": "「小满必须是第3个离开轿厢的人」"
        },
        {
         "kind": "noStopWhile",
         "params": {
          "a": "fang",
          "floor": 2
         },
         "tier": 2,
         "id": "r1-5",
         "text": "「方姐在轿厢里时，电梯不得停靠2F」"
        }
       ],
       "time": "22:00",
       "startFloor": 1,
       "hint": "红姐最后走，所以 7F 要排在最后一个停靠。"
      },
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 7,
         "to": 4
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 7,
         "to": 2
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 7,
         "to": 5
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 7,
         "to": 1
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 7,
         "to": 9
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 7,
         "to": 3
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 7,
         "to": 8
        }
       ],
       "rules": [
        {
         "kind": "exitFirst",
         "params": {
          "a": "hong"
         },
         "tier": 3,
         "id": "r2-1",
         "text": "「红姐必须第一个离开轿厢」"
        },
        {
         "kind": "exitLast",
         "params": {
          "a": "chen"
         },
         "tier": 3,
         "id": "r2-2",
         "text": "「陈爷爷必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "man",
          "n": 2
         },
         "tier": 3,
         "id": "r2-3",
         "text": "「小满必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "ge",
          "n": 3
         },
         "tier": 3,
         "id": "r2-4",
         "text": "「小哥必须是第3个离开轿厢的人」"
        },
        {
         "kind": "noStopWhile",
         "params": {
          "a": "po",
          "floor": 3
         },
         "tier": 2,
         "id": "r2-5",
         "text": "「阿婆在轿厢里时，电梯不得停靠3F」"
        }
       ],
       "time": "22:20",
       "startFloor": 1,
       "hint": "红姐第一个走，所以第一站就得排 4F。",
       "feed": {
        "added": [
         "「红姐必须第一个离开轿厢」",
         "「陈爷爷必须最后一个离开轿厢」"
        ],
        "removed": [
         "「红姐必须最后一个离开轿厢」",
         "「陈爷爷必须第一个离开轿厢」"
        ]
       }
      },
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 8,
         "to": 7
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 8,
         "to": 2
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 8,
         "to": 1
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 8,
         "to": 9
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 8,
         "to": 3
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 8,
         "to": 4
        },
        {
         "id": "po",
         "name": "阿婆",
         "trait": "elder2",
         "color": "mustard",
         "from": 8,
         "to": 5
        }
       ],
       "rules": [
        {
         "kind": "exitFirst",
         "params": {
          "a": "hong"
         },
         "tier": 3,
         "id": "r3-1",
         "text": "「红姐必须第一个离开轿厢」"
        },
        {
         "kind": "exitLast",
         "params": {
          "a": "chen"
         },
         "tier": 3,
         "id": "r3-2",
         "text": "「陈爷爷必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "aju",
          "n": 2
         },
         "tier": 3,
         "id": "r3-3",
         "text": "「阿橘必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "ge",
          "n": 3
         },
         "tier": 3,
         "id": "r3-4",
         "text": "「小哥必须是第3个离开轿厢的人」"
        },
        {
         "kind": "noStopWhile",
         "params": {
          "a": "man",
          "floor": 4
         },
         "tier": 2,
         "id": "r3-5",
         "text": "「小满抱着蛋糕时，电梯不得停靠4F」"
        }
       ],
       "time": "22:40",
       "startFloor": 1,
       "hint": "红姐第一个走，所以第一站就得排 7F。",
       "feed": {
        "added": [
         "「阿橘必须是第2个离开轿厢的人」",
         "「小满抱着蛋糕时，电梯不得停靠4F」"
        ],
        "removed": [
         "「小满必须是第2个离开轿厢的人」",
         "「阿婆在轿厢里时，电梯不得停靠3F」"
        ]
       }
      }
     ],
     "shiftRules": []
    },
    {
     "id": "4-3",
     "name": "交接班",
     "chapter": 4,
     "floors": 9,
     "intro": "交接班。九层楼，八个人，告示栏已经贴不下了。",
     "trips": [
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 6,
         "to": 7
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 6,
         "to": 3
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 6,
         "to": 9
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 6,
         "to": 4
        },
        {
         "id": "aju",
         "name": "阿橘",
         "trait": "cat",
         "color": "orange",
         "from": 6,
         "to": 1
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 6,
         "to": 5
        },
        {
         "id": "wang",
         "name": "老王",
         "trait": "owner",
         "color": "blue",
         "from": 6,
         "to": 8
        }
       ],
       "rules": [
        {
         "kind": "exitLast",
         "params": {
          "a": "hong"
         },
         "tier": 3,
         "id": "r1-1",
         "text": "「红姐必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "man",
          "n": 2
         },
         "tier": 3,
         "id": "r1-2",
         "text": "「小满必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "ge",
          "n": 3
         },
         "tier": 3,
         "id": "r1-3",
         "text": "「小哥必须是第3个离开轿厢的人」"
        },
        {
         "kind": "exitBefore",
         "params": {
          "a": "chen",
          "b": "aju"
         },
         "tier": 2,
         "id": "r1-4",
         "text": "「陈爷爷必须先于阿橘离开轿厢」"
        },
        {
         "kind": "noStopWhile",
         "params": {
          "a": "aju",
          "floor": 5
         },
         "tier": 2,
         "id": "r1-5",
         "text": "「阿橘带着猫时，电梯不得停靠5F」"
        }
       ],
       "time": "23:00",
       "startFloor": 1,
       "hint": "陈爷爷（3F）的停靠要排在 阿橘（1F）之前。"
      },
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 7,
         "to": 1
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 7,
         "to": 5
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 7,
         "to": 4
        },
        {
         "id": "ge",
         "name": "小哥",
         "trait": "parcel",
         "color": "blue",
         "from": 7,
         "to": 9
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 7,
         "to": 8
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 7,
         "to": 3
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 7,
         "to": 6
        }
       ],
       "rules": [
        {
         "kind": "exitLast",
         "params": {
          "a": "hong"
         },
         "tier": 3,
         "id": "r2-1",
         "text": "「红姐必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "man",
          "n": 2
         },
         "tier": 3,
         "id": "r2-2",
         "text": "「小满必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "ge",
          "n": 3
         },
         "tier": 3,
         "id": "r2-3",
         "text": "「小哥必须是第3个离开轿厢的人」"
        },
        {
         "kind": "exitBefore",
         "params": {
          "a": "chen",
          "b": "yu"
         },
         "tier": 2,
         "id": "r2-4",
         "text": "「陈爷爷必须先于小雨离开轿厢」"
        },
        {
         "kind": "noStopWhile",
         "params": {
          "a": "yu",
          "floor": 3
         },
         "tier": 2,
         "id": "r2-5",
         "text": "「小雨在轿厢里时，电梯不得停靠3F」"
        }
       ],
       "time": "23:20",
       "startFloor": 1,
       "hint": "陈爷爷（5F）的停靠要排在 小雨（8F）之前。",
       "feed": {
        "added": [
         "「陈爷爷必须先于小雨离开轿厢」",
         "「小雨在轿厢里时，电梯不得停靠3F」"
        ],
        "removed": [
         "「陈爷爷必须先于阿橘离开轿厢」",
         "「阿橘带着猫时，电梯不得停靠5F」"
        ]
       }
      },
      {
       "passengers": [
        {
         "id": "hong",
         "name": "红姐",
         "trait": "red",
         "color": "coral",
         "from": 6,
         "to": 8
        },
        {
         "id": "chen",
         "name": "陈爷爷",
         "trait": "elder",
         "color": "slate",
         "from": 6,
         "to": 9
        },
        {
         "id": "man",
         "name": "小满",
         "trait": "cake",
         "color": "mustard",
         "from": 6,
         "to": 4
        },
        {
         "id": "yu",
         "name": "小雨",
         "trait": "hat",
         "color": "teal",
         "from": 6,
         "to": 1
        },
        {
         "id": "wang",
         "name": "老王",
         "trait": "owner",
         "color": "blue",
         "from": 6,
         "to": 3
        },
        {
         "id": "fang",
         "name": "方姐",
         "trait": "plain2",
         "color": "coral",
         "from": 6,
         "to": 2
        },
        {
         "id": "liu",
         "name": "大刘",
         "trait": "plain",
         "color": "green",
         "from": 6,
         "to": 7
        }
       ],
       "rules": [
        {
         "kind": "exitLast",
         "params": {
          "a": "hong"
         },
         "tier": 3,
         "id": "r3-1",
         "text": "「红姐必须最后一个离开轿厢」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "man",
          "n": 2
         },
         "tier": 3,
         "id": "r3-2",
         "text": "「小满必须是第2个离开轿厢的人」"
        },
        {
         "kind": "exitNth",
         "params": {
          "a": "yu",
          "n": 3
         },
         "tier": 3,
         "id": "r3-3",
         "text": "「小雨必须是第3个离开轿厢的人」"
        },
        {
         "kind": "exitBefore",
         "params": {
          "a": "chen",
          "b": "wang"
         },
         "tier": 2,
         "id": "r3-4",
         "text": "「陈爷爷必须先于老王离开轿厢」"
        },
        {
         "kind": "noStopWhile",
         "params": {
          "a": "wang",
          "floor": 2
         },
         "tier": 2,
         "id": "r3-5",
         "text": "「老王在轿厢里时，电梯不得停靠2F」"
        }
       ],
       "time": "23:40",
       "startFloor": 1,
       "hint": "陈爷爷（9F）的停靠要排在 老王（3F）之前。",
       "feed": {
        "added": [
         "「小雨必须是第3个离开轿厢的人」",
         "「陈爷爷必须先于老王离开轿厢」"
        ],
        "removed": [
         "「小哥必须是第3个离开轿厢的人」",
         "「陈爷爷必须先于小雨离开轿厢」"
        ]
       }
      }
     ],
     "shiftRules": [
      {
       "id": "s1",
       "kind": "exitNotFirst",
       "params": {
        "a": "chen"
       },
       "tier": 2,
       "shiftWide": true,
       "text": "「陈爷爷不能第一个离开轿厢」"
      }
     ]
    }
   ]
  }
 ]
};
  if (typeof module === "object" && module.exports) module.exports = DATA;
  root.GAME_DATA = DATA;
})(typeof globalThis !== "undefined" ? globalThis : this);
