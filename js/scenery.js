// 云栖大厦：三倍像素网格，所有布景本地绘制。
window.Scenery = (function(){
  const ink='#17213b', gold='#ffcb64', light='#ffefb4', teal='#58c9bb';
  function brush(c,w,h){
    c.width=w;c.height=h; const ctx=c.getContext('2d');
    return (x,y,a,b,color)=>{ctx.fillStyle=color;ctx.fillRect(x,y,a,b);};
  }
  function title(){
    const c=document.createElement('canvas'); c.className='panorama';
    document.querySelector('.menu-head').prepend(c);
    const r=brush(c,426,104);
    ['#574e96','#8763a1','#c5789e','#ef8987','#ffa477','#ffcd89'].forEach((a,i)=>r(0,18*i,426,19,a));
    for(let i=0;i<55;i++)r(i*73%426,i*37%43,1,1,'#ffe7ba');
    for(let y=-17;y<=17;y++){const x=Math.round(Math.sqrt(289-y*y));r(291-x,40+y,2*x+1,1,light);}
    for(let i=0;i<16;i++){let x=(i*77)%426,y=(i*13)%43+8; r(x,y,24,1,'#ffbe9b');r(x+6,y-2,9,2,'#ffbe9b');r(x+2,y+3,12,1,'#f79995');}
    for(let j=0;j<3;j++)for(let i=0;i<29;i++){
      const x=i*16-j*7,y=38+j*18+(i*37+j*7)%29, col=['#a6688e','#654f80','#34345c'][j];
      r(x,y,15,90,col);r(x+3,y-3,8,4,col); if(i%3===0)r(x+8,y-10,1,9,col);
      for(let a=2;a<14;a+=4)for(let b=y+3;b<94;b+=5)if((a+b+i)%3)r(x+a,b,2,2,(b+i)%2?'#fdaa80':'#ffd089');
    }
    // Elevated railway and a commuter train
    r(0,91,426,4,ink);for(let x=0;x<426;x+=22)r(x,93,3,11,ink);
    for(let x=188;x<311;x+=32){r(x,80,31,11,ink);r(x+1,81,29,8,'#ffe5af');r(x+1,87,29,2,'#ea6651');for(let a=3;a<29;a+=5)r(x+a,82,4,4,'#455475');}
    // Lit rooftop lift house, cables, steel braces and observation windows
    r(330,9,87,95,ink);r(335,6,75,3,ink);r(345,2,22,4,ink);r(401,0,1,9,ink);r(400,0,3,2,'#ff725e');
    r(334,13,78,91,'#405479'); r(352,13,42,91,ink);
    for(let x of [337,397])for(let y=16;y<103;y+=17){r(x,y,12,13,ink);r(x+1,y+1,10,10,(x+y)%3?gold:'#77acbc');r(x+5,y+1,1,11,ink);r(x,y+6,12,1,ink);}
    for(let x of [355,360,371,374,385,390])r(x,14,1,90,'#7586a2');
    r(354,25,38,42,ink);r(355,26,36,40,gold);r(357,28,32,36,'#cf674d');r(358,30,30,33,ink);r(359,31,28,31,light);r(359,31,28,3,'#edab61');r(372,31,1,31,'#edab61');
    r(0,98,426,6,ink);r(0,97,426,1,teal);
    for(let i=0;i<6;i++){
      const p=PixelSprites.make(['cake','parcel','cat','elder','hat','plain'][i],['#C9A03C','#5C7480','#B85C3E','#6F7F63','#7E97A3','#B85C3E'][i],i<2?46:55);
      p.classList.add('cast');p.style.left=(i<2?1077+i*37:582+(i-2)*54)+'px';p.style.bottom=(i<2?125:21)+'px';p.style.animationDelay=(-i*.26)+'s';c.parentNode.append(p);
    }
  }
  function room(row,f,chapter){
    const c=document.createElement('canvas');c.className='room';row.prepend(c);
    const r=brush(c,320,28),wall=['#ead1a5','#b7d5c9','#e8bdac','#aebed4','#dec6a9','#c0c7ad','#b8b3db','#d7b4ad','#b9d4db'][f-1];
    r(0,0,320,28,wall);r(0,0,320,2,'#2d324c40');r(0,17,320,8,'#39486835');r(0,16,320,1,'#fff6d080');r(0,25,320,3,'#64607a');r(0,24,320,1,ink);
    for(let x=8;x<320;x+=58){r(x,2,1,22,'#48536a22');r(x+10,2,19,1,'#796e7a');r(x+11,3,17,1,'#fffbd4');}
    for(let x of [146,183,220]){
      r(x,5,32,15,'#505373');r(x+1,6,30,13,['#8adbe3','#79c1ef','#f59288','#504b8c'][chapter]);
      for(let j=0;j<6;j++){const h=3+(j*17+f+x)%7;r(x+1+j*5,19-h,5,h,['#68a5b4','#5c89b0','#ac637a','#292d58'][chapter]);r(x+2+j*5,20-h,2,1,chapter>1?gold:'#c8e8d7');}
      r(x+15,5,2,15,'#505373');r(x,19,32,2,'#faf0ca');
    }
    function pot(x){r(x+4,14,1,8,'#346366');r(x,12,4,5,'#38877b');r(x+3,9,4,6,'#5da67c');r(x+5,14,5,4,'#317267');r(x+2,19,6,5,'#b75544');r(x+1,18,8,2,'#fff0ca');}
    pot(132);pot(306);
    const x=263;
    if(f%3===1){r(x,14,33,10,'#844a50');r(x-1,13,35,2,light);r(x+4,8,10,6,ink);r(x+5,9,8,3,teal);r(x+22,10,6,3,'#f1a449');for(let j=0;j<4;j++)r(x+2+j*8,16,6,7,'#be7157');}
    if(f%3===2){r(x,5,36,19,'#744c4d');for(let j=0;j<2;j++)for(let b=0;b<11;b++)r(x+2+b*3,7+j*9,2,6,[light,teal,'#c57a68','#8aa2be'][(b+j+f)%4]);}
    if(f%3===0){r(x,13,31,10,'#44687a');r(x+1,14,29,5,teal);r(x+1,19,29,2,'#81dfc9');r(x+15,14,1,5,'#44687a');r(x-2,16,4,7,'#325064');r(x+29,16,4,7,'#325064');r(x+7,5,16,6,'#905352');r(x+8,6,14,4,light);r(x+10,7,6,2,'#ff9971');}
  }
  title();return {room};
})();
