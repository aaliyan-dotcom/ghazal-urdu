const T={
ur:{name:"سید عالیان احمد",home:"سرورق",all:"غزلیں",about:"تعارف",other:"English",prev:"پچھلی غزل",next:"اگلی غزل",bio:"[اپنا تعارف یہاں لکھیں]"},
en:{name:"Syed Aaliyan Ahmed",home:"Home",all:"Ghazals",about:"About",other:"اردو",prev:"Previous ghazal",next:"Next ghazal",bio:"[Add your introduction here]"}};
let lang="ur";
try{lang=localStorage.getItem("lang")==="en"?"en":"ur"}catch(e){}
const $=s=>document.querySelector(s);
const first=g=>g.ur.trim().split("\n")[0];
const list=()=>'<ul class="list">'+GHAZALS.map((g,i)=>`<li><a href="#ghazal-${i+1}"><span lang="ur" dir="rtl">${first(g)}</span>${lang=="en"?`<small>${g.en.trim().split("\n")[0]}</small>`:""}</a></li>`).join("")+"</ul>";
function ghazal(i){
  const t=T[lang],en=GHAZALS[i].en.trim().split("\n\n");
  return GHAZALS[i].ur.trim().split("\n\n").map((s,n)=>`<div class="sher"><p lang="ur" dir="rtl">${s.replace(/\n/g,"<br>")}</p>${lang=="en"?`<p class="en" lang="en">${en[n].replace(/\n/g,"<br>")}</p>`:""}</div>`).join("")
  +`<div class="pager">${i>0?`<a href="#ghazal-${i}">${t.prev}</a>`:"<span></span>"}${i<GHAZALS.length-1?`<a href="#ghazal-${i+2}">${t.next}</a>`:""}</div>`;
}
function render(){
  const t=T[lang],page=location.hash.slice(1)||"home",m=page.match(/^ghazal-(\d+)$/);
  document.documentElement.lang=lang;
  document.documentElement.dir=lang=="ur"?"rtl":"ltr";
  document.title=t.name+" | "+t.all;
  $(".name").textContent=t.name;
  $("nav").innerHTML=["home","all","about"].map(k=>`<a href="#${k}" ${page==k?'aria-current="page"':""}>${t[k]}</a>`).join("")+`<button>${t.other}</button>`;
  $("button").onclick=()=>{lang=lang=="ur"?"en":"ur";try{localStorage.setItem("lang",lang)}catch(e){}render()};
  $("main").innerHTML=m&&GHAZALS[m[1]-1]?ghazal(m[1]-1):page=="all"?`<h1>${t.all}</h1>${list()}`:page=="about"?`<h1>${t.about}</h1><p>${t.bio}</p>`:ghazal(GHAZALS.length-1);
}
onhashchange=()=>{render();scrollTo(0,0)};
render();
