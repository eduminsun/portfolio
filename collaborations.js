const PORTFOLIO_WORKS = [
  {type:"publication",title:"Development of an AI-Based Educational Service for Generating Convergence Inquiries Utilizing Big History: OASIS",year:"2024 · Journal",authors:["M. Cho","E. B. Kim","T. Kim","E. S. Kim","J. W. Song"]},
  {type:"publication",title:"An exploration of activity system contradictions following the legal status change of AI digital textbooks in elementary classrooms",year:"2026 · Journal",authors:["M. Cho","Y. Jo","S. Park","S. Choe","Y. H. Cho"]},
  {type:"publication",title:"Peer and Tutor in One: A Productive Failure-Based Architecture for Multi-role Conversational Agents in Physics Learning",year:"2026 · AIED proceedings",authors:["J. Koh","M. Cho","S. Keum"]},
  {type:"review",title:"The influence of self-efficacy on interaction patterns and perceptions in generative AI-assisted English reading",year:"Under review · Journal of Korean Association for Educational Information and Media",authors:["M. Cho","Y. Kim (EFL)","S. Ahn","S. Eun","Y. H. Cho"]},
  {type:"review",title:"How AI supports students’ use of resources during conceptual change in science learning: A resources-based analysis",year:"Under review · International Journal of Science Education",authors:["J. Jeong","M. Cho","P. S. Oh"]},
  {type:"review",title:"Exploring the functions and patterns of generative AI-supported preparatory activities for collaborative problem solving",year:"Under review · Journal of Educational Technology",authors:["J. Lee","J. J. Pyo","M. Cho","Y. Shin"]},
  {type:"review",title:"When agentic AI holds back: Divergent learner engagement and experiences under bounded artificial agency",year:"Under review · British Journal of Educational Technology",authors:["J. Koh","M. Cho","J. Jeong","Y. Kim (Agentic AI)","C. Kim","S. Keum"]},
  {type:"conference",format:"oral",sortDate:"2026-12",title:"Understanding the Roles of Critical Thinking and Learner-AI Interaction in EFL Reading Comprehension",year:"2026 · December · Scheduled",authors:["M. Cho","Y. Kim (EFL)","S. Ahn","S. Eun","Y. H. Cho"],citationAuthors:"Cho, M., Kim, Y., Ahn, S., Eun, S., & Cho, Y. H.",citationDate:"2026, December",event:"Paper submitted to the 34th International Conference on Computers in Education (ICCE 2026)",location:"Christchurch, New Zealand",status:"Scheduled"},
  {type:"conference",format:"oral",sortDate:"2026-07",title:"AI Support for Students’ Use of Resources in Conceptual Change",year:"2026 · July",authors:["J. Jeong","M. Cho","P. S. Oh","K. W. Seo"],citationAuthors:"Jeong, J., Cho, M., Oh, P. S., & Seo, K. W.",citationDate:"2026, July",event:"The 90th Summer Conference of the Korean Association for Science Education",location:"Chuncheon, South Korea",award:"Best Paper Award",photos:["assets/images/2026science.png","assets/images/2026scienceaward.jpg"]},
  {type:"conference",format:"oral",sortDate:"2026-06",title:"Peer and Tutor in One: A Productive Failure-Based Architecture for Multi-role Conversational Agents in Physics Learning",year:"2026 · June",authors:["J. Koh","M. Cho","S. Keum"],citationAuthors:"Koh, J. (presenter 1), Cho, M. (presenter 2), & Keum, S.",citationDate:"2026, June",event:"International Conference of the Artificial Intelligence in Education (AIED 2026)",location:"Seoul, South Korea",photos:["assets/images/2026aied.jpg"]},
  {type:"conference",format:"oral",sortDate:"2026-06",title:"Exploring Digital Education Disparities in South Korean Schools",year:"2026 · June",authors:["A. Cho","J. C. Lee","J. Park","M. Cho","H. J. Park","Y. H. Cho"],citationAuthors:"Cho, A., Lee, J. C., Park, J., Cho, M., Park, H. J., & Cho, Y. H.",citationDate:"2026, June",event:"The 2nd International Conference on Learning Sciences and Educational Innovation",location:"Seoul, South Korea",photos:["assets/images/2026keris.jpg"]},
  {type:"conference",format:"oral",sortDate:"2026-06",title:"Korean Teachers’ Neuromyths and Beliefs about Teaching Low-Achieving Students",year:"2026 · June",authors:["S. Park","M. Cho","J. Park","C. Y. Yoo","Y. H. Cho"],citationAuthors:"Park, S., Cho, M., Park, J., Yoo, C. Y., & Cho, Y. H.",citationDate:"2026, June",event:"The 2nd International Conference on Learning Sciences and Educational Innovation",location:"Seoul, South Korea"},
  {type:"conference",format:"oral",sortDate:"2026-04",title:"Analyzing teachers’ perceptions after AI Digital Textbooks were downgraded to supplemental resources: An activity theory approach",year:"2026 · April",authors:["M. Cho","Y. Jo","S. Park","S. Choe","Y. H. Cho"],citationAuthors:"Cho, M. (presenter), Jo, Y., Park, S., Choe, S., & Cho, Y. H.",citationDate:"2026, April",event:"The 2026 Korean American Educational Researchers Association",location:"Los Angeles, USA",photos:["assets/images/2026kaera.jpg"]},
  {type:"conference",format:"oral",sortDate:"2025",title:"Development of an AI-Based Educational Service for Generating Convergence Inquiries Utilizing Big History: OASIS",year:"2025 · January",authors:["M. Cho","M. Jordan"],citationAuthors:"Cho, M. (presenter), & Jordan, M.",citationDate:"2025",event:"The 2025 Learning Planet Festival",location:"Virtual",photos:["assets/images/oasis1.png","assets/images/oasis2.png","assets/images/oasis3.png"]},
  {type:"conference",format:"poster",sortDate:"2026",title:"Visual Attention in Mathematical Problem Solving Based on Performance and Learner Characteristics: A Pilot Study",year:"2026 · June",authors:["G. Lee","Y. Jo","J. Kwak","M. Cho"],citationAuthors:"Lee, G., Jo, Y., Kwak, J., & Cho, M.",citationDate:"2026",event:"The 2nd International Conference on Learning Sciences and Educational Innovation",location:"Seoul, South Korea",photos:["assets/images/2026mathematics.jpg"]},
  {type:"conference",format:"poster",sortDate:"2026",title:"Educational Effects of a Generative AI-Based Virtual Patient Platform for Dental Clinical Interview Training: A Three-Group Randomized Comparison",year:"2026 · June",authors:["J. Lee","C. Lee","M. Cho","S. Y. Park","J. Ihm","H. Ko"],citationAuthors:"Lee, J., Lee, C., Cho, M., Park, S. Y., Ihm, J., & Ko, H.",citationDate:"2026",event:"The 25th Annual Conference on the Korean Society of Dental Education",location:"Seoul, South Korea",photos:["assets/images/2026dental.jpg"]},
  {type:"conference",format:"poster",sortDate:"2026-04",title:"Shared ChatGPT Dialogues as Cognitive Artifacts for Enhancing Human-Human Collaboration",year:"2026 · April",authors:["J. C. Lee","M. Cho","J. J. Pyo","Y. Shin"],citationAuthors:"Lee, J. C. (presenter 1), Cho, M. (presenter 2), Pyo, J. J. (presenter 3), & Shin, Y.",citationDate:"2026, April",event:"The 16th International Learning Analytics and Knowledge Conference",location:"Bergen, Norway",photos:["assets/images/2026lak.jpg"]},
  {type:"conference",format:"poster",sortDate:"2025",title:"Development of an AI-Based Collaborative Instructional Design Platform (Prototype) for Shared Mental Model Formation",year:"2025 · November",authors:["J. J. Pyo","Y. Shin","J. C. Lee","M. Cho"],citationAuthors:"Pyo, J. J., Shin, Y., Lee, J. C., & Cho, M.",citationDate:"2025",event:"The 2025 Fall Korean Society for Educational Technology and Korean Association for Educational Information and Media Joint Conference",location:"Seoul, South Korea",photos:["assets/images/2025isd.jpg"]},
  {type:"conference",format:"poster",sortDate:"2025",title:"Exploring How Learner Variables Influence GPT Interaction Types in English Reading: Analysis Based on ICAP Framework",year:"2025 · June",authors:["M. Cho","Y. Kim (EFL)","S. Ahn","S. Eun"],citationAuthors:"Cho, M. (presenter 1), Kim, Y. (presenter 2), Ahn, S., & Eun, S.",citationDate:"2025",event:"The 1st International Conference on Learning Sciences and Educational Innovation",location:"Seoul, South Korea",photos:["assets/images/icolsei25.png"],photoAlt:"Minsun Cho presenting the ICOLSEI 2025 poster on learner variables and GPT interaction in English reading"},
  {type:"conference",format:"poster",sortDate:"2023",title:"An analysis of learners’ usage aspect of Chat GPT in English reading context",year:"2023 · October",authors:["Y. Kim (EFL)","S. Ahn","M. Cho"],citationAuthors:"Kim, Y., Ahn, S., & Cho, M. (presenter)",citationDate:"2023",event:"The 23rd International Conference on Education Research",location:"Seoul, South Korea",photos:["assets/images/2023poster.jpg","assets/images/2023poster2.jpg"]}
];

