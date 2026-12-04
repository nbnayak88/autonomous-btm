const studiosNode=document.getElementById("studios");
const grid=document.getElementById("case-grid");
const heading=document.getElementById("library-title");
const query=document.getElementById("query");
const platform=document.getElementById("platform");
const status=document.getElementById("status");
const counter=document.getElementById("result-count");
const total=auditCases.flat().length;
let studio=0;

function node(tag, text, className){
 const el=document.createElement(tag);
 if(text)el.textContent=text;
 if(className)el.className=className;
 return el;
}
function link(label,href,external=false){
 const el=node("a",label);
 el.href=href;
 if(external){el.target="_blank";el.rel="noopener noreferrer"}
 return el;
}
function externalEvidence(card){
 const p=node("p",null,"source");
 p.append(link("Primary source · "+card.source.issuer,card.source.url,true));
 return p;
}
function term(dl,title,body){
 const description=node("dd");
 description.append(body instanceof Node?body:document.createTextNode(body));
 dl.append(node("dt",title),description);
}
function caseCard(card,index){
 const [tool,evidence,method]=auditPatterns[card.pattern];
 const el=node("article",null,"case-card");
 el.id="case-"+card.id;
 el.setAttribute("aria-labelledby","title-"+card.id);
 const title=node("h3",card.title);
 title.id="title-"+card.id;
 const impact=node("p",null,"impact");
 impact.append(node("strong","Documented Impact · "),document.createTextNode(card.impact));
 const details=node("details");
 details.append(node("summary","Open Proposed Control Design"));
 const dl=node("dl");
 term(dl,"Detection Platform",link(tool,auditTools[tool][1],true));
 term(dl,"Evidence To Connect",evidence);
 term(dl,"Configure The Analysis",method);
 term(dl,"Case-Specific Test",card.control);
 term(dl,"Review And Closure",studioMeta[index][3]+". "+studioMeta[index][4]);
 term(dl,"Verify The Control","Replay a known exception and a valid case. Confirm the reviewer receives one actionable task with source evidence. Check that an approved exception or missing source is handled explicitly.");
 details.append(dl,link("Link To This Case","#case-"+card.id));
 details.lastElementChild.className="permalink";
 el.append(node("p",card.id+" · "+auditStatus[card.status],"meta"),title,node("p",card.finding),impact,
  node("p",tool+" · proposed control","meta"),externalEvidence(card),details);
 return el;
}
function normalize(value){
 return value.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g," ").trim();
}
function render(){
 const keywords=normalize(query.value).split(" ").filter(Boolean);
 const rows=auditCases.flatMap((list,index)=>studio===null||index===studio?list.map(card=>({card,index})):[]);
 const filtered=rows.filter(({card,index})=>{
  const tool=auditPatterns[card.pattern][0];
  const corpus=normalize([card.id,studioMeta[index][1],card.title,card.finding,card.impact,card.control,card.source.issuer,tool,auditStatus[card.status]].join(" "));
  return (!platform.value||tool===platform.value)&&(!status.value||card.status===status.value)&&keywords.every(word=>corpus.includes(word));
 });
 heading.textContent=studio===null?"All Audit Cases":studioMeta[studio][1];
 counter.textContent=filtered.length+" of "+rows.length+" cases";
 for(const [i,button] of Array.from(studiosNode.children).entries())button.setAttribute("aria-pressed",String(i===studio));
 grid.replaceChildren(...filtered.map(({card,index})=>caseCard(card,index)));
 if(!filtered.length)grid.append(node("p","No cases match these filters. Clear filters or browse all studios."));
 updateReading();
}
function reset(){
 query.value="";
 platform.value="";
 status.value="";
}
function jump(){
 reset();
 const hash=location.hash.slice(1);
 const match=hash.match(/^case-([1-9])-\d\d$/);
 if(match)studio=Number(match[1])-1;
 else if(hash==="all")studio=null;
 else studio=Math.max(0,studioMeta.findIndex(row=>row[0]===hash));
 render();
 if(match){
  const el=document.getElementById(hash);
  if(el){el.querySelector("details").open=true;el.scrollIntoView({block:"start"});}
 }else if(hash){
  heading.focus({preventScroll:true});
  heading.scrollIntoView({block:"start"});
 }
}
for(const [i,[slug,title,summary]] of studioMeta.entries()){
 const button=node("button",null,"studio");
 button.type="button";
 button.append(node("strong",title),node("span",summary),node("small",auditCases[i].length+" documented cases"));
 button.addEventListener("click",()=>{
  if(location.hash==="#"+slug)jump();
  else location.hash=slug;
 });
 studiosNode.append(button);
}
for(const tool of Object.keys(auditTools))platform.add(new Option(tool,tool));
for(const [key,value] of Object.entries(auditStatus))status.add(new Option(value,key));
query.addEventListener("input",render);
platform.addEventListener("change",render);
status.addEventListener("change",render);
document.getElementById("reset").addEventListener("click",()=>{reset();render();query.focus()});
document.getElementById("show-all").addEventListener("click",()=>{if(location.hash==="#all")jump();else location.hash="all"});
document.querySelector(".hero p").textContent=total+" Documented Cases Across "+studioMeta.length+" Audit Studios";
const reading=document.querySelector(".reading span");
function updateReading(){
 const height=document.documentElement.scrollHeight-innerHeight;
 reading.style.transform="scaleX("+(height>0?Math.max(0,Math.min(1,scrollY/height)):0)+")";
}
addEventListener("scroll",updateReading,{passive:true});
addEventListener("resize",updateReading);
grid.addEventListener("toggle",updateReading,true);
addEventListener("hashchange",jump);
jump();
