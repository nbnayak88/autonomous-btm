const BPMN = (() => {
 const base=new URL(".",document.currentScript.src);
 // Vendor art comes from the official Celonis, UiPath and ARIS sites.
 // The SAP mark is shared with the existing payroll replay.
 const logos={
  "SAP Signavio":"../demo/post-exit-payroll/sap-logo.svg",
  "Celonis":"celonis.webp", "UiPath":"uipath.webp", "ARIS":"aris.webp"
 };
 let sequence=0;
 const escape=s=>s.replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[ch]);
 function text(x,y,value,width=22){
  const lines=[""];
  for(const word of value.split(/\s+/)){
   if(lines.at(-1)&&lines.at(-1).length+word.length+1>width)lines.push(word);
   else lines[lines.length-1]+=(lines.at(-1)?" ":"")+word;
  }
  return `<text x="${x}" y="${y-(lines.length-1)*8}">${lines.map((line,i)=>`<tspan x="${x}" dy="${i?16:0}">${escape(line)}</tspan>`).join("")}</text>`;
 }
 function figure({title,tool,labels,rule,route,evidence}){
  const key="swimlane-"+(++sequence);
  const task=(x,y,label)=>`<rect class="swim-task" x="${x-80}" y="${y-28}" width="160" height="56" rx="10" fill="url(#${key}-task)"/>${text(x,y+5,label)}`;
  const arrow=d=>`<path class="swim-flow" d="${d}" marker-end="url(#${key}-arrow)"/>`;
  const logo=logos[tool];
  const el=document.createElement("figure");
  el.className="swim-figure";
  el.innerHTML=`<figcaption><strong>BPMN · Proposed Control Flow</strong>${logo?`<span class="swim-vendor"><img src="${new URL(logo,base).href}" alt="" loading="lazy">${escape(tool)}</span>`:""}</figcaption>
   <div class="swim-scroll" tabindex="0" role="region" aria-label="Scrollable BPMN diagram">
   <svg viewBox="0 0 1120 384" role="img" aria-label="${escape(title)} · proposed three-lane control flow" xmlns="http://www.w3.org/2000/svg">
    <defs>
     <linearGradient id="${key}-task" x2="1" y2="1"><stop stop-color="#e8f8be"/><stop offset="1" stop-color="#b8e5ae"/></linearGradient>
     <marker id="${key}-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5 0 10Z" fill="#28513a"/></marker>
    </defs>
    <rect class="swim-pool" x="9" y="9" width="1102" height="366" rx="8"/>
    <path class="swim-lines" d="M120 9V375 M9 131H1111 M9 253H1111"/>
    ${text(66,73,"Business Operations",14)}${text(66,195,"Control Analysis",14)}${text(66,317,"Control Owner",14)}
    <circle class="swim-event" cx="158" cy="70" r="13"/>${text(158,105,"Start")}
    ${task(277,70,labels[0])}
    ${task(478,192,labels[1])}
    <path class="swim-gate" d="M647 167L672 192 647 217 622 192Z"/>${text(647,197,"×")}${text(647,151,"Review needed?")}
    ${task(824,70,"Continue approved path")}
    ${task(824,314,labels[2])}
    <circle class="swim-event swim-end" cx="1036" cy="70" r="13"/>${text(1036,105,"Case continues")}
    <circle class="swim-event swim-end" cx="1036" cy="314" r="13"/>${text(1036,353,"Decision recorded")}
    ${arrow("M171 70H197")}${arrow("M357 70H376V192H398")}${arrow("M558 192H622")}
    ${arrow("M672 192H704V70H744")}${arrow("M647 217V314H744")}
    ${arrow("M904 70H1023")}${arrow("M904 314H1023")}
    ${text(720,147,"No")}${text(675,281,"Yes")}
   </svg></div>
   <dl><div><dt>Evidence</dt><dd>${escape(evidence)}</dd></div><div><dt>Decision rule</dt><dd>${escape(rule)} Missing evidence also goes to review.</dd></div><div><dt>Exception handling</dt><dd>${escape(route)}</dd></div></dl>`;
  return el;
 }
 function exploration({title,labels},key){
  const section=document.createElement("section");
  section.className="swim-explorer";
  const variants=[
   {name:"Direct continuation",count:70,path:[labels[0],labels[1],"Continue case"],edges:["entry","continue"]},
   {name:"Correction and recheck",count:20,path:[labels[0],labels[1],"Correct evidence",labels[1],"Continue case"],edges:["entry","correct","recheck","continue"]},
   {name:"Owner review",count:10,path:[labels[0],labels[1],"Send for review"],edges:["entry","review"]}
  ];
  const population=variants.reduce((sum,v)=>sum+v.count,0);
  const counts={};
  for(const variant of variants)for(const edge of variant.edges)counts[edge]=(counts[edge]||0)+variant.count;
  const edge=(id,route,x,y)=>`<g data-edge="${id}"><path d="${route}" class="swim-flow" style="stroke-width:${2+counts[id]/30}" marker-end="url(#${key}-discovery-arrow)"/>${text(x,y,String(counts[id]))}</g>`;
  const task=(x,y,value)=>`<rect x="${x}" y="${y}" width="166" height="58" rx="10" class="swim-task" fill="url(#${key}-discovery-task)"/>${text(x+83,y+34,value,20)}`;
  section.innerHTML=`<h3>Process Discovery &amp; Variant Explorer</h3><p class="swim-example">Synthetic teaching log · ${population} cases</p>
   <div class="swim-explorer-grid">
   <div><h4>Observed Process Map</h4>
   <div class="swim-scroll" role="region" aria-label="Scrollable discovery map" tabindex="0">
   <svg viewBox="0 0 760 255" role="img" aria-label="${escape(title)} · illustrative transitions">
   <defs><linearGradient id="${key}-discovery-task" x2="100%" y2="100%"><stop stop-color="#eff9c6"/><stop offset="1" stop-color="#b5e4b2"/></linearGradient>
   <marker id="${key}-discovery-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5 0 10Z" fill="#28513a"/></marker></defs>
   ${task(19,53,labels[0])}${task(277,53,labels[1])}${task(570,53,"Continue case")}
   ${task(277,180,"Correct evidence")}${task(570,180,"Send for review")}
   ${edge("entry","M185 82H277",229,73)}
   ${edge("continue","M443 82H570",501,73)}
   ${edge("correct","M319 111V180",303,150)}
   ${edge("recheck","M400 180V111",418,150)}
   ${edge("review","M443 99H515V209H570",534,199)}
   </svg></div><p class="swim-example">Arrow labels count transitions across the full log. The return arrow shows a recheck.</p></div>
   <div><h4>Ranked Variants</h4><div class="swim-variants">
   ${variants.map((v,i)=>`<button type="button" data-variant="${i}" aria-pressed="false"><span><strong>${i+1}. ${v.name}</strong> <b>${v.count} cases · ${v.count/population*100}%</b></span>
   <small>${v.path.map(escape).join(" → ")}</small><span class="swim-share" aria-hidden="true"><i style="width:${v.count/population*100}%"></i></span></button>`).join("")}
   </div><p class="swim-example" role="status">Select a variant to highlight its path.</p></div></div>`;
  const buttons=[...section.querySelectorAll("[data-variant]")];
  const paths=[...section.querySelectorAll("[data-edge]")];
  const status=section.querySelector('[role="status"]');
  let active=null;
  for(const [i,button] of buttons.entries())button.addEventListener("click",()=>{
   active=active===i?null:i;
   buttons.forEach((item,index)=>item.setAttribute("aria-pressed",String(index===active)));
   for(const edge of paths)edge.classList.toggle("swim-muted",active!==null&&!variants[active].edges.includes(edge.dataset.edge));
   status.textContent=active===null?"Select a variant to highlight its path.":variants[active].name+" highlighted. Arrow counts still show the full log.";
  });
  return section;
 }
 function details(config){
  const panel=document.createElement("details");
  panel.className="swim-details";
  const summary=document.createElement("summary");
  summary.textContent="View BPMN, Discovery & Variants";
  panel.append(summary);
  panel.addEventListener("toggle",()=>{
   if(panel.open&&panel.children.length===1){
    panel.append(figure(config),exploration(config,"discover-"+sequence));
   }
  });
  return panel;
 }
 return {details};
})();
