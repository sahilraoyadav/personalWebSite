"use strict";
const $=id=>document.getElementById(id);
const roles=[["Aug 2026 – Present","Senior Data Engineer","MetLife",["Designed an internal Python 3.11+ and FastAPI AI security platform for asset discovery, explainable risk evaluation, threat modeling, relationship analysis and auditable exports.","Integrated Azure SDK for Python and DefaultAzureCredential for cross-subscription AI asset inventory and security configuration metadata.","Implemented deterministic risk scoring and rule-based classification of prompt injection, leakage, RAG/data poisoning, excessive agency, model misuse, output exfiltration and vector/search abuse.","Mapped findings to MITRE ATLAS and OWASP LLM Top 10; exposed framework details through REST APIs and JSON, CSV and XLSX exports.","Supported offline execution, dashboard development, refresh workflows and Pytest validation of APIs, relationships, scoring, mappings and exports."]],["Jan 2025 – Jul 2026","Data Security Engineer","MetLife",["Consolidated Prisma Cloud, Varonis DSPM, SailPoint, CyberArk and IBM Guardium telemetry for sensitive-data exposure, access, classification and remediation.","Expanded discovery across Microsoft 365, SharePoint, OneDrive, Salesforce, Azure Storage, Azure SQL and hybrid repositories.","Automated control validation and leadership reporting using Python, PowerShell, REST APIs, Azure SDKs, SQL and Power BI."]],["Jan 2024 – Feb 2025","Senior IT Risk, Security & Business Continuity Analyst","MetLife",["Automated privileged-access evidence and entitlement reconciliation through SailPoint and CyberArk.","Led Azure privileged-cloud monitoring and Prisma Cloud CSPM reporting; built near-real-time Python and Power BI pipelines.","Unified ADCS and Guardium telemetry; delivered privileged-account tagging across seven platforms."]],["Dec 2022 – Jan 2024","IT Risk, Security & Business Continuity Analyst","MetLife",["Closed an after-hours detection gap with critical-asset and high-severity failed-login alerts.","Engineered Splunk monitoring for Hadoop and Azure Mongo environments.","Automated database security reporting and led privileged-account tagging across ten platforms."]],["Apr 2021 – Dec 2022","Software Developer","HCLTech",["Built secure Java microservices for healthcare clients using Spring Boot, Hibernate/JPA, REST APIs, OAuth2 and JWT.","Supported GCP-hosted MySQL and SQL Server deployments."]]];
const projects=[
["Unified DSPM Intelligence","Data security","Consolidate fragmented security findings.","Integrate APIs and normalize telemetry into common models.","Improve visibility into classification, exposure, access and remediation.","Python, Varonis, Prisma Cloud, Power BI"],
["Privileged Access Governance","Identity","Manual entitlement reconciliation creates overhead.","Combine SailPoint entitlement data with CyberArk metadata.","Strengthen governance and audit evidence.","SailPoint, CyberArk, SQL"],
["Continuous Detection","Monitoring","Critical assets require continuous visibility.","Build alerting workflows and correlate database telemetry.","Address after-hours detection gaps.","Splunk, Guardium, Python"],
["Cloud Posture Analytics","Cloud","Cloud risks require structured prioritization.","Integrate Azure and Prisma Cloud findings into reporting workflows.","Improve cloud-risk visibility and control validation.","Azure, Prisma Cloud, PowerShell"]];
const skills={
"Development":{"Python":"Security pipelines and API integration.","PowerShell":"Cloud control automation.","SQL":"Data transformation and reconciliation.","Java":"Secure backend microservices.","Spring Boot":"REST service development.","REST APIs":"Security platform integration.","OAuth2":"Application authorization.","JWT":"Token-based security."},
"Cloud":{"Azure":"Cloud posture and entitlement scanning.","Prisma Cloud":"Misconfiguration and risk reporting.","Microsoft 365":"Collaboration security visibility.","SharePoint":"Sensitive data discovery.","Salesforce":"SaaS data protection.","GCP":"Cloud application support."},
"Data security":{"DSPM":"Data exposure and classification.","DLP":"Database-level data protection.","Varonis":"Sensitive data visibility.","IBM Guardium":"Database activity monitoring.","Imperva DSF":"Platform validation and telemetry."},
"Identity":{"SailPoint":"Entitlement governance.","CyberArk":"Privileged access metadata.","IAM / PAM":"Identity and privileged access governance."},
"Analytics":{"Power BI":"Security dashboards.","Splunk":"Log correlation and alerting.","AI Automation":"AI-assisted security workflows."}};
projects.unshift(["Azure AI Security Posture & Threat Intelligence Platform","AI security","Discover AI assets and translate configuration signals into explainable security findings.","Python and FastAPI platform with Azure SDK discovery, asset relationships, deterministic scoring, rule-based AI threat classification, standards mapping and Pytest validation.","Delivered inventory, risk, relationship, refresh, chat and export APIs alongside dashboard and governance workflows.","Python, FastAPI, Azure SDK, MITRE ATLAS, OWASP LLM Top 10, Pytest"]);
Object.assign(skills,{"AI security":{"AI-SPM":"AI security posture management and asset-level risk visibility.","Shadow AI discovery":"Inventory and discovery of AI assets.","MITRE ATLAS":"Mapping AI threats to tactics and techniques.","OWASP LLM Top 10":"Mapping AI-specific findings to security risk categories.","AI threat modeling":"Rule-based classification of prompt injection, data leakage, excessive agency and related risks.","Deterministic risk scoring":"Explainable rule-based asset risk evaluation.","GRC reporting":"Auditable governance and remediation exports."}});
Object.assign(skills.Development,{"FastAPI":"AI platform REST API engineering.","JavaScript":"Interactive security dashboards.","Node.js":"Software engineering toolkit.","HTML":"Security dashboard interfaces.","Pytest":"Validation of API responses, calculations and exports.","Hibernate/JPA":"Java persistence and microservices."});
Object.assign(skills.Cloud,{"Azure AI / Foundry":"AI asset discovery and posture visibility.","Azure Resource Graph":"Cloud resource inventory.","Azure SDK for Python":"Cross-subscription discovery and metadata collection.","Azure Storage":"Data security and classification.","Azure SQL":"Data protection and security visibility."});
Object.assign(skills.Identity,{"Entra ID":"Cloud identity and access governance."});
const relatedSkills={"AI security":{"AI asset inventory":"Azure AI resource metadata, inventory and relationship discovery.","AI attack surface analysis":"Assess asset exposure, identity, logging, secrets handling and network configuration.","Prompt injection threat modeling":"Rule-based classification of AI-specific threats; not a claim of exploit research.","RAG/data poisoning threat modeling":"Classify risks related to untrusted retrieval and data integrity.","Excessive agency analysis":"Assess AI-specific risks associated with actions and privileges.","Model misuse and output exfiltration":"Classify model misuse, leakage and output-related risk.","Vector/search abuse threat modeling":"Evaluate risks associated with retrieval and search interfaces.","Standards mapping":"Map findings to MITRE ATLAS and OWASP LLM Top 10."},"Development":{"Python 3.11+":"AI security platform development and automation.","API design":"Inventory, risk, relationship, refresh, chat and export endpoints.","API testing":"Pytest validation of API responses and data quality.","JSON persistence":"Offline asset registry storage.","Threaded refresh workflows":"Discovery refresh and offline execution.","Data serialization":"JSON, CSV and XLSX exports.","Data quality validation":"Validate relationships, risk calculations and export completeness."},"Cloud":{"ARM resource metadata":"Inventory ARM IDs, resource groups, subscriptions, tenants and deployments.","DefaultAzureCredential":"Azure SDK authentication for asset discovery.","Cloud configuration analysis":"Network exposure, identity configuration, diagnostic logging and secrets handling.","Azure deployment inventory":"AI workspaces, endpoints and model deployment details."},"Data security":{"Sensitive data discovery":"Structured and unstructured repository discovery.","Data classification":"Sensitive-data visibility across cloud, SaaS and hybrid assets.","Exposure analysis":"Connect data classification, access and remediation signals.","Security telemetry integration":"Normalize and consolidate findings from enterprise security platforms."},"Identity":{"Entitlement reconciliation":"SailPoint and CyberArk evidence workflows.","Privileged access monitoring":"Cloud and database access governance.","OAuth2 and JWT":"Secure application and API access."},"Analytics":{"Risk explainability":"Human-readable reasons and priority categories.","Control validation":"Automated evidence and control reporting.","Detection engineering":"Critical-asset and failed-login alerting, monitoring and correlation.","Audit-ready exports":"Multi-format GRC reporting and export validation.","Security data modeling":"Asset relationships and normalized telemetry models."},"Adjacent research & learning":{"MCP security":"Explore tool authorization, untrusted tool responses and agent trust boundaries.","Agent orchestration security":"Explore constrained planning, tool invocation and human approval.","RAG authorization":"Explore retrieval-time access checks and document-level authorization.","LLM security evaluation":"Explore reproducible adversarial tests and evaluation datasets.","AI red teaming":"Research structured testing of AI behavior and defenses.","NIST AI RMF":"Explore AI risk governance and assessment practices.","AI supply chain security":"Explore model provenance, dependencies and AI bills of materials.","Policy as code":"Explore machine-enforceable security controls.","Cloud workload identity":"Explore scoped credentials for workloads and agents.","Secure SDLC and DevSecOps":"Explore automated security gates and secure release practices.","Software composition analysis":"Explore dependency visibility and software supply chain risk.","OpenTelemetry":"Explore observability and trace correlation for AI-enabled services.","Container security":"Explore image, runtime and deployment security.","Infrastructure as code security":"Explore cloud configuration validation before deployment."}};Object.entries(relatedSkills).forEach(([category,items])=>Object.assign(skills[category]??(skills[category]={}),items));
const tags=s=>s.split(", ").map(t=>'<span class="tag">'+t+'</span>').join("");
function selectRole(i){const r=roles[i];$("role-detail").innerHTML='<small>'+r[2]+' · '+r[0]+'</small><h3>'+r[1]+'</h3><ul>'+r[3].map(t=>'<li>'+t+'</li>').join("")+'</ul>';[...$("roles").children].forEach((b,j)=>b.classList.toggle("active",j===i))}
if($("roles")){roles.forEach((r,i)=>{const b=document.createElement("button");b.innerHTML='<small>'+r[0]+'</small>'+r[1];b.onclick=()=>selectRole(i);$("roles").append(b)});selectRole(0);}

