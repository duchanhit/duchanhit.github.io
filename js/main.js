(function(){
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var hero=document.querySelector('.hero'),h1=hero.querySelector('h1');
var mx=0,my=0;
document.querySelectorAll('.proj').forEach(function(el){
  el.addEventListener('pointermove',function(e){
    if(e.pointerType==='touch'||reduce)return;
    var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    el.style.transform='rotateY('+(x*12)+'deg) rotateX('+(-y*12)+'deg) translateZ(8px)';
  });
  el.addEventListener('pointerleave',function(){el.style.transform='';});
});
hero.addEventListener('pointermove',function(e){
  var r=hero.getBoundingClientRect();
  mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5;
  if(!reduce)h1.style.transform='rotateY('+(mx*14)+'deg) rotateX('+(-my*14)+'deg)';
});
hero.addEventListener('pointerleave',function(){mx=0;my=0;h1.style.transform='';});
var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.3});
document.querySelectorAll('.bars').forEach(function(b){io.observe(b);});
var cv=document.getElementById('bg');
try{
  var R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
  R.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
  var scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,.1,100);cam.position.z=7;
  var g=new THREE.Group();scene.add(g);
  var pts=[],i,j;
  for(i=0;i<70;i++){
    var v=new THREE.Vector3(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize().multiplyScalar(1.9+Math.random()*.8);
    pts.push(v);
  }
  var pg=new THREE.BufferGeometry().setFromPoints(pts);
  var pm=new THREE.PointsMaterial({size:.14,sizeAttenuation:true});
  g.add(new THREE.Points(pg,pm));
  var seg=[];
  for(i=0;i<pts.length;i++)for(j=i+1;j<pts.length;j++)if(pts[i].distanceTo(pts[j])<1.7){seg.push(pts[i],pts[j]);}
  var lm=new THREE.LineBasicMaterial({transparent:true,opacity:.5});
  g.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(seg),lm));
  var wm=new THREE.MeshBasicMaterial({wireframe:true,transparent:true,opacity:.35});
  var core=new THREE.Mesh(new THREE.IcosahedronGeometry(1.1,1),wm);g.add(core);
  function colors(){
    var s=getComputedStyle(document.documentElement);
    pm.color.set(s.getPropertyValue('--accent').trim());
    lm.color.set(s.getPropertyValue('--mute').trim());
    wm.color.set(s.getPropertyValue('--accent').trim());
    if(reduce)R.render(scene,cam);
  }
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change',colors);
  function size(){
    var w=hero.clientWidth,h=hero.clientHeight;
    R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();
    g.position.x=w>760?2.6:0;
    if(reduce)R.render(scene,cam);
  }
  new ResizeObserver(size).observe(hero);
  colors();size();
  var on=true;
  function frame(){
    if(!on)return;
    g.rotation.y+=.004;
    g.rotation.x+=((my*.9)-g.rotation.x)*.04;
    g.rotation.z=window.scrollY*.0012;
    core.rotation.y-=.01;
    R.render(scene,cam);
    requestAnimationFrame(frame);
  }
  if(!reduce){
    new IntersectionObserver(function(en){
      var was=on;on=en[0].isIntersecting;
      if(on&&!was)requestAnimationFrame(frame);
    }).observe(hero);
    requestAnimationFrame(frame);
  }
}catch(err){cv.style.display='none';}
/* progress bar */
var prog=document.getElementById('prog');
function sp(){var m=document.documentElement.scrollHeight-innerHeight;prog.style.transform='scaleX('+(m>0?scrollY/m:0)+')';}
addEventListener('scroll',sp,{passive:true});sp();
/* card glare */
document.querySelectorAll('.proj').forEach(function(el){el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--gx',(e.clientX-r.left)+'px');el.style.setProperty('--gy',(e.clientY-r.top)+'px');});});
if(!reduce){
  /* magnetic buttons */
  document.querySelectorAll('.btn').forEach(function(b){
    b.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.2)+'px,'+((e.clientY-r.top-r.height/2)*.3)+'px)';});
    b.addEventListener('pointerleave',function(){b.style.transform='';});
  });
  /* title letters */
  var txt=h1.textContent;h1.setAttribute('aria-label',txt);h1.textContent='';
  txt.split('').forEach(function(c,i){if(c===' '){h1.appendChild(document.createTextNode(' '));return;}var s=document.createElement('span');s.className='ch';s.setAttribute('aria-hidden','true');s.style.setProperty('--i',i);s.textContent=c;h1.appendChild(s);});
  /* typing line */
  var tw=hero.querySelector('.lead span');
  if(tw){
    var words=['Python, LLM agents, object detection.','Multi-agent systems for finance.','DETR models for PPE detection.','Research that ships.'],wi=0,ci=0,del=false,cur=document.createElement('i');
    cur.className='cur';
    (function type(){var w=words[wi];ci+=del?-1:1;tw.textContent=w.slice(0,ci);tw.appendChild(cur);var d=del?25:55;
      if(!del&&ci===w.length){del=true;d=1600;}else if(del&&ci===0){del=false;wi=(wi+1)%words.length;d=300;}
      setTimeout(type,d);})();
  }
  /* 3D reveal on scroll */
  var rio=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target);}});},{threshold:.15});
  document.querySelectorAll('section h2,.tl li,.about > *').forEach(function(el,i){el.classList.add('rv');el.style.transitionDelay=(i%3*90)+'ms';rio.observe(el);});
  /* detector box that snaps to what you point at */
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
    var det=document.querySelector('.det'),dl=det.firstElementChild;
    var sel=[['.proj','project'],['.btn','button'],['section h2','heading'],['.chips li','tag'],['.bar','skill'],['.tl li','experience'],['nav a','link'],['.frame','engineer'],['.photo','person']];
    document.addEventListener('pointerover',function(e){
      for(var k=0;k<sel.length;k++){var t=e.target.closest(sel[k][0]);
        if(t){var r=t.getBoundingClientRect();if(!t.dataset.c)t.dataset.c=(0.9+Math.random()*.09).toFixed(2);
          det.style.opacity=1;det.style.width=r.width+'px';det.style.height=r.height+'px';det.style.transform='translate('+r.left+'px,'+r.top+'px)';dl.textContent=sel[k][1]+' '+t.dataset.c;return;}}
      det.style.opacity=0;
    });
    addEventListener('scroll',function(){det.style.opacity=0;},{passive:true});
  }
}
})();