const svgNS = "http://www.w3.org/2000/svg";
const svg = document.querySelector("#network");
const edgeLayer = document.querySelector("#edges");
const nodeLayer = document.querySelector("#nodes");
const detailName = document.querySelector("#detail-name");
const detailSummary = document.querySelector("#detail-summary");
const detailCount = document.querySelector("#detail-count");
const detailWorks = document.querySelector("#detail-works");
const status = document.querySelector("#network-status");
const directory = document.querySelector("#collaborator-directory");
const presentationList = document.querySelector("#presentation-list");
const selfName = "M. Cho";
let selectedFilter = "all";
let pinned = null;
let graph = null;

function el(name, attrs={}) {
  const node = document.createElementNS(svgNS, name);
  for (const [key,value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

function visibleWorks() {
  return selectedFilter === "all" ? PORTFOLIO_WORKS : PORTFOLIO_WORKS.filter(work => work.type === selectedFilter);
}


function renderPresentationList() {
  presentationList.replaceChildren();
  for (const [format,label] of [["oral","Oral Presentations"],["poster","Poster Presentations"]]) {
    const works=PORTFOLIO_WORKS.filter(work=>work.format===format)
      .map((work,index)=>({work,index}))
      .sort((a,b)=>b.work.sortDate.localeCompare(a.work.sortDate)||a.index-b.index)
      .map(entry=>entry.work);
    const group=document.createElement("section");group.className="presentation-group";
    const heading=document.createElement("h3");heading.className="presentation-group-title";heading.textContent=label;group.append(heading);
    for (const work of works) {
      const item=document.createElement("details");item.className="presentation-entry";
      const workIndex=PORTFOLIO_WORKS.indexOf(work);
      item.id=`presentation-${workIndex}`;item.dataset.workIndex=String(workIndex);
      const summary=document.createElement("summary");
      const year=document.createElement("span");year.className="presentation-date";year.textContent=work.year;
      const title=document.createElement("span");title.className="presentation-title";title.textContent=work.title;
      summary.append(year,title);
      const body=document.createElement("div");body.className="presentation-body";
      const citation=document.createElement("p");citation.className="presentation-citation";
      citation.textContent=`${work.citationAuthors} (${work.citationDate}). ${work.title}. ${work.event}, ${work.location}.`;
      body.append(citation);
      if(work.status||work.award){
        const note=document.createElement("p");note.className="presentation-note";
        note.textContent=[work.status,work.award].filter(Boolean).join(" · ");body.append(note);
      }
      const photos=work.photos||(work.photo?[work.photo]:[]);
      if(photos.length){
        const gallery=document.createElement("div");gallery.className="presentation-photos";
        photos.forEach((src,index)=>{
          const frame=document.createElement("figure");frame.className="presentation-photo-frame";
          const img=document.createElement("img");img.className="presentation-photo";img.loading="lazy";img.src=src;img.alt=work.photoAlt||`Photo ${index+1} from ${work.title}`;
          frame.append(img);gallery.append(frame);
        });
        body.append(gallery);
      }
      item.append(summary,body);group.append(item);
    }
    presentationList.append(group);
  }
}

function buildGraph(works) {
  const people = new Set();
  const edgeCounts = new Map();
  const worksByPerson = new Map();
  for (const work of works) {
    for (const person of work.authors) {
      people.add(person);
      if (!worksByPerson.has(person)) worksByPerson.set(person, []);
      worksByPerson.get(person).push(work);
    }
    for (let i=0;i<work.authors.length;i++) for (let j=i+1;j<work.authors.length;j++) {
      const a=work.authors[i], b=work.authors[j], key=[a,b].sort().join("||");
      edgeCounts.set(key,(edgeCounts.get(key)||0)+1);
    }
  }
  const collaborators=[...people].filter(person=>person!==selfName).sort((a,b)=>a.localeCompare(b));
  const countFor=person=>(worksByPerson.get(person)||[]).length;
  const nodes=[{id:selfName,count:countFor(selfName),x:480,y:310,vx:0,vy:0},...collaborators.map((id,index)=>{
    const angle=index*2.399963229728653;
    const radius=115+Math.sqrt((index+1)/Math.max(collaborators.length,1))*175;
    return {id,count:countFor(id),x:480+Math.cos(angle)*radius,y:310+Math.sin(angle)*radius,vx:0,vy:0};
  })];
  const nodeById=new Map(nodes.map(node=>[node.id,node]));
  const edges=[...edgeCounts].map(([key,count])=>{
    const [a,b]=key.split("||");
    return {a,b,count,ego:a===selfName||b===selfName};
  });
  const mobile=window.matchMedia("(max-width: 680px)").matches;
  const W=960,H=620,cx=W/2,cy=H/2;
  for(let step=0;step<240;step++){
    for(const node of nodes){if(node.id===selfName)continue;node.vx+=(cx-node.x)*.0018;node.vy+=(cy-node.y)*.0018;}
    for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
      const a=nodes[i],b=nodes[j];let dx=b.x-a.x,dy=b.y-a.y;let d2=dx*dx+dy*dy;
      if(d2<16){dx+=1;dy-=1;d2=16;}
      const d=Math.sqrt(d2),force=920/d2;
      const fx=dx/d*force,fy=dy/d*force;
      if(a.id!==selfName){a.vx-=fx;a.vy-=fy;}
      if(b.id!==selfName){b.vx+=fx;b.vy+=fy;}
    }
    for(const edge of edges){
      const a=nodeById.get(edge.a),b=nodeById.get(edge.b);let dx=b.x-a.x,dy=b.y-a.y;const d=Math.max(1,Math.hypot(dx,dy));
      const target=edge.ego?174:102;const strength=(edge.ego?0.006:0.0035)*Math.min(edge.count,3);
      const force=(d-target)*strength;const fx=dx/d*force,fy=dy/d*force;
      if(a.id!==selfName){a.vx+=fx;a.vy+=fy;}
      if(b.id!==selfName){b.vx-=fx;b.vy-=fy;}
    }
    for(const node of nodes){
      if(node.id===selfName){node.x=cx;node.y=cy;continue;}
      node.vx*=.78;node.vy*=.78;
      const speed=Math.hypot(node.vx,node.vy),limit=5;
      if(speed>limit){node.vx*=limit/speed;node.vy*=limit/speed;}
      node.x=Math.max(38,Math.min(W-38,node.x+node.vx));
      node.y=Math.max(36,Math.min(H-36,node.y+node.vy));
    }
  }
  return {nodes,edges,nodeById,worksByPerson,collaborators,works,mobile};
}

function render() {
  graph=buildGraph(visibleWorks());
  edgeLayer.replaceChildren();nodeLayer.replaceChildren();directory.replaceChildren();pinned=null;
  const {nodes,edges,nodeById,worksByPerson,collaborators,works}=graph;
  updatePresentationHighlights([]);
  document.querySelector("#network-description").textContent=`A co-authorship graph with Minsun Cho and ${collaborators.length} collaborators across ${works.length} portfolio-listed works. Select a collaborator for shared works.`;
  for(const edge of edges){
    const a=nodeById.get(edge.a),b=nodeById.get(edge.b);
    const line=el("line",{x1:a.x,y1:a.y,x2:b.x,y2:b.y,"stroke-width":edge.ego?1+edge.count*.55:.7+edge.count*.4,class:`edge${edge.ego?" ego":""}`,"data-a":edge.a,"data-b":edge.b,"data-count":edge.count});
    const title=el("title");title.textContent=`${edge.a} and ${edge.b}: ${edge.count} shared portfolio-listed ${edge.count===1?"item":"items"}`;line.append(title);edgeLayer.append(line);
  }
  for(const person of nodes){
    const radius=person.id===selfName?38:5+Math.min(11,Math.sqrt(person.count)*3);
    const group=el("g",{class:`net-node${person.id===selfName?" is-center":""}`,tabindex:"0",role:"button","aria-label":person.id===selfName?"Minsun Cho, center of the network":`${person.id}, ${person.count} portfolio-listed co-authored items`,"data-id":person.id});
    const circle=el("circle",{cx:person.x,cy:person.y,r:radius,fill:person.id===selfName?"#183b63":person.count>1?"#6f96b6":"#a8bfd3"});
    const label=el("text",{x:person.x+(person.id===selfName?0:radius+4),y:person.y+(person.id===selfName?4:4),"text-anchor":person.id===selfName?"middle":"start"});label.textContent=person.id===selfName?"Minsun Cho":person.id;
    const title=el("title");title.textContent=person.id===selfName?"Minsun Cho":`${person.id} · ${person.count} portfolio-listed item(s)`;
    group.append(circle,label,title);
    group.addEventListener("mouseenter",()=>focusPerson(person.id,false));
    group.addEventListener("mouseleave",()=>{if(!pinned)clearFocus();});
    group.addEventListener("focus",()=>focusPerson(person.id,false));
    group.addEventListener("blur",()=>{if(!pinned)clearFocus();});
    group.addEventListener("click",()=>{pinned=pinned===person.id?null:person.id;if(pinned)focusPerson(pinned,true);else clearFocus();});
    group.addEventListener("keydown",event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();group.click();}});
    nodeLayer.append(group);
  }
  collaborators.forEach(person=>{
    const button=document.createElement("button");button.type="button";button.className="filter-button collaborator-button";button.textContent=person;
    button.addEventListener("click",()=>{pinned=person;focusPerson(person,true);document.querySelector("#detail-name").scrollIntoView({block:"nearest",behavior:"smooth"});});directory.append(button);
  });
  detailName.textContent="Minsun Cho";detailSummary.textContent=`${collaborators.length} collaborators across ${works.length} portfolio-listed works. Select a node to see shared work.`;detailCount.textContent="";detailWorks.replaceChildren();status.textContent="";
}