function filters(id,items,fn){items.forEach((item,i)=>{const b=document.createElement("button");b.textContent=item;b.classList.toggle("active",i===0);b.onclick=()=>{[...$(id).children].forEach(x=>x.classList.remove("active"));b.classList.add("active");fn(item)};$(id).append(b)})}
const art=['<rect x="15" y="20" width="35" height="25"/><rect x="15" y="65" width="35" height="25"/><path d="M50 32H80V55H110M50 78H80V55"/><rect x="110" y="35" width="55" height="40"/><path d="M165 55H200"/><rect x="200" y="20" width="45" height="70"/>','<circle cx="130" cy="55" r="32"/><rect x="117" y="48" width="26" height="24" rx="3"/><path d="M122 48V40Q130 25 138 40V48M98 55H40M162 55H220"/><circle cx="25" cy="55" r="15"/><circle cx="235" cy="55" r="15"/>','<path d="M0 65H40L55 45L70 65H100L118 15L135 95L150 45L165 65H260"/>','<path d="M70 75H190Q230 50 190 32Q165 0 130 30Q80 5 70 40Q35 55 70 75Z M110 75V95H45M150 75V95H215 M115 50L130 65L155 40"/>'];
function showProjects(c){$("project-grid").replaceChildren();projects.forEach((p,i)=>{if(c!=="All"&&p[1]!==c)return;const el=document.createElement("article");el.className="card";el.innerHTML='<div class="project-art"><svg viewBox="0 0 260 110" aria-hidden="true">'+art[(i+3)%art.length]+'</svg></div><small>'+p[1]+'</small><h3>'+p[0]+'</h3><p>'+p[2]+'</p>'+tags(p[5])+'<p><button>Case study ↗</button></p>';el.querySelector("button").onclick=()=>{$("modal-body").innerHTML='<h2>'+p[0]+'</h2><h3>Challenge</h3><p>'+p[2]+'</p><h3>Approach</h3><p>'+p[3]+'</p><h3>Contribution</h3><p>'+p[4]+'</p>'+tags(p[5])+'<p>Resume-based overview; confidential details excluded.</p>';$("modal").showModal()};$("project-grid").append(el)})}
if($("project-filters")){filters("project-filters",["All",...projects.map(p=>p[1])],showProjects);showProjects("All");$("close").onclick=()=>$("modal").close();}

