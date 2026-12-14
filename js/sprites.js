/* 16×16 像素精灵与点阵数字
 * 全部使用内联像素数据，在 16×16 canvas 上逐像素绘制，再以整数倍放大。
 */
(function () {
  'use strict';

  var PAL = {
    K: '#161B1E', // 轮廓
    S: '#E0B98C', // 皮肤
    H: '#B9B3A4', // 灰发
    W: '#E8E1CC', // 高光/奶油
    R: '#8E2F2A', // 暗红
    Y: '#C9A03C', // 芥末
    B: '#A9713F', // 箱/纸箱
    G: '#7A6B7D', // 灰紫
    O: '#B85C3E', // 暗橙
    P: '#5C7480', // 灰蓝
    D: '#8A4A34'  // 暗部
  };

  var BODY_DARK = {
    '#B85C3E': '#8A4A34',
    '#C9A03C': '#967426',
    '#7A6B7D': '#574B5A',
    '#5C7480': '#40525C',
    '#6F7F63': '#4F5C48',
    '#7E97A3': '#5C7480'
  };

  var SPRITES = {
    plain: [
      '................',
      '................',
      '.....KKKKKK.....',
      '....KHHHHHHK....',
      '....KHSSSSHK....',
      '....KSSSSSSK....',
      '....KSSSSSSK....',
      '.....KSSSSK.....',
      '....KKKKKKKK....',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCK...',
      '...KKCCCCCCKK...',
      '.....KK..KK.....',
      '.....KK..KK.....'
    ],
    cat: [
      '................',
      '...KK......KK...',
      '..KCCK....KCCK..',
      '..KCCKKKKKKCCK..',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCK...',
      '....KCCCCCCK....',
      '....KKKKKKKK....',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCK..K',
      '...KCCCCCCCCK.K.',
      '...KCCCCCCCCKK..',
      '...KKCCCCCCKK...',
      '.....KK..KK.....',
      '.....KK..KK.....'
    ],
    hat: [
      '................',
      '.....KKKKKK.....',
      '....KCCCCCCK....',
      '...KKKKKKKKKK...',
      '....KSSSSSSK....',
      '....KSSSSSSK....',
      '....KSSSSSSK....',
      '.....KSSSSK.....',
      '....KKKKKKKK....',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCK...',
      '...KKCCCCCCKK...',
      '.....KK..KK.....',
      '.....KK..KK.....'
    ],
    cake: [
      '................',
      '................',
      '.....KKKKKK.....',
      '....KHHHHHHK....',
      '....KHSSSSHK....',
      '....KSSSSSSK....',
      '....KSSSSSSK....',
      '.....KSSSSK.....',
      '....KKKKKKKK....',
      '...KCCCCYCCCK...',
      '..KKKKKKYKKKKK..',
      '..KYYYYYYYYYYK..',
      '..KYWYWYWYWYYK..',
      '..KKKKKKKKKKKK..',
      '.....KK..KK.....',
      '.....KK..KK.....'
    ],
    red: [
      '................',
      '................',
      '.....KKKKKK.....',
      '....KHHHHHHK....',
      '....KHSSSSHK....',
      '....KSSSSSSK....',
      '....KSSSSSSK....',
      '.....KSSSSK.....',
      '....KKKKKKKK....',
      '...KRRRRRRRRK...',
      '...KRRRRRRRRK...',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCK...',
      '...KKCCCCCCKK...',
      '.....KK..KK.....',
      '.....KK..KK.....'
    ],
    elder: [
      '................',
      '................',
      '.....KKKKKK.....',
      '....KHHHHHHK....',
      '....KHHSSSSK....',
      '....KSSSSSSK....',
      '....KSSSSSSK....',
      '.....KSSSSK.....',
      '....KKKKKKKK....',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCK..K',
      '...KCCCCCCCCK..K',
      '...KCCCCCCCCK..K',
      '...KKCCCCCCKK..K',
      '.....KK..KK...KK',
      '.....KK..KK.....'
    ],
    parcel: [
      '................',
      '................',
      '.....KKKKKK.....',
      '....KHHHHHHK....',
      '....KHSSSSHK....',
      '....KSSSSSSK....',
      '....KSSSSSSK....',
      '.....KSSSSK.....',
      '....KKKKKKKK....',
      '...KCCCCCCCCK...',
      '..KBBBBBBBBBBK..',
      '..KBYYYYYYYYBK..',
      '..KBBBBBBBBBBK..',
      '..KKKKKKKKKKKK..',
      '.....KK..KK.....',
      '.....KK..KK.....'
    ],
    owner: [
      '................',
      '................',
      '.....KKKKKK.....',
      '....KHHHHHHK....',
      '....KHSSSSHK....',
      '....KSSSSSSK....',
      '....KSSSSSSK....',
      '.....KSSSSK.....',
      '....KKKKKKKK....',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCKKK.',
      '...KKCCCCCCKKBBK',
      '.....KK..KK.KBBK',
      '.....KK..KK.KKKK'
    ],
    elder2: [
      '................',
      '................',
      '.....KKKKKK.....',
      '....KHHHHHHK....',
      '...KHHHSSSSK....',
      '....KSSSSSSK....',
      '....KSSSSSSK....',
      '.....KSSSSK.....',
      '....KKKKKKKK....',
      '...KCCCCCCCCK...',
      'K..KCCCCCCCCK...',
      'K..KCCCCCCCCK...',
      'K..KCCCCCCCCK...',
      '.K.KKCCCCCCKK...',
      '.KK..KK..KK.....',
      '.....KK..KK.....'
    ],
    plain2: [
      '................',
      '................',
      '.....KKKKKK.....',
      '....KHHHHHHK....',
      '....KHSSSSHK....',
      '....KSSSSSSK....',
      '....KSSSSSSK....',
      '.....KSSSSK.....',
      '....KKKKKKKK....',
      '...KCCCCCCCCK...',
      '...KCCCCCCCCK...',
      '..KCCCCCCCCCCK..',
      '..KCCCCCCCCCCK..',
      '..KKKKKKKKKKKK..',
      '.....KK..KK.....',
      '.....KK..KK.....'
    ],
    floor: [
      '................',
      '................',
      '..KKKKKKKKKKKK..',
      '..KWWWWWWWWWWK..',
      '..KWKKKKKKKKWK..',
      '..KWKGGGGGGKWK..',
      '..KWKGGGGGGKWK..',
      '..KWKGGGGGGKWK..',
      '..KWKKKKKKKKWK..',
      '..KWWWWWWWWWWK..',
      '..KWKKKKKKKKWK..',
      '..KWKGGGGGGKWK..',
      '..KWKGGGGGGKWK..',
      '..KWKKKKKKKKWK..',
      '..KWWWWWWWWWWK..',
      '..KKKKKKKKKKKK..'
    ]
  };

  var DIGITS = {
    '0': ['111', '101', '101', '101', '111'],
    '1': ['010', '110', '010', '010', '111'],
    '2': ['111', '001', '111', '100', '111'],
    '3': ['111', '001', '111', '001', '111'],
    '4': ['101', '101', '111', '001', '001'],
    '5': ['111', '100', '111', '001', '111'],
    '6': ['111', '100', '111', '101', '111'],
    '7': ['111', '001', '001', '001', '001'],
    '8': ['111', '101', '111', '101', '111'],
    '9': ['111', '101', '111', '001', '111']
  };

  function darken(hex) {
    return BODY_DARK[hex] || '#8A4A34';
  }

  function drawSprite(canvas, trait, bodyColor) {
    var rows = SPRITES[trait] || SPRITES.plain;
    var ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 16, 16);
    var dark = darken(bodyColor);
    for (var y = 0; y < rows.length; y++) {
      var row = rows[y];
      for (var x = 0; x < row.length; x++) {
        var ch = row.charAt(x);
        if (ch === '.') continue;
        var color;
        if (ch === 'C') color = bodyColor;
        else if (ch === 'D') color = dark;
        else color = PAL[ch] || '#161B1E';
        ctx.fillStyle = color;
        ctx.fillRect(x, y, 1, 1);
      }
    }
  }

  function makeSprite(trait, bodyColor, size) {
    var c = document.createElement('canvas');
    c.width = 16;
    c.height = 16;
    c.className = 'pixel-sprite';
    c.style.width = size + 'px';
    c.style.height = size + 'px';
    c.style.imageRendering = 'pixelated';
    drawSprite(c, trait, bodyColor);
    const face = (SPRITES[trait] || SPRITES.plain).findIndex((row,y)=>y>=5 && row.includes('SSSSS'));
    if(face>=0){
      const ctx=c.getContext('2d');
      ctx.fillStyle='#231d36'; ctx.fillRect(6,face,1,1); ctx.fillRect(9,face,1,1);
      ctx.fillStyle='#e98974'; ctx.fillRect(5,face+1,1,1); ctx.fillRect(10,face+1,1,1);
    }
    return c;
  }

  /* 当前楼层点阵显示：42×25，两位数字，3×5 字模 ×5 */
  function drawFloorDisplay(canvas, floor) {
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#161B1E';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    var text = String(floor);
    if (text.length < 2) text = '0' + text;
    var scale = 7;
    var digitW = 3 * scale;
    var gap = 4;
    var totalW = digitW * text.length + gap * (text.length - 1);
    var startX = Math.floor((canvas.width - totalW) / 2);
    for (var d = 0; d < text.length; d++) {
      var glyph = DIGITS[text.charAt(d)] || DIGITS['0'];
      for (var gy = 0; gy < 5; gy++) {
        for (var gx = 0; gx < 3; gx++) {
          if (glyph[gy].charAt(gx) !== '1') continue;
          ctx.fillStyle = '#E3C06A';
          ctx.fillRect(startX + d * (digitW + gap) + gx * scale, gy * scale, scale, scale);
        }
      }
    }
  }

  window.PixelSprites = {
    PAL: PAL,
    make: makeSprite,
    draw: drawSprite,
    drawFloorDisplay: drawFloorDisplay,
    traits: Object.keys(SPRITES),
    sprites: SPRITES
  };
})();
