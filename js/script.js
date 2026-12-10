(function(){
  var G={usha:{g:"Respected Smt. Usha Priyadarshi Ji,",a:1},bharti:{g:"Respected Smt. Bharti Saini Ji,",a:1},sidharth:{g:"Respected Mr. Sidharth Yadav Ji,",a:2}};
  var guest=G[(new URLSearchParams(location.search).get("guest")||"").toLowerCase()];
  if(guest){document.getElementById("greet1").textContent=guest.g;document.getElementById("greet2").textContent=guest.g;}

  // bunting
  var bc=["#2a3f9a","#ffffff","#3b5bdb","#9fb4ff","#1e2c56","#e0367f","#f5c518"],bs='<path d="M0 6 Q240 34 480 6" stroke="#9aa6c8" fill="none"/>';
  for(var i=0;i<16;i++){var x=i*30+2,y=6+28*Math.sin(Math.PI*(x+14)/480)*0.95;bs+='<path d="M'+x+' '+(y-1)+' L'+(x+26)+' '+(y-1)+' L'+(x+13)+' '+(y+22)+' Z" fill="'+bc[i%bc.length]+'" stroke="#c9d2ea" stroke-width=".6"/>';}
  if(document.getElementById("bunting"))document.getElementById("bunting").innerHTML=bs;

  var p1=[["Lamp Lighting & Mantras","02:00"],["Ganesh Vandana","05:00"],["Principal Ma'am's Speech","05:00"],["Welcome Dance","04:00"],["Swagatam","05:00"],["Robo Dance","04:00"],["Puppet Dance","05:00"],["Masti Express","04:00"],["MD Sir's Speech","05:00"],["Chief Guest's Speech","10:00"],["Inauguration of E-Library","05:00"],["Fairy Dance","04:00"],["Nritya Tarang – A Symphony of Grace","05:00"],["Forest Fiesta","04:00"],["Aabhar ke Sur","05:00"],["Bachpan Bash","07:00"],["Grand Finale","05:00"],["Vote of Thanks","02:00"],["National Anthem","02:00"]];
  var ras={"Shringar Ras":"#e0367f","Vatsalya Ras":"#f39ab8","Raudra Ras":"#d7262b","Bibhatsya Ras":"#6c8a2a","Karun Ras":"#7d8fa8","Hasya Ras":"#f5c518","Adbhut Ras":"#9b59d0","Bhayanak Ras":"#5a5a6a","Shant Ras":"#e8f2ff","Veer Ras":"#f07a1a"};
  var p2=[["Lamp Lighting","05:00"],["Saraswati Vandana","05:00"],["Welcome Song","04:00"],["Principal Address","05:00"],["Navras Dance","05:00"],["Navras Song","05:00"],["Shringar Ras","07:00"],["Vatsalya Ras","05:00"],["MD Sir Speech","05:00"],["Chief Guest Honour and Speech","10:00"],["Felicitation of Students","05:00"],["Inauguration of E-Library","05:00"],["Raudra Ras","09:00"],["Bibhatsya Ras","06:00"],["Karun Ras","06:00"],["Hasya Ras","07:00"],["Adbhut Ras","06:00"],["Bhayanak Ras","07:00"],["Shant Ras","05:00"],["Veer Ras","06:00"],["School Song","05:00"],["Grand Finale","07:00"],["Vote of Thanks","02:00"],["National Anthem","02:00"]];
  function fill(id,arr,showN){if(!document.getElementById(id))return;var h="";arr.forEach(function(r,i){var dot=ras[r[0]]?'<span class="dot" style="background:'+ras[r[0]]+'"></span>':'';h+='<li class="'+(i>=showN?'hide':'')+'"><span class="n">'+(i+1)+'</span><span class="t">'+r[0]+dot+'</span><span class="d">'+r[1]+'</span></li>';});document.getElementById(id).innerHTML=h;}
  fill("list1",p1,8);fill("list2",p2,8);
  document.querySelectorAll("[data-toggle]").forEach(function(b){b.addEventListener("click",function(){var p=document.getElementById(b.dataset.toggle);p.classList.toggle("open");b.textContent=p.classList.contains("open")?"Show Less":"View Full Programme";if(!p.classList.contains("open"))p.scrollIntoView({behavior:"smooth"});});});


  document.querySelectorAll(".balloon").forEach(function(b){b.addEventListener("click",function(){if(b.classList.contains("popped"))return;b.classList.add("popped");burst(b,18);});});
  function gcal(t,st,en){return "https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(t)+"&dates="+st+"/"+en+"&ctz=Asia/Kolkata&location="+encodeURIComponent("The Venkateshwar School, Block F, Sushant Lok II, Sector 57, Gurugram")+"&details="+encodeURIComponent("Annual Day Celebration 2026 – The Venkateshwar School")}
  if(document.getElementById("cal1"))document.getElementById("cal1").href=gcal("Utsav-e-Bachpan – Annual Day, The Venkateshwar School","20261212T110000","20261212T123000");
  if(document.getElementById("cal2"))document.getElementById("cal2").href=gcal("Rang-e-NavRas – Annual Day, The Venkateshwar School","20261213T110000","20261213T131500");
  var R=[["Shringar","Love","#e0367f"],["Hasya","Joy","#f5c518"],["Karun","Compassion","#7d8fa8"],["Raudra","Anger","#d7262b"],["Veer","Courage","#f07a1a"],["Bhayanak","Fear","#5a5a6a"],["Bibhatsya","Disgust","#6c8a2a"],["Adbhut","Wonder","#9b59d0"],["Shant","Peace","#e8f2ff"]];
  var svg=document.getElementById("wheel");if(svg){var cx=180,cy=185,ro=170,ri=72,s="";
  function pt(rad,a){return (cx+rad*Math.cos(a)).toFixed(1)+","+(cy+rad*Math.sin(a)).toFixed(1)}
  R.forEach(function(r,i){var a0=Math.PI+i*Math.PI/9,a1=Math.PI+(i+1)*Math.PI/9,am=(a0+a1)/2;
    s+='<path data-i="'+i+'" fill="'+r[2]+'" d="M'+pt(ri,a0)+' L'+pt(ro,a0)+' A'+ro+','+ro+' 0 0 1 '+pt(ro,a1)+' L'+pt(ri,a1)+' A'+ri+','+ri+' 0 0 0 '+pt(ri,a0)+' Z"/>';
    s+='<text x="'+(cx+122*Math.cos(am)).toFixed(1)+'" y="'+(cy+122*Math.sin(am)+4).toFixed(1)+'" text-anchor="middle" font-size="10.5" font-family="Poppins" font-weight="600" fill="'+(i==8||i==1?'#111':'#fff')+'" pointer-events="none">'+r[0]+'</text>';});
  s+='<text x="180" y="168" text-anchor="middle" font-family="Cormorant Garamond,serif" font-weight="700" font-size="26" fill="#fff">नवरस</text>';
  svg.innerHTML=s;
  svg.querySelectorAll("path").forEach(function(p){p.addEventListener("click",function(){svg.querySelectorAll("path").forEach(function(q){q.classList.remove("on")});p.classList.add("on");var r=R[p.dataset.i];document.getElementById("rasinfo").innerHTML="<b>"+r[0]+" Ras</b><span>"+r[1]+" · Sunday, 13 December 2026 · 11:00 a.m.</span>";});});}

  var DAY=document.body.dataset.day||"both";
  var EV={"1":{s:new Date("2026-12-12T11:00:00+05:30").getTime(),e:new Date("2026-12-12T12:30:00+05:30").getTime(),n:"Utsav-e-Bachpan",d:"12 December"},"2":{s:new Date("2026-12-13T11:00:00+05:30").getTime(),e:new Date("2026-12-13T13:15:00+05:30").getTime(),n:"Rang-e-NavRas",d:"13 December"}};
  var LIST=DAY=="both"?[EV["1"],EV["2"]]:[EV[DAY]];
  function pad(n){return n<10?"0"+n:n}
  var dd=document.getElementById("dd"),hh=document.getElementById("hh"),mm=document.getElementById("mm"),ss=document.getElementById("ss");
  function tick(){var now=Date.now(),cd=document.getElementById("cd"),ev=null;
    for(var i=0;i<LIST.length;i++){if(now<LIST[i].e){ev=LIST[i];break;}}
    if(!ev){document.getElementById("cdTitle").textContent="Thank You";document.getElementById("cdFor").textContent="Thank you for being part of our celebration.";cd.style.display="none";return;}
    if(now>=ev.s){document.getElementById("cdTitle").textContent="The Show Is On!";document.getElementById("cdFor").textContent=ev.n+" is live on stage now";cd.style.display="none";return;}
    cd.style.display="";document.getElementById("cdFor").textContent=ev.n+" · "+ev.d+", 11:00 a.m.";
    var d=ev.s-now;dd.textContent=Math.floor(d/864e5);hh.textContent=pad(Math.floor(d/36e5)%24);mm.textContent=pad(Math.floor(d/6e4)%60);ss.textContent=pad(Math.floor(d/1e3)%60);}
  tick();setInterval(tick,1000);

  var toast=document.getElementById("toast");
  document.getElementById("copyAddr").addEventListener("click",function(){var a="The Venkateshwar School, Block F, Sushant Lok II, Sector 57, Gurugram, Haryana";(navigator.clipboard?navigator.clipboard.writeText(a):Promise.reject()).catch(function(){}).then(function(){toast.classList.add("show");setTimeout(function(){toast.classList.remove("show")},1800);});});
  document.getElementById("dockMap").addEventListener("click",function(e){e.preventDefault();document.querySelector(".venue").scrollIntoView({behavior:"smooth"});});

  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}})},{threshold:.12});
  document.querySelectorAll(".reveal").forEach(function(el){io.observe(el)});

  var cv=document.getElementById("confetti"),ctx=cv.getContext("2d"),parts=[],running=false;
  function size(){cv.width=innerWidth;cv.height=innerHeight}size();addEventListener("resize",size);
  var cols=["#ffffff","#3b5bdb","#9fb4ff","#2a3f9a","#dfe8ff","#e0367f","#f5c518"];
  function add(x,y,n,sp){for(var i=0;i<n;i++)parts.push({x:x,y:y,vx:(Math.random()-.5)*sp,vy:-Math.random()*sp*.9-2,r:Math.random()*360,vr:(Math.random()-.5)*12,s:5+Math.random()*6,c:cols[i%cols.length],life:120});if(!running){running=true;loop();}}
  function burst(el,n){var r=el.getBoundingClientRect();add(r.left+r.width/2,r.top+r.height/2,n,9);}
  function loop(){ctx.clearRect(0,0,cv.width,cv.height);parts=parts.filter(function(p){p.vy+=.18;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;p.life--;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r*Math.PI/180);ctx.fillStyle=p.c;ctx.globalAlpha=Math.min(1,p.life/40);ctx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);ctx.restore();return p.life>0&&p.y<cv.height+20;});if(parts.length)requestAnimationFrame(loop);else{running=false;ctx.clearRect(0,0,cv.width,cv.height);}}


  // ---------- background music (soft piano, royalty-free) ----------
  var bgm=new Audio(document.body.dataset.music);bgm.loop=true;bgm.volume=.45;var musicOn=false;
  function startMusic(){var p=bgm.play();if(p&&p.catch)p.catch(function(){});musicOn=true;document.getElementById("musicBtn").classList.remove("off");}
  function stopMusic(){bgm.pause();musicOn=false;document.getElementById("musicBtn").classList.add("off");}
  document.getElementById("musicBtn").addEventListener("click",function(){musicOn?stopMusic():startMusic();});
  document.addEventListener("visibilitychange",function(){if(document.hidden){bgm.pause();}else if(musicOn){bgm.play().catch(function(){});}});

  var stage=document.getElementById("stage");
  document.getElementById("openBtn").addEventListener("click",function(){
    stage.classList.add("opened");try{startMusic();}catch(e){}document.body.classList.remove("locked");document.body.classList.add("opened-site");
    for(var k=0;k<4;k++)setTimeout(function(){add(innerWidth*Math.random(),innerHeight*.25,40,12)},300+k*250);
    setTimeout(function(){stage.style.display="none";var tgt=guest&&document.getElementById(guest.a==1?"act1":"act2");if(tgt&&DAY=="both"){tgt.scrollIntoView({behavior:"smooth"});}},1700);
  });
})();