let category="All",skillPage=0;
const skillPageSize=12;
function showSkills(){
 const q=$("search").value.trim().toLowerCase();
 const matches=Object.entries(skills).flatMap(([c,items])=>category!=="All"&&category!==c?[]:Object.entries(items).filter(([name,desc])=>(name+" "+desc).toLowerCase().includes(q)).map(([name,desc])=>({c,name,desc})));
 const pages=Math.max(1,Math.ceil(matches.length/skillPageSize));skillPage=Math.max(0,Math.min(skillPage,pages-1));
 const grid=$("skill-grid");grid.replaceChildren();
 matches.slice(skillPage*skillPageSize,(skillPage+1)*skillPageSize).forEach(({c,name,desc})=>{const button=document.createElement("button");button.textContent=name;if(c==="Adjacent research & learning"){button.classList.add("research-skill");button.title="Research / learning area"}button.onclick=()=>{$("skill-detail").textContent=(c==="Adjacent research & learning"?"RESEARCH / LEARNING: ":"RESUME-BASED CAPABILITY: ")+name+" — "+desc;[...grid.children].forEach(x=>x.classList.toggle("active",x===button))};grid.append(button)});
 if(!matches.length)grid.textContent="No matching technologies.";
 $("skill-count").textContent=matches.length?String(skillPage*skillPageSize+1)+"–"+Math.min((skillPage+1)*skillPageSize,matches.length)+" of "+matches.length+" topics":"0 topics";
 $("skills-back").disabled=skillPage===0;$("skills-forward").disabled=skillPage===pages-1;
}
if($("skill-filters")){
 const pager=document.createElement("div");pager.className="skill-pager";pager.innerHTML='<button id="skills-back" type="button">← Previous</button><span id="skill-count" aria-live="polite"></span><button id="skills-forward" type="button">Next →</button>';$("skill-grid").after(pager);
 $("skills-back").onclick=()=>{skillPage--;showSkills()};$("skills-forward").onclick=()=>{skillPage++;showSkills()};
 filters("skill-filters",["All",...Object.keys(skills)],c=>{category=c;skillPage=0;showSkills()});$("search").oninput=()=>{skillPage=0;showSkills()};showSkills();
}
const stages=[["Collect","Gather synthetic telemetry from security platforms."],["Normalize","Map findings into a common asset and identity schema."],["Analyze","Correlate classification and access to flag exposure."],["Visualize","Generate a dashboard model for risk and remediation."]];
function stage(i){$("stage-detail").innerHTML='<h3>'+stages[i][0]+'</h3><p>'+stages[i][1]+'</p>';[...$("stages").children].forEach((b,j)=>b.classList.toggle("active",i===j))}
if($("stages")){filters("stages",stages.map(s=>s[0]),s=>stage(stages.findIndex(x=>x[0]===s)));stage(0);}

let timer;const logs=["[OK] Ingested 240 synthetic records","[OK] Normalized asset and identity metadata","[INFO] 12 simulated findings flagged","[DONE] Dashboard model generated"];
if($("run")){$("run").onclick=()=>{clearTimeout(timer);$("run").disabled=true;$("log").textContent="";let i=0;function step(){stage(i);$("log").textContent+=logs[i]+"\n";if(++i<4)timer=setTimeout(step,650);else $("run").disabled=false}step()};
$("reset").onclick=()=>{clearTimeout(timer);$("log").textContent="System initialized. Awaiting simulation...";$("run").disabled=false;stage(0)};}

const nodes=[["DSPM",160,35,"Sensitive data discovery and exposure management."],["Cloud",268,98,"Azure and SaaS security posture."],["IAM",268,222,"Identity and privileged access governance."],["AI-SPM",160,285,"AI asset discovery, explainable risk scoring and threat modeling."],["DLP",52,222,"Database-level data protection."],["APIs",52,98,"Security platform integration."]];
if($("nodes")){$("nodes").innerHTML=nodes.map(([n,x,y],i)=>'<g class="node" role="button" tabindex="0" aria-label="'+n+'" data-i="'+i+'" transform="translate('+x+' '+y+')"><circle r="25"/><text y="4">'+n+'</text></g>').join("");
[...$("nodes").children].forEach((g,i)=>{const f=()=>$("node-info").textContent=nodes[i][0]+" — "+nodes[i][3];g.onclick=f;g.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}}});}

