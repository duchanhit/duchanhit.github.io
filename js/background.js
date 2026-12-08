(function(){
var cv=document.getElementById('fx'),c=cv.getContext('2d');
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var W=0,H=0,lw=0,acc='#F2B705',mute='#4D6074',boxes=[];
var names=['helmet','vest','person','gloves','goggles','boots','agent','node'];
function col(){var s=getComputedStyle(document.documentElement);acc=s.getPropertyValue('--accent').trim()||acc;mute=s.getPropertyValue('--mute').trim()||mute;}
function mk(){var z=.35+Math.random()*.65;return{x:Math.random()*W,y:Math.random()*H,z:z,w:(80+Math.random()*140)*z*1.4,h:(70+Math.random()*120)*z*1.4,vx:(Math.random()-.5)*1.1*z,vy:(Math.random()-.5)*.6*z,n:names[Math.random()*names.length|0],cf:.8+Math.random()*.19,t:Math.random()*260};}
function size(){
  var d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;
  cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0);
  if(W!==lw||!boxes.length){lw=W;boxes=[];for(var i=0;i<(W<760?5:10);i++)boxes.push(mk());}
  draw();
}
function draw(){
  c.clearRect(0,0,W,H);
  var sy=window.scrollY,P=H+200;
  boxes.forEach(function(b){
    var x=b.x,y=(((b.y-sy*b.z*.25)%P)+P)%P-100,L=Math.min(16,b.w/3);
    c.globalAlpha=.18+b.z*.3;c.strokeStyle=acc;c.lineWidth=2;
    c.beginPath();
    c.moveTo(x,y+L);c.lineTo(x,y);c.lineTo(x+L,y);
    c.moveTo(x+b.w-L,y);c.lineTo(x+b.w,y);c.lineTo(x+b.w,y+L);
    c.moveTo(x+b.w,y+b.h-L);c.lineTo(x+b.w,y+b.h);c.lineTo(x+b.w-L,y+b.h);
    c.moveTo(x+L,y+b.h);c.lineTo(x,y+b.h);c.lineTo(x,y+b.h-L);
    c.stroke();
    c.globalAlpha=.22+b.z*.35;c.fillStyle=mute;
    c.font='600 '+Math.round(10+b.z*3)+'px ui-monospace,Menlo,Consolas,monospace';
    c.fillText(b.n+' '+b.cf.toFixed(2),x,y-6);
  });
  c.globalAlpha=1;
}
var last=0;
function tick(t){
  var dt=Math.min(40,t-last)/16;last=t;
  boxes.forEach(function(b){
    b.x+=b.vx*dt;b.y+=b.vy*dt;b.t+=dt;
    if(b.x>W+50)b.x=-b.w-50;if(b.x<-b.w-50)b.x=W+50;
    if(b.t>260){b.t=0;b.cf=Math.min(.99,Math.max(.78,b.cf+(Math.random()-.5)*.08));}
  });
  draw();requestAnimationFrame(tick);
}
col();size();
addEventListener('resize',size);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(){col();draw();});
if(reduce){addEventListener('scroll',draw,{passive:true});}else{requestAnimationFrame(tick);}
})();
