/* Swayamvar opening (trial): darkness, light reveals Shri Ram, the camera moves in, all goes still while light
   gathers on Shiv ji's bow, it breaks, flowers rain down, then the invitation appears. Art: images/sway-1.webp (bow whole), images/sway-2.webp (bow broken), with see-through background.
   Without them only a golden bow is drawn. Tap to skip. */
window.Sway=(function(){
  const art=['images/sway-1.webp','images/sway-2.webp'].map(u=>{const i=new Image();i.src=u;return i});
  const ok=i=>i.complete&&i.naturalWidth>0;
  const clamp=v=>v<0?0:v>1?1:v, ramp=(t,a,b)=>clamp((t-a)/(b-a)), ease=v=>v*v*(3-2*v);
  const SOUND=true;                          /* false = silent */
  const BREAK=4.7, REVEAL=8.3, END=9.6;      /* seconds: change these to make it slower or faster */
  const SPEED=1.25;                          /* 1 = the earlier pace, bigger = quicker */
  const PUSH=2.6, STILL=3.5;                 /* camera starts moving in; everything goes quiet */
  const slow=t=>t<STILL?t:t<BREAK?STILL+(t-STILL)*.12:STILL+(BREAK-STILL)*.12+(t-BREAK);   /* petals almost stop */
  const off=document.createElement('canvas');
  const TURN=.46;                            /* how far the view swings left and right, in radians; 0 = no arc */
  /* -1 seen from the left, 1 from the right, 0 from the front (where it settles for the break) */
  const arc=t=>{const u=ramp(t,.9,BREAK-.15);return u<.6?-1+2*ease(u/.6):1-ease((u-.6)/.4)};
  /* where a point of the picture (px,py as parts of it) lands when the figure is turned by a */
  function proj(b,a,px,py){
    const th=a*TURN,x=px-.5,s=2.2/(2.2+x*Math.sin(th)),cy=b.y+b.h*.5;
    return {x:b.x+b.w*(.5+x*Math.cos(th)*s+a*.04), y:cy+(b.y+b.h*py-cy)*s, s};
  }
  function turned(src,b,a,dx){
    if(Math.abs(a)<.002){cx.drawImage(src,b.x+dx,b.y,b.w,b.h);return}
    const N=140,sw=src.naturalWidth||src.width,sh=src.naturalHeight||src.height;
    for(let i=0;i<N;i++){
      const l=proj(b,a,i/N,0).x, r=proj(b,a,(i+1)/N,0).x, m=proj(b,a,(i+.5)/N,0);
      cx.drawImage(src,i*sw/N,0,sw/N,sh,l+dx,m.y,r-l+.6,b.h*m.s);
    }
  }
  const COLS=['#ffd36b','#ffb02e','#f08aa0','#e2587a','#fff0b8'];
  let cv,cx,W,H,P,F,M,raf,timer,t0,reveal,finish,shown,ac,rang;

  function build(){
    cv=document.createElement('canvas');cv.id='sway';
    cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:40;cursor:pointer;touch-action:none';
    document.body.appendChild(cv);cx=cv.getContext('2d');
    const d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);
    const R=Math.random;
    P=Array.from({length:110},(_,i)=>({a:R()*6.283,r:.14+R()*.95,s:2+R()*4.5,v:.35+R()*.55,c:COLS[i%5],spin:R()*6}));
    F=Array.from({length:210},(_,i)=>({x:R(),d:R()*2,s:3+R()*5,v:.24+R()*.26,w:R()*6,c:['#ffb02e','#ff8a1e','#f08aa0','#e2587a','#ffd36b'][i%5]}));
    M=Array.from({length:46},()=>({x:R(),y:R(),s:.6+R()*1.8,v:.015+R()*.04,w:R()*6}));
    cv.addEventListener('click',e=>{e.stopPropagation();end()});
  }

  /* a soft temple bell, made in the browser so there is no sound file */
  function bell(freq,vol){
    if(!SOUND||!ac)return;
    const now=ac.currentTime;
    [[1,1],[2.02,.55],[2.98,.3],[4.16,.18],[5.43,.1]].forEach(([m,a])=>{
      const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=freq*m;
      g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(vol*a,now+.01);
      g.gain.exponentialRampToValueAtTime(.0001,now+3.2/Math.sqrt(m));
      o.connect(g);g.connect(ac.destination);o.start(now);o.stop(now+3.4);
    });
  }

  /* shankh (conch) call for the victory moment */
  function shankh(){
    if(!SOUND||!ac)return;
    const now=ac.currentTime+.15,f=ac.createBiquadFilter(),g=ac.createGain(),lfo=ac.createOscillator(),depth=ac.createGain();
    f.type='lowpass';f.frequency.setValueAtTime(600,now);f.frequency.linearRampToValueAtTime(1500,now+.6);
    g.gain.setValueAtTime(0,now);g.gain.linearRampToValueAtTime(.14,now+.35);g.gain.setValueAtTime(.14,now+1.7);g.gain.linearRampToValueAtTime(0,now+2.6);
    lfo.frequency.value=5.5;depth.gain.value=3;lfo.connect(depth);
    [[1,'sawtooth',.55],[2,'sine',.3],[3,'sine',.12]].forEach(([m,type,a])=>{
      const o=ac.createOscillator(),v=ac.createGain();o.type=type;v.gain.value=a;
      o.frequency.setValueAtTime(233*m,now);o.frequency.linearRampToValueAtTime(311*m,now+.5);
      depth.connect(o.frequency);o.connect(v);v.connect(f);o.start(now);o.stop(now+2.7);
    });
    f.connect(g);g.connect(ac.destination);lfo.start(now);lfo.stop(now+2.7);
  }

  /* a deep crack as the bow gives way */
  function crack(){
    if(!SOUND||!ac)return;
    const now=ac.currentTime,n=Math.floor(ac.sampleRate*.9),buf=ac.createBuffer(1,n,ac.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(Math.pow(1-i/n,9)+(i<n*.012?1.5:0));
    const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();
    src.buffer=buf;f.type='lowpass';f.frequency.setValueAtTime(5200,now);f.frequency.exponentialRampToValueAtTime(220,now+.8);g.gain.value=.5;
    src.connect(f);f.connect(g);g.connect(ac.destination);src.start(now);
    const o=ac.createOscillator(),v=ac.createGain();
    o.frequency.setValueAtTime(130,now);o.frequency.exponentialRampToValueAtTime(34,now+.9);
    v.gain.setValueAtTime(.45,now);v.gain.exponentialRampToValueAtTime(.001,now+1.2);
    o.connect(v);v.connect(ac.destination);o.start(now);o.stop(now+1.3);
  }

  let face=null;
  function petal(x,y,rot,s,c,a){
    if(face&&Math.hypot(x+face.dx-face.x,y-face.y)<face.r)return;
    cx.save();cx.translate(x,y);cx.rotate(rot);cx.globalAlpha=a;cx.fillStyle=c;
    cx.beginPath();cx.ellipse(0,0,s*1.5,s*.75,0,0,6.283);cx.fill();cx.restore();
  }

  function swirl(t){
    const R=Math.max(W,H)*.62, gather=ease(ramp(t,0,2.4)), burst=ease(ramp(t,slow(BREAK),slow(BREAK)+2.4));
    P.forEach(p=>{
      const ang=p.a+t*p.v*(1+.8*gather), rad=R*p.r*(1.25-.6*gather)+R*1.3*burst*(.4+p.r);
      petal(W/2+Math.cos(ang)*rad, H*.48+Math.sin(ang)*rad*.72, ang+p.spin+t, p.s, p.c, .8*ramp(t,0,.6));
    });
  }

  /* pushpa vrishti: flowers falling from above once the bow breaks */
  function shower(t){
    if(t<BREAK)return;
    F.forEach(f=>{
      const k=t-BREAK-f.d*.6;if(k<0)return;
      const y=-20+k*H*f.v+k*k*H*.025;if(y>H+20)return;
      petal(f.x*W+Math.sin(k*2+f.w)*18, y, f.w+k*2.2, f.s, f.c, .95*ramp(k,0,.3));
    });
  }

  function motes(t){
    cx.fillStyle='#ffe9ad';
    M.forEach(m=>{
      const y=((m.y-t*m.v)%1+1)%1;
      cx.globalAlpha=ramp(t,.4,1.6)*(.35+.35*Math.sin(t*2+m.w));
      cx.beginPath();cx.arc(m.x*W+Math.sin(t+m.w)*6,y*H,m.s,0,6.283);cx.fill();
    });
    cx.globalAlpha=1;
  }

  /* slowly turning rays of light and two thin rings behind the head */
  function halo(t,x,y){
    const a=ease(ramp(t,1.6,3)), more=ease(ramp(t,BREAK,BREAK+.8)), R=Math.max(W,H)*(.55+.45*more);
    cx.save();cx.translate(x,y);cx.rotate(slow(t)*.09+Math.max(0,t-BREAK)*.12);cx.globalCompositeOperation='lighter';
    const g=cx.createRadialGradient(0,0,0,0,0,R);
    g.addColorStop(0,'rgba(255,208,110,'+(.20+.28*more)*a+')');g.addColorStop(1,'rgba(255,190,80,0)');
    cx.fillStyle=g;
    for(let i=0;i<24;i++){
      const s=i*6.283/24, w=i%2?.045:.075;
      cx.beginPath();cx.moveTo(0,0);cx.arc(0,0,R,s-w,s+w);cx.closePath();cx.fill();
    }
    cx.strokeStyle='#ffd97a';
    [.19,.215].forEach((r,i)=>{cx.globalAlpha=a*(i?.3:.55);cx.lineWidth=i?1:2;cx.beginPath();cx.arc(0,0,Math.min(W,H*.6)*r,0,6.283);cx.stroke()});
    cx.restore();
  }

  function rings(t,x,y){
    [0,.35,.7].forEach(d=>{
      const k=ramp(t,BREAK+d,BREAK+d+1.3);if(k<=0||k>=1)return;
      cx.save();cx.globalAlpha=(1-k)*.8;cx.strokeStyle='#ffe3a0';cx.lineWidth=3*(1-k)+1;
      cx.beginPath();cx.arc(x,y,10+Math.max(W,H)*.7*ease(k),0,6.283);cx.stroke();cx.restore();
    });
  }

  function bow(t){
    const L=Math.min(W,H)*.30, bend=ease(ramp(t,2,BREAK)), fly=ease(ramp(t,BREAK,BREAK+1.1));
    cx.save();cx.translate(W/2,H*.46);
    cx.globalAlpha=ramp(t,.6,1.6)*(1-ramp(t,BREAK+.6,BREAK+1.4));
    cx.lineCap='round';cx.shadowColor='#ffcf5a';cx.shadowBlur=18+22*bend;
    [-1,1].forEach(s=>{
      cx.save();cx.translate(s*L*.55*fly,s*-L*.12*fly);cx.rotate(s*.9*fly);
      cx.strokeStyle='#f3c25a';cx.lineWidth=11;cx.beginPath();cx.moveTo(0,-L*.18);
      cx.bezierCurveTo(s*L*.35,-L*.34-L*.07*bend,s*L*.72,-L*.1,s*L*(1-.12*bend),L*.3*bend);cx.stroke();
      cx.restore();
    });
    cx.restore();
  }

  /* where the figure sits on screen */
  function box(scale){
    const r=ok(art[0])?art[0].naturalHeight/art[0].naturalWidth:1.777;
    const h=Math.min(H*.76,W*r)*scale;return {w:h/r,h,x:(W-h/r)/2,y:H*.53-h/2};
  }

  /* lit: 0..1, light spreading out from the crown until the whole figure shows */
  function figure(img,alpha,scale,dx,lit,a){
    if(!ok(img)||alpha<=0||lit<=0)return;
    const b=box(scale);
    cx.save();cx.globalAlpha=alpha;
    if(lit<1){
      const w=Math.ceil(b.w*2),h=Math.ceil(b.h*2);off.width=w;off.height=h;const o=off.getContext('2d');
      o.drawImage(img,0,0,w,h);o.globalCompositeOperation='destination-in';
      const R=h*(.06+1.15*lit),g=o.createRadialGradient(w*.457,h*.235,0,w*.457,h*.235,R);
      g.addColorStop(0,'#000');g.addColorStop(.6,'#000');g.addColorStop(1,'rgba(0,0,0,0)');
      o.fillStyle=g;o.fillRect(0,0,w,h);
      turned(off,b,a||0,dx||0);
    }else turned(img,b,a||0,dx||0);
    cx.restore();
  }

  /* a soft round light */
  function glow(x,y,r,a,col){
    if(a<=0||r<=0)return;
    const g=cx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'rgba('+col+','+a+')');g.addColorStop(1,'rgba('+col+',0)');
    cx.fillStyle=g;cx.beginPath();cx.arc(x,y,r,0,6.283);cx.fill();
  }

  /* two lights run along the bow, from its tips to the place where it will break (points are parts of the picture) */
  const UPPER=[[.645,.022],[.70,.075],[.775,.135],[.80,.20],[.785,.265],[.78,.31]];
  const LOWER=[[.77,.905],[.82,.82],[.85,.71],[.81,.60],[.805,.49],[.79,.39],[.79,.355]];
  function bowLight(t,b,a){
    const k=ramp(t,STILL-.2,BREAK-.15);if(k<=0||t>=BREAK)return;
    cx.save();cx.globalCompositeOperation='lighter';
    [UPPER,LOWER].forEach(path=>{
      const n=path.length-1;
      for(let i=0;i<14;i++){
        const u=ease(k)*n-i*.11;if(u<0)break;
        const j=Math.min(n-1,Math.floor(u)),f=u-j,p=path[j],q=path[j+1];
        const at=proj(b,a,p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f);
        glow(at.x, at.y, b.w*(.05-.0026*i), .75*(1-i/14), '255,226,140');
      }
    });
    const snap=proj(b,a,.788,.332);
    glow(snap.x,snap.y,b.w*(.06+.18*k*k),k*k*(.85+.15*Math.sin(t*30)),'255,246,210');
    cx.restore();
  }

  function draw(t){
    cx.clearRect(0,0,W,H);
    const j=t>=BREAK&&t<BREAK+.45?(1-ramp(t,BREAK,BREAK+.45))*9:0;
    cv.style.transform=j?'translate('+Math.sin(t*90)*j+'px,'+Math.cos(t*70)*j+'px) scale(1.03)':'';
    cv.style.opacity=1-ease(ramp(t,REVEAL+.1,END));
    const g=cx.createRadialGradient(W/2,H*.46,0,W/2,H*.46,Math.max(W,H)*.75);
    g.addColorStop(0,'#5c1a2c');g.addColorStop(.55,'#260a1a');g.addColorStop(1,'#0e030c');
    cx.globalAlpha=ease(ramp(t,0,.5));cx.fillStyle='#060106';cx.fillRect(0,0,W,H);
    cx.globalAlpha=ease(ramp(t,1.2,2.8));cx.fillStyle=g;cx.fillRect(0,0,W,H);cx.globalAlpha=1;
    const has=ok(art[0]), two=ok(art[1]);
    const grow=.93+.07*ease(ramp(t,.6,PUSH))+.035*ease(ramp(t,BREAK,END)), b=box(grow);
    const win=ease(ramp(t,BREAK,BREAK+1));          /* the hall turns from maroon to warm gold */
    if(win>0){
      const v=cx.createRadialGradient(W/2,H*.45,0,W/2,H*.45,Math.max(W,H)*.7);
      v.addColorStop(0,'rgba(214,132,38,'+.75*win+')');v.addColorStop(1,'rgba(110,26,30,'+.6*win+')');
      cx.fillStyle=v;cx.fillRect(0,0,W,H);
    }
    /* camera: glides in toward the face and the hand on the bow, springs back as it breaks */
    const out=ramp(t,BREAK,BREAK+.55), cam=t<BREAK?ease(ramp(t,PUSH,BREAK-.25)):Math.pow(1-out,3);
    const zx=has?b.x+b.w*.62:W/2, zy=has?b.y+b.h*.31:H*.46, z=1+.34*cam;
    cx.save();cx.translate(zx+(W/2-zx)*.75*cam, zy+(H*.45-zy)*.75*cam);cx.scale(z,z);cx.translate(-zx,-zy);
    const a=arc(t), head=proj(b,a,.457,.235), nose=proj(b,a,.47,.25), pt=slow(t);
    const hx=has?head.x:W/2, hy=has?head.y:H*.46;
    face=null;
    /* depth: what is behind Him slides one way, the petals in front slide the other */
    const slide=(k,draw)=>{cx.save();cx.translate(a*W*k,0);draw();cx.restore()};
    slide(.12,()=>{halo(t,hx,hy);motes(pt)});
    face=has?{x:nose.x,y:nose.y,r:b.w*.17,dx:-a*W*.13}:null;
    slide(-.13,()=>swirl(pt));
    if(face)face.dx=0;
    const still=ease(ramp(t,STILL-.3,STILL+.5))*(t<BREAK?1:0);   /* the hall darkens, He stays bright */
    if(still>0){cx.fillStyle='rgba(8,1,8,'+.55*still+')';cx.fillRect(-W,-H,W*3,H*3)}
    glow(hx,hy,b.w*.42,ease(ramp(t,.15,1))*(1-ramp(t,2.2,3)*.6),'255,205,105');   /* first light: only the halo */
    const bx=has?proj(b,a,.788,.332).x:W/2, by=has?proj(b,a,.788,.332).y:H*.46;   /* where the bow snaps */
    rings(t,bx,by);
    const flash=t<BREAK?0:1-ramp(t,BREAK,BREAK+1.1);
    if(flash>0){
      const f=cx.createRadialGradient(bx,by,0,bx,by,Math.max(W,H)*(.12+.5*ramp(t,BREAK,BREAK+1)));
      f.addColorStop(0,'rgba(255,250,225,'+flash+')');f.addColorStop(.5,'rgba(255,214,130,'+flash*.5+')');f.addColorStop(1,'rgba(255,214,130,0)');
      cx.fillStyle=f;cx.fillRect(-W,-H,W*3,H*3);
    }
    const swap=ease(ramp(t,BREAK-.04,BREAK+.2)), lit=ramp(t,.9,2.8);
    const shake=t>BREAK-.45&&t<BREAK?Math.sin(t*70)*1.6*ramp(t,BREAK-.45,BREAK):0;
    figure(art[0],two?1-swap:1,grow,shake,lit,a);
    figure(art[1],swap,grow,0,1,a);
    if(has)bowLight(t,b,a);else bow(t);
    cx.restore();
    shower(t);
    const word=ease(ramp(t,BREAK+.5,BREAK+1.4));
    if(word>0){
      cx.save();cx.globalAlpha=word;cx.textAlign='center';cx.textBaseline='middle';
      cx.font="700 "+Math.round(Math.min(W*.105,44)*(1.18-.18*word))+"px 'Noto Serif Devanagari','Tiro Devanagari Hindi',serif";
      cx.shadowColor='#ffb02e';cx.shadowBlur=18;cx.fillStyle='#ffe7ab';
      cx.lineWidth=4;cx.strokeStyle='rgba(70,12,20,.75)';const wy=Math.max(38,box(.97).y*.55);cx.strokeText('॥ जय श्री राम ॥',W/2,wy);cx.fillText('॥ जय श्री राम ॥',W/2,wy);cx.restore();
    }
  }

  function doReveal(){if(!shown){shown=true;reveal&&reveal()}}
  function end(){
    if(!cv)return;cancelAnimationFrame(raf);clearTimeout(timer);doReveal();
    cv.remove();cv=null;finish&&finish();
    if(ac){const a=ac;ac=null;setTimeout(()=>a.close(),3500)}
  }
  function tick(now){
    if(!cv)return;if(!t0)t0=now;const t=(now-t0)/1000*SPEED;
    if(t>=BREAK&&!rang){rang=true;crack();setTimeout(()=>{bell(523,.16);bell(784,.08);shankh()},350);setTimeout(()=>bell(659,.1),800);setTimeout(()=>bell(784,.1),1250)}
    if(t>=REVEAL)doReveal();
    if(t>=END)return end();
    draw(t);raf=requestAnimationFrame(tick);
  }
  return {
    play(onReveal,onEnd){
      reveal=onReveal;finish=onEnd;shown=false;rang=false;t0=0;build();
      try{const A=window.AudioContext||window.webkitAudioContext;if(SOUND&&A){ac=new A();bell(262,.14)}}catch(e){}
      draw(0);raf=requestAnimationFrame(tick);timer=setTimeout(end,(END+1.5)*1000);
    },
    /* for testing: freeze on one moment */
    still(t){if(!cv)build();cancelAnimationFrame(raf);clearTimeout(timer);draw(t)},
    stop:end
  };
})();