$("theme").onclick=()=>{document.body.classList.toggle("light");try{localStorage.setItem("sy-theme",document.body.classList.contains("light")?"light":"dark")}catch{}$("theme").textContent=document.body.classList.contains("light")?"☾":"☀"};if($("print")) $("print").onclick=()=>window.print();

const aiStages=[["Request and identity","Authenticate the caller, establish scope and validate incoming requests."],["Retrieval and data protection","Retrieve only authorized documents; enforce access controls and treat retrieved content as untrusted."],["Model and guardrails","Separate instructions from untrusted content and evaluate potential policy violations."],["Tool authorization","Use scoped credentials, allowlisted operations and human approval for sensitive actions."],["Response and monitoring","Check output for sensitive data, record decisions and monitor for suspicious behavior."]];
function aiSelect(i){$("ai-title").textContent=aiStages[i][0];$("ai-detail").textContent=aiStages[i][1];[...$("ai-steps").children].forEach((b,j)=>b.classList.toggle("active",i===j));[...$("ai-nodes").children].forEach((n,j)=>{n.setAttribute("fill",i===j?"var(--accent)":"var(--panel)");n.setAttribute("fill-opacity",i===j?".35":"1")})}
if($("ai-steps")){[...$("ai-steps").children].forEach((b,i)=>b.onclick=()=>aiSelect(i));aiSelect(0);
$("ai-run").onclick=()=>{const risk=$("ai-risk").checked;aiSelect(risk?3:4);$("ai-result").textContent=risk?"[DEMO] Untrusted instruction detected.\n[DEMO] Export operation outside authorized scope.\n[BLOCKED] Simulated policy denies the export.":"[DEMO] Identity and retrieval scope validated.\n[DEMO] Requested operation within policy.\n[ALLOWED] Synthetic response generated."};}


const missions=[
["DATA SECURITY / DSPM","Make invisible exposure visible.",["Discover","Classify","Prioritize"],"Connect fragmented security findings to identify sensitive data exposure and support remediation.","projects.html"],
["IDENTITY / GOVERNANCE","Turn permissions into evidence.",["Collect","Reconcile","Validate"],"Compare entitlements with privileged account metadata to identify access gaps and support audit-ready controls.","projects.html"],
["AI / SECURITY RESEARCH","Trust the policy, not the prompt.",["Authenticate","Constrain","Verify"],"Explore how scoped retrieval, tool authorization and output validation can reduce risk in an agentic AI workflow.","ai.html"],
["AUTOMATION / ENGINEERING","Build once. Make insight repeatable.",["Ingest","Normalize","Report"],"Use API-driven data pipelines to reduce repetitive reporting and make security findings actionable.","labs.html"]];
document.querySelectorAll("[data-mission]").forEach(b=>b.addEventListener("click",()=>{const m=missions[Number(b.dataset.mission)];document.querySelectorAll("[data-mission]").forEach(x=>x.classList.toggle("active",x===b));$("mission-label").textContent=m[0];$("mission-title").textContent=m[1];$("mission-path").innerHTML=m[2].map(t=>"<span>"+t+"</span>").join("<i>→</i>");$("mission-desc").textContent=m[3];$("mission-link").href=m[4]}));

try{if(localStorage.getItem("sy-theme")==="light"){document.body.classList.add("light");$("theme").textContent="☾"}}catch{}

/* Public teaching model, not proprietary scoring logic. */
if($("risk-score")){
const controls=[["risk-public",30,"Public network access"],["risk-identity",25,"Broad identity permissions"],["risk-logging",15,"Missing diagnostic logging"],["risk-secret",20,"Weak secrets handling"],["risk-retrieval",10,"Unrestricted retrieval"]];
function assess(){const selected=controls.filter(([id])=>$(id).checked);const score=selected.reduce((n,x)=>n+x[1],0);$("risk-score").textContent=score+"/100";$("risk-band").textContent=score>=70?"High":score>=35?"Elevated":score>0?"Low":"No selected risk factors";$("risk-meter").value=score;$("risk-reasons").replaceChildren();selected.forEach(([,w,name])=>{const li=document.createElement("li");li.textContent=name+" (+"+w+")";$("risk-reasons").append(li)});if(!selected.length){const li=document.createElement("li");li.textContent="No selected factors; this does not establish that an asset is secure.";$("risk-reasons").append(li)}}
controls.forEach(([id])=>$(id).addEventListener("change",assess));assess();
}

