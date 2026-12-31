const T={
ur:{name:"سید عالیان احمد",home:"سرورق",all:"غزلیں",other:"English",prev:"پچھلی غزل",next:"اگلی غزل"},
en:{name:"Syed Aaliyan Ahmed",home:"Home",all:"Ghazals",other:"اردو",prev:"Previous ghazal",next:"Next ghazal"}};
let lang="ur";
try{lang=localStorage.getItem("lang")==="en"?"en":"ur"}catch(e){}
const $=s=>document.querySelector(s);
const first=g=>g.ur.trim().split("\n")[0];
const list=()=>'<ul class="list">'+GHAZALS.map((g,i)=>`<li><a href="#ghazal-${i+1}"><span lang="ur" dir="rtl">${first(g)}</span>${lang=="en"?`<small>${g.en.trim().split("\n")[0]}</small>`:""}</a></li>`).join("")+"</ul>";
const mark=s=>s.replace(/عالیانؔ|Aaliyan/g,'<b class="takhallus">$&</b>').replace(/\n/g,"<br>");
// which sher (counting from 0) of each ghazal appears on the homepage
const PICK=[0,1,1,0,0];
const home=()=>'<div class="home">'+GHAZALS.map((g,i)=>{
  const n=PICK[i]||0,u=g.ur.trim().split("\n\n")[n],e=g.en.trim().split("\n\n")[n];
  return `<a class="card" href="#ghazal-${i+1}"><p lang="ur" dir="rtl">${mark(u)}</p>${lang=="en"?`<p class="en" lang="en" dir="ltr">${mark(e)}</p>`:""}</a>`}).join("")+"</div>";
function ghazal(i){
  const t=T[lang],en=GHAZALS[i].en.trim().split("\n\n");
  return GHAZALS[i].ur.trim().split("\n\n").map((s,n)=>`<div class="sher"><p lang="ur" dir="rtl">${mark(s)}</p>${lang=="en"?`<p class="en" lang="en">${mark(en[n])}</p>`:""}</div>`).join("")
  +`<div class="pager">${i>0?`<a href="#ghazal-${i}">${t.prev}</a>`:"<span></span>"}${i<GHAZALS.length-1?`<a href="#ghazal-${i+2}">${t.next}</a>`:""}</div>`;
}
function render(){
  const t=T[lang],page=location.hash.slice(1)||"home",m=page.match(/^ghazal-(\d+)$/);
  document.documentElement.lang=lang;
  document.documentElement.dir=lang=="ur"?"rtl":"ltr";
  document.body.className=page=="home"?"is-home":"";
  document.title=t.name+" | "+t.all;
  $(".name").textContent=t.name;
  $("nav").innerHTML=["home","all"].map(k=>`<a href="#${k}" ${page==k?'aria-current="page"':""}>${t[k]}</a>`).join("")+`<button>${t.other}</button>`;
  $("button").onclick=()=>{lang=lang=="ur"?"en":"ur";try{localStorage.setItem("lang",lang)}catch(e){}render()};
  $("main").innerHTML=m&&GHAZALS[m[1]-1]?ghazal(m[1]-1):page=="all"?`<h1>${t.all}</h1>${list()}`:home();
}
onhashchange=()=>{render();scrollTo(0,0)};
render();