function focusPerson(person,pin){
  if(pin)pinned=person;
  updatePresentationHighlights([]);
  const neighbours=new Set([person]);
  graph.edges.forEach(edge=>{if(edge.a===person)neighbours.add(edge.b);if(edge.b===person)neighbours.add(edge.a);});
  nodeLayer.querySelectorAll(".net-node").forEach(node=>node.classList.toggle("is-muted",!neighbours.has(node.dataset.id)));
  edgeLayer.querySelectorAll(".edge").forEach(edge=>{
    const active=edge.dataset.a===person||edge.dataset.b===person;
    edge.classList.toggle("is-active",active);edge.classList.toggle("is-muted",!active);
  });
  if(person===selfName){detailName.textContent="Minsun Cho";detailSummary.textContent=`${graph.collaborators.length} collaborators across ${graph.works.length} portfolio-listed works.`;detailCount.textContent="Select a collaborator to view shared work.";detailWorks.replaceChildren();return;}
  const shared=(graph.worksByPerson.get(person)||[]).filter(work=>work.authors.includes(selfName));
  updatePresentationHighlights(shared);
  detailName.textContent=person;detailSummary.textContent=`Co-author listed with Minsun Cho in ${shared.length} ${shared.length===1?"portfolio-listed item":"portfolio-listed items"}.`;
  detailCount.textContent=`${shared.length} shared ${shared.length===1?"item":"items"}`;
  detailWorks.replaceChildren();
  shared.forEach(work=>{
    const li=document.createElement("li");
    if(work.format){
      const link=document.createElement("a"),targetId=`presentation-${PORTFOLIO_WORKS.indexOf(work)}`;
      link.href=`#${targetId}`;link.textContent=`${work.year}: ${work.title}`;
      link.addEventListener("click",event=>{const target=document.getElementById(targetId);if(!target)return;event.preventDefault();target.open=true;history.replaceState(null,"",`#${targetId}`);target.scrollIntoView({behavior:"smooth",block:"center"});});
      li.append(link);
    }
    else li.textContent=`${work.year}: ${work.title}`;
    detailWorks.append(li);
  });
  status.replaceChildren();
  if(pin)status.append(document.createTextNode("Selected. Click the node again to clear."));
  const presentationCount=shared.filter(work=>work.format).length;
  if(presentationCount){
    if(pin)status.append(document.createElement("br"));
    const link=document.createElement("a");link.className="network-status-link";link.href="#presentation-archive";link.textContent=`View ${presentationCount} conference ${presentationCount===1?"presentation":"presentations"} below ↓`;status.append(link);
  }
}

function updatePresentationHighlights(works){
  const indices=new Set(works.filter(work=>work.format).map(work=>String(PORTFOLIO_WORKS.indexOf(work))));
  presentationList.querySelectorAll(".presentation-entry").forEach(item=>item.classList.toggle("is-related",indices.has(item.dataset.workIndex)));
}

function clearFocus(){
  updatePresentationHighlights([]);
  nodeLayer.querySelectorAll(".net-node").forEach(node=>node.classList.remove("is-muted"));
  edgeLayer.querySelectorAll(".edge").forEach(edge=>edge.classList.remove("is-muted","is-active"));
  detailName.textContent="Minsun Cho";detailSummary.textContent=`${graph.collaborators.length} collaborators across ${graph.works.length} portfolio-listed works. Select a node to see shared work.`;detailCount.textContent="";detailWorks.replaceChildren();status.textContent="";
}

document.querySelectorAll(".filter-button[data-filter]").forEach(button=>button.addEventListener("click",()=>{
  selectedFilter=button.dataset.filter;
  document.querySelectorAll(".filter-button[data-filter]").forEach(item=>item.setAttribute("aria-pressed",String(item===button)));
  render();
}));
renderPresentationList();
render();