/* Progressive enhancement: the complete story remains readable without JS. */
(()=>{
 const root=document.getElementById("story-panels");
 if(!root)return;
 const panels=[...root.querySelectorAll("[data-story-panel]")];
 const tabs=[...document.querySelectorAll("[data-chapter]")];
 const controls=document.getElementById("story-controls");
 const arrows=document.getElementById("story-arrows");
 const prev=document.getElementById("story-prev");
 const next=document.getElementById("story-next");
 const mode=document.getElementById("story-mode");
 let current=0, all=false;
 const hashIndex=()=>panels.findIndex(p=>"#"+p.id===location.hash);
 function render(){
  panels.forEach((p,i)=>{p.hidden=!all&&i!==current;});
  tabs.forEach((t,i)=>{t.classList.toggle("active",i===current&&!all);t.setAttribute("aria-pressed",String(i===current&&!all));});
  document.getElementById("story-counter").textContent=all?"COMPLETE JOURNEY":"CHAPTER "+String(current+1).padStart(2,"0")+" / "+String(panels.length).padStart(2,"0");
  document.getElementById("story-progress").value=all?panels.length:current+1;
  document.getElementById("story-position").textContent=(current+1)+" of "+panels.length;
  prev.disabled=current===0;
  next.disabled=current===panels.length-1;
  mode.textContent=all?"Explore one chapter at a time":"Read all chapters";
  mode.setAttribute("aria-pressed",String(all));
  arrows.hidden=all;
 }
 function select(i,updateHash=true){
  current=Math.max(0,Math.min(panels.length-1,i));all=false;render();
  if(updateHash)history.replaceState(null,"","#"+panels[current].id);
 }
 tabs.forEach((t,i)=>{t.addEventListener("click",()=>select(i));t.addEventListener("keydown",e=>{
  if(!["ArrowRight","ArrowLeft","Home","End"].includes(e.key))return;
  e.preventDefault();const j=e.key==="Home"?0:e.key==="End"?tabs.length-1:(i+(e.key==="ArrowRight"?1:-1)+tabs.length)%tabs.length;
  select(j);tabs[j].focus();
 });});
 prev.addEventListener("click",()=>select(current-1));
 next.addEventListener("click",()=>select(current+1));
 mode.addEventListener("click",()=>{all=!all;render();});
 window.addEventListener("hashchange",()=>{const i=hashIndex();if(i>=0)select(i,false);});
 controls.hidden=false;
 const initial=hashIndex();select(initial>=0?initial:0,false);
})();

/* Portfolio workspace: progressive, deep-linkable views; no content removed. */
(()=>{
 const main=document.querySelector("main"), header=document.querySelector("header"),nav=header?.querySelector("nav");if(!main||!nav)return;
 const page=location.pathname.split("/").pop()||"index.html";
 document.body.classList.add("workspace");
 const create=(tag,cls,text)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(text)el.textContent=text;return el};
 const link=(label,href,description)=>{const a=create("a","workspace-link");a.href=href;a.append(create("strong","",label),create("span","",description),create("b","link-arrow","↗"));return a};
 const quick=create("button","quick-search","⌕  Quick navigation");quick.type="button";quick.setAttribute("aria-keyshortcuts","Control+k Meta+k");header.append(quick);
 const command=create("dialog","command-dialog");command.setAttribute("aria-labelledby","command-title");command.innerHTML='<div class="command-heading"><h2 id="command-title">Explore the studio</h2><button type="button" aria-label="Close navigation" id="command-close">×</button></div><input id="command-query" type="search" placeholder="Search story, AI, risk lab, skills…" aria-label="Find a portfolio section"><div id="command-results"></div>';document.body.append(command);
 const destinations=[["Overview","index.html","Profile and career highlights"],["My story","index.html#story","Five chapters from code to AI security"],["Flagship AI platform","projects.html#platform","Azure AI asset discovery and risk engineering"],["Research agenda","index.html#research","AI trust boundaries and research questions"],["Problem explorer","index.html#mission","Interactive engineering challenges"],["Experience","experience.html#experience","Five professional roles"],["Credentials","experience.html#credentials","Education, certification and recognition"],["Case studies","projects.html#projects","Selected engineering work"],["AI security","ai.html#ai","AI-SPM and Shadow AI"],["Threat categories","ai.html#threats","AI threat modeling"],["Secure agent lab","ai.html#agent-lab","Synthetic agent security demonstration"],["Risk simulator","labs.html#risk-lab","Interactive explainable risk assessment"],["Data pipeline","labs.html#demo","Synthetic telemetry workflow"],["Skills","skills.html","Searchable technical catalog"],["Contact","contact.html","Research and professional collaboration"]];
 const query=command.querySelector("input"),results=command.querySelector("#command-results");
 function commandRender(){const q=query.value.trim().toLowerCase();results.replaceChildren();destinations.filter(x=>x.join(" ").toLowerCase().includes(q)).forEach(x=>results.append(link(...x)));if(!results.children.length)results.textContent="No matching destinations."}
 function commandOpen(){query.value="";commandRender();command.showModal();query.focus()}
 quick.onclick=commandOpen;command.querySelector("#command-close").onclick=()=>command.close();query.oninput=commandRender;
 query.addEventListener("keydown",e=>{if(e.key==="Enter"){const first=results.querySelector("a");if(first){e.preventDefault();first.click()}}});
 results.addEventListener("click",e=>{if(e.target.closest("a"))command.close()});
 document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();if(command.open)command.close();else commandOpen()}});
 const views=[];
 const add=(id,label,elements)=>{const nodes=elements.filter(Boolean);if(!nodes.length)return;const panel=create("div","workspace-view");panel.dataset.view=id;panel.id="view-"+id;nodes[0].before(panel);nodes.forEach(n=>panel.append(n));views.push({id,label,panel});};
 if(page==="index.html"){
  const hero=main.querySelector(".hero"),stats=main.querySelector(".stats");const dir=[...main.querySelectorAll(":scope > section")].find(x=>x.querySelector("h2")?.textContent==="Explore the studio.");
  const shortcuts=create("div","dashboard-shortcuts");
  [["01 / My story","index.html#story","Five chapters of professional growth"],["02 / AI security","ai.html","AI-SPM, research and agent security"],["03 / Flagship platform","projects.html#platform","Discover, evaluate, map and govern"],["04 / Try the labs","labs.html#risk-lab","Interactive risk assessment"]].forEach(x=>shortcuts.append(link(...x)));
  stats?.after(shortcuts);
  add("overview","Overview",[hero,stats,shortcuts]);
  add("story","My story",[$("story")]);const flag=main.querySelector(".flagship");if(flag)flag.id="platform";add("platform","Featured work",[flag]);add("research","Research",[$("research")]);add("mission","Problem explorer",[$("mission")]);const collab=main.querySelector(".collaboration");if(collab)collab.id="collaboration";add("collaboration","Collaborate",[collab,dir]);
  const story=$("story");if(story){
   const controls=$("story-controls"),arrows=$("story-arrows");if(controls&&arrows)controls.after(arrows);
   story.querySelectorAll(".narrative-panel").forEach(panel=>{
    const prose=panel.querySelector(".chapter-prose"),paras=[...prose.querySelectorAll(":scope > p")];if(paras.length>1){const details=create("details","chapter-details");details.append(create("summary","","Read the full chapter"));paras.slice(1).forEach(p=>details.append(p));prose.append(details);}
    const aside=panel.querySelector("aside");if(aside){const details=create("details","chapter-details engineering-details");details.append(create("summary","","Explore technical workflow"));const flow=aside.querySelector(".chapter-flow"),first=aside.querySelector(":scope > small");if(first&&flow){details.append(first,flow);aside.prepend(details);}}
   });
   $("story-mode")?.addEventListener("click",()=>{const all=$("story-mode").getAttribute("aria-pressed")==="true";story.querySelectorAll(".chapter-details").forEach(d=>d.open=all)});
   story.querySelectorAll("[data-chapter],#story-prev,#story-next").forEach(b=>b.addEventListener("click",()=>{story.querySelectorAll(".chapter-details").forEach(d=>d.open=false)}));
  }
 }else if(page==="experience.html"){
  const credentials=[...main.querySelectorAll(":scope > section")].find(s=>s.id!=="experience");if(credentials)credentials.id="credentials";add("experience","Career timeline",[$("experience")]);add("credentials","Credentials",[credentials]);
 }else if(page==="projects.html"){
  const flag=main.querySelector(".flagship");if(flag)flag.id="platform";add("platform","Flagship platform",[flag]);add("projects","Case studies",[$("projects")]);
 }else if(page==="labs.html"){
  add("risk-lab","AI risk simulator",[$("risk-lab")]);add("demo","Telemetry pipeline",[$("demo")]);
 }else if(page==="ai.html"){
  const ai=$("ai");if(ai){const titles=[...ai.querySelectorAll(":scope > h3")];const threat=titles.find(h=>h.textContent==="Threat categories"),lab=titles.find(h=>h.textContent.startsWith("Interactive lab:"));if(threat&&lab){
   const threatSection=create("section","");threatSection.id="threats";ai.after(threatSection);const labSection=create("section","");labSection.id="agent-lab";threatSection.after(labSection);
   let n=lab;while(n){const next=n.nextElementSibling;labSection.append(n);n=next;}
   n=threat;while(n){const next=n.nextElementSibling;threatSection.append(n);n=next;}
   [threat,lab].forEach(h=>{const h2=create("h2","",h.textContent);h.replaceWith(h2)});
   add("ai","AI security overview",[ai]);add("threats","Threat categories",[threatSection]);add("agent-lab","Agent security lab",[labSection]);
  }}
 }
 if(!views.length)return;
 const switcher=create("div","workspace-tabs");switcher.setAttribute("role","group");switcher.setAttribute("aria-label","Choose section");
 views[0].panel.before(switcher);
 const label=create("div","workspace-context");switcher.before(label);
 const buttons=views.map(v=>{const b=create("button","workspace-tab",v.label);b.type="button";b.setAttribute("aria-controls",v.panel.id);switcher.append(b);return b;});
 function requested(){const hash=location.hash.slice(1);if(/^chapter-[1-5]$/.test(hash)&&page==="index.html")return "story";return views.find(v=>v.id===hash)?.id||views[0].id;}
 function render(id){const v=views.find(v=>v.id===id)||views[0];views.forEach((x,i)=>{x.panel.hidden=x!==v;buttons[i].classList.toggle("active",x===v);buttons[i].setAttribute("aria-pressed",String(x===v));});label.textContent="STUDIO / "+v.label.toUpperCase();}
 function activate(id){history.pushState(null,"","#"+id);render(id);window.scrollTo({top:0,behavior:"instant"});}
 buttons.forEach((b,i)=>b.onclick=()=>activate(views[i].id));
 window.addEventListener("hashchange",()=>{render(requested());window.scrollTo({top:0,behavior:"instant"})});
 window.addEventListener("popstate",()=>render(requested()));
 main.addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;const url=new URL(a.href,location.href);if(url.pathname===location.pathname&&url.hash&&views.some(v=>v.id===url.hash.slice(1))){e.preventDefault();activate(url.hash.slice(1));}});
 render(requested());
})();

/* Visitor-first experience: guided paths, capability atlas, architecture inspector. */
(()=>{
 const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e};
 const svgIcons={
 research:'<circle cx="12" cy="12" r="8"/><path d="M12 3v18M3 12h18M6 6l12 12M18 6L6 18"/>',
 recruiter:'<rect x="3" y="7" width="18" height="14" rx="3"/><path d="M8 7V4h8v3M3 13h18M10 13v2h4v-2"/>',
 engineer:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18"/>',
 collaborate:'<circle cx="5" cy="12" r="3"/><circle cx="19" cy="5" r="3"/><circle cx="19" cy="19" r="3"/><path d="m8 11 8-5M8 13l8 5"/>',
 story:'<path d="M3 4h7a2 2 0 0 1 2 2v15a3 3 0 0 0-3-3H3zM21 4h-7a2 2 0 0 0-2 2v15a3 3 0 0 1 3-3h6z"/>',
 project:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M10 6h7v8M6 10v7h8"/>',
 lab:'<path d="M9 3h6m-5 0v7L4 19a1 1 0 0 0 1 2h14a1 1 0 0 0 1-2l-6-9V3M7 16h10"/>',
 skills:'<path d="M3 19v-6h4v6zm7 0V8h4v11zm7 0V3h4v16z"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'
 };
 function icon(key){const s=document.createElementNS("http://www.w3.org/2000/svg","svg");s.setAttribute("viewBox","0 0 24 24");s.setAttribute("aria-hidden","true");s.setAttribute("fill","none");s.setAttribute("stroke","currentColor");s.setAttribute("stroke-width","1.6");s.setAttribute("stroke-linecap","round");s.setAttribute("stroke-linejoin","round");s.innerHTML=svgIcons[key]||svgIcons.project;return s}
 const navIcons=["story","recruiter","project","research","lab","skills","mail"];
 document.querySelectorAll("header nav a").forEach((a,i)=>{a.prepend(icon(navIcons[i]||"project"));});
 const main=document.querySelector("main");if(!main)return;
 const audience=[
 {name:"Recruiter",icon:"recruiter",headline:"Understand my fit in minutes.",detail:"Explore the evolution from software engineering to enterprise data protection and hands-on AI security platform development.",links:[["Career & achievements","Five roles, education and recognition","experience.html","recruiter"],["Technical capabilities","Search skills grounded in professional work","skills.html","skills"],["Flagship AI platform","Review architecture and engineering outcomes","projects.html#platform","project"]]},
 {name:"Security researcher",icon:"research",headline:"Explore the questions behind my work.",detail:"Connect explainable AI risk evaluation with threat classification, trust boundaries and reproducible security experiments.",links:[["Research agenda","Explore agentic AI and data trust boundaries","index.html#research","research"],["Threat modeling","AI-specific threats and standards mapping","ai.html#threats","project"],["Secure agent lab","Experiment with a synthetic authorization flow","ai.html#agent-lab","lab"]]},
 {name:"Engineer",icon:"engineer",headline:"See the engineering, not just the keywords.",detail:"Follow the journey from cloud resource metadata to structured findings, risk evaluation, API delivery and auditable reporting.",links:[["Architecture inspector","Explore the four stages of my AI platform","projects.html#platform","project"],["Risk assessment","Change configurations and inspect explainable scores","labs.html#risk-lab","lab"],["Technology atlas","Browse related technical skills and research areas","skills.html","skills"]]},
 {name:"Collaborator",icon:"collaborate",headline:"Find a shared problem to solve.",detail:"Discuss security research, engineering collaboration, open-source ideas and professional knowledge sharing.",links:[["Research questions","Find common technical interests","index.html#research","research"],["Engineering story","Understand my background and approach","index.html#story","story"],["Start a conversation","Research, engineering and speaking opportunities","contact.html","mail"]]}
 ];
 const overview=document.querySelector('[data-view="overview"]');
 if(overview){
 const guide=make("section","visitor-guide");guide.innerHTML='<div class="section-heading"><div><small>YOUR ROUTE THROUGH THE STUDIO</small><h2>What brings you here?</h2></div><span class="guide-hint">Choose a path</span></div>';
 const tabs=make("div","visitor-tabs");tabs.setAttribute("role","group");tabs.setAttribute("aria-label","Choose your visitor role");guide.append(tabs);
 const detail=make("div","visitor-detail");detail.setAttribute("aria-live","polite");guide.append(detail);
 function pick(i){const p=audience[i];[...tabs.children].forEach((b,j)=>{b.classList.toggle("active",i===j);b.setAttribute("aria-pressed",String(i===j))});detail.replaceChildren();const heading=make("div","visitor-message");heading.append(make("h3","",p.headline),make("p","",p.detail));detail.append(heading);const grid=make("div","visitor-cards");p.links.forEach(([title,desc,href,key])=>{const a=make("a","visitor-card");a.href=href;const visual=make("div","visitor-icon");visual.append(icon(key));a.append(visual,make("strong","",title),make("span","",desc),make("b","visit-arrow","Explore ↗"));grid.append(a)});detail.append(grid)}
 audience.forEach((p,i)=>{const b=make("button","visitor-tab");b.type="button";b.append(icon(p.icon),make("span","",p.name));b.onclick=()=>pick(i);tabs.append(b)});pick(0);
 const shortcuts=overview.querySelector(".dashboard-shortcuts");if(shortcuts)shortcuts.replaceWith(guide);else overview.append(guide);
 const hero=overview.querySelector(".hero");if(hero){const first=hero.firstElementChild;const pitch=make("div","hero-focus");pitch.append(make("small","","CURRENT FOCUS"),make("strong","","Discover AI assets → Explain risk → Enable governance"));first.append(pitch)}
 }
 // Clickable architecture stages with a public, non-proprietary detail inspector.
 const architectureDetails=[
 ["Discovery & inventory","A clear view of which AI resources exist, where they are deployed and which configuration signals deserve attention.",["Azure SDK for Python","Cross-subscription inventory","ARM resource metadata"],"Inventory and relationship data"],
 ["Explainable risk & threats","Evaluate network exposure, identity, logging and secrets handling, then classify relevant AI-specific threats with human-readable reasons.",["Deterministic scoring","Prompt injection / data leakage","RAG poisoning / excessive agency"],"Prioritized findings with reasons"],
 ["Framework mapping","Connect rule-based findings to AI threat techniques and security risk categories for consistent interpretation.",["MITRE ATLAS","OWASP LLM Top 10","Asset-level mapping aggregation"],"Structured standards mapping"],
 ["Governance delivery","Make results accessible and testable through interfaces, reports and validation workflows.",["FastAPI / REST","JSON, CSV and XLSX","Dashboards and Pytest"],"Auditable exports and decision support"]];
 document.querySelectorAll(".flagship .architecture").forEach((diagram,index)=>{
 const panel=make("div","architecture-inspector");panel.setAttribute("aria-live","polite");
 const cards=[...diagram.querySelectorAll("article")];const buttons=[];
 cards.forEach((card,i)=>{const button=make("button","architecture-step");button.type="button";button.innerHTML=card.innerHTML;button.prepend(icon(["research","lab","project","skills"][i]));button.append(make("span","architecture-action","Inspect stage ↗"));card.replaceWith(button);buttons.push(button);button.onclick=()=>select(i)});
 function select(i){const d=architectureDetails[i];buttons.forEach((b,j)=>{b.classList.toggle("active",i===j);b.setAttribute("aria-pressed",String(i===j))});panel.replaceChildren();const content=make("div","architecture-copy");content.append(make("small","","STAGE 0"+(i+1)+" / "+d[0].toUpperCase()),make("h3","",d[0]),make("p","",d[1]));const tech=make("div","architecture-tech");d[2].forEach(t=>tech.append(make("span","tag",t)));content.append(tech);const output=make("div","architecture-output");output.append(icon("project"),make("small","","DELIVERABLE"),make("strong","",d[3]));panel.append(content,output)}
 diagram.after(panel);select(0);
 });
 // Skill breadth is represented by catalog counts, never invented proficiency.
 const skillFilters=$("skill-filters");
 if(skillFilters){
 const atlas=make("details","skill-atlas");atlas.open=true;atlas.append(make("summary","","Capability atlas · select a domain"));
 const map=make("div","atlas-grid");const entries=Object.entries(skills);const maximum=Math.max(...entries.map(([,v])=>Object.keys(v).length));
 entries.forEach(([name,items],i)=>{const count=Object.keys(items).length,b=make("button","atlas-domain");b.type="button";const head=make("div","atlas-head");head.append(icon(["engineer","project","research","collaborate","skills","research","lab"][i%7]),make("strong","",name),make("b","",String(count)));const track=make("div","atlas-track"),fill=make("span","atlas-fill");fill.style.width=(count/maximum*100)+"%";track.append(fill);b.append(head,track);b.onclick=()=>{[...skillFilters.children].find(x=>x.textContent===name)?.click();[...map.children].forEach(x=>x.classList.toggle("active",x===b));};map.append(b)});
 atlas.append(map,make("p","atlas-note","Counts represent catalog topics, not skill ratings. Research topics remain separately identified."));skillFilters.before(atlas);
 const search=$("search");search.addEventListener("input",()=>[...map.children].forEach(x=>x.classList.remove("active")));skillFilters.addEventListener("click",()=>{[...map.children].forEach((x,i)=>x.classList.toggle("active",entries[i][0]===category));});
 // Put the explanation alongside the skill browser so visitors need not scroll.
 const grid=$("skill-grid"),pager=$("skill-count")?.parentElement,detail=$("skill-detail");
 if(grid&&pager&&detail){const split=make("div","skill-split"),left=make("div","skill-results");grid.before(split);left.append(grid,pager);split.append(left,detail);}
 }
 // Risk lab presets and a dynamic, accessible risk contribution graphic.
 const risk=$("risk-score");
 if(risk){
 const controls=[["risk-public",30,"Network"],["risk-identity",25,"Identity"],["risk-logging",15,"Logging"],["risk-secret",20,"Secrets"],["risk-retrieval",10,"Retrieval"]];
 const presetBar=make("div","risk-presets");presetBar.append(make("small","","START WITH A SCENARIO"));
 const presetChoices=[["Exposed AI service",[1,1,1,0,0]],["Overprivileged agent",[0,1,0,1,1]],["All factors selected",[1,1,1,1,1]],["Remediation example",[0,0,0,0,0]]];
 const group=make("div","preset-buttons");
 presetChoices.forEach(([name,values])=>{const b=make("button","",name);b.type="button";b.onclick=()=>{controls.forEach(([id],i)=>{$(id).checked=Boolean(values[i]);$(id).dispatchEvent(new Event("change",{bubbles:true}))});};group.append(b)});
 presetBar.append(group);document.querySelector(".risk-layout")?.before(presetBar);
 const bars=make("div","risk-contributions");bars.setAttribute("aria-label","Selected risk factor contributions");
 const rows=controls.map(([id,weight,label])=>{const row=make("div","contribution-row"),track=make("div","contribution-track"),fill=make("span","contribution-fill"),num=make("b","");track.append(fill);row.append(make("span","",label),track,num);bars.append(row);return {id,weight,fill,num}});
 $("risk-meter").after(bars);
 function redraw(){rows.forEach(({id,weight,fill,num})=>{const n=$(id).checked?weight:0;fill.style.width=(n/30*100)+"%";num.textContent="+"+n});const score=rows.reduce((n,x)=>n+($(x.id).checked?x.weight:0),0);risk.dataset.severity=score>=70?"high":score>=35?"elevated":"low";[...group.children].forEach((b,i)=>{const active=controls.every(([id],j)=>Number($(id).checked)===presetChoices[i][1][j]);b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))})}
 controls.forEach(([id])=>$(id).addEventListener("change",redraw));redraw();
 }
})();
