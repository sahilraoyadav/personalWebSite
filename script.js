"use strict";
const $=id=>document.getElementById(id);
const roles=[
["2025–Present","Data Security Engineer","MetLife",["Unify security telemetry from Prisma Cloud, Varonis, SailPoint, CyberArk and IBM Guardium.","Support DSPM, classification and exposure management across cloud and SaaS.","Automate control validation and remediation reporting using Python, PowerShell, SQL and APIs."]],
["2024–2025","Senior IT Risk, Security & Business Continuity Analyst","MetLife",["Automated privileged-access audit evidence and entitlement reconciliation.","Unified certificate services and Guardium telemetry.","Led cloud monitoring and governance across seven platforms; earned 14 Center Stage awards."]],
["2022–2024","IT Risk, Security & Business Continuity Analyst","MetLife",["Developed after-hours critical-asset and failed-login alerts.","Engineered Splunk database monitoring and automated compliance reporting.","Led account tagging across ten platforms; earned three Center Stage awards."]],
["2021–2022","Software Developer","HCLTech",["Built Java microservices for healthcare clients.","Secured REST APIs with Spring Security, OAuth2 and JWT.","Supported cloud databases and production deployments."]]];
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
const tags=s=>s.split(", ").map(t=>'<span class="tag">'+t+'</span>').join("");
function selectRole(i){const r=roles[i];$("role-detail").innerHTML='<small>'+r[2]+'</small><h3>'+r[1]+'</h3><ul>'+r[3].map(t=>'<li>'+t+'</li>').join("")+'</ul>';[...$("roles").children].forEach((b,j)=>b.classList.toggle("active",j===i))}
if($("roles")){roles.forEach((r,i)=>{const b=document.createElement("button");b.innerHTML='<small>'+r[0]+'</small>'+r[1];b.onclick=()=>selectRole(i);$("roles").append(b)});selectRole(0);}

function filters(id,items,fn){items.forEach((item,i)=>{const b=document.createElement("button");b.textContent=item;b.classList.toggle("active",i===0);b.onclick=()=>{[...$(id).children].forEach(x=>x.classList.remove("active"));b.classList.add("active");fn(item)};$(id).append(b)})}
const art=['<rect x="15" y="20" width="35" height="25"/><rect x="15" y="65" width="35" height="25"/><path d="M50 32H80V55H110M50 78H80V55"/><rect x="110" y="35" width="55" height="40"/><path d="M165 55H200"/><rect x="200" y="20" width="45" height="70"/>','<circle cx="130" cy="55" r="32"/><rect x="117" y="48" width="26" height="24" rx="3"/><path d="M122 48V40Q130 25 138 40V48M98 55H40M162 55H220"/><circle cx="25" cy="55" r="15"/><circle cx="235" cy="55" r="15"/>','<path d="M0 65H40L55 45L70 65H100L118 15L135 95L150 45L165 65H260"/>','<path d="M70 75H190Q230 50 190 32Q165 0 130 30Q80 5 70 40Q35 55 70 75Z M110 75V95H45M150 75V95H215 M115 50L130 65L155 40"/>'];
function showProjects(c){$("project-grid").replaceChildren();projects.forEach((p,i)=>{if(c!=="All"&&p[1]!==c)return;const el=document.createElement("article");el.className="card";el.innerHTML='<div class="project-art"><svg viewBox="0 0 260 110" aria-hidden="true">'+art[i]+'</svg></div><small>'+p[1]+'</small><h3>'+p[0]+'</h3><p>'+p[2]+'</p>'+tags(p[5])+'<p><button>Case study ↗</button></p>';el.querySelector("button").onclick=()=>{$("modal-body").innerHTML='<h2>'+p[0]+'</h2><h3>Challenge</h3><p>'+p[2]+'</p><h3>Approach</h3><p>'+p[3]+'</p><h3>Contribution</h3><p>'+p[4]+'</p>'+tags(p[5])+'<p>Resume-based overview; confidential details excluded.</p>';$("modal").showModal()};$("project-grid").append(el)})}
if($("project-filters")){filters("project-filters",["All",...projects.map(p=>p[1])],showProjects);showProjects("All");$("close").onclick=()=>$("modal").close();}

let category="All";function showSkills(){const q=$("search").value.toLowerCase();$("skill-grid").replaceChildren();Object.entries(skills).forEach(([c,items])=>{if(category!=="All"&&category!==c)return;Object.entries(items).forEach(([name,desc])=>{if(!(name+" "+desc).toLowerCase().includes(q))return;const b=document.createElement("button");b.textContent=name;b.onclick=()=>{$("skill-detail").textContent=name+" — "+desc;[...$("skill-grid").children].forEach(x=>x.classList.toggle("active",x===b))};$("skill-grid").append(b)})});if(!$("skill-grid").children.length)$("skill-grid").textContent="No matching technologies."}
if($("skill-filters")){filters("skill-filters",["All",...Object.keys(skills)],c=>{category=c;showSkills()});$("search").oninput=showSkills;showSkills();}

const stages=[["Collect","Gather synthetic telemetry from security platforms."],["Normalize","Map findings into a common asset and identity schema."],["Analyze","Correlate classification and access to flag exposure."],["Visualize","Generate a dashboard model for risk and remediation."]];
function stage(i){$("stage-detail").innerHTML='<h3>'+stages[i][0]+'</h3><p>'+stages[i][1]+'</p>';[...$("stages").children].forEach((b,j)=>b.classList.toggle("active",i===j))}
if($("stages")){filters("stages",stages.map(s=>s[0]),s=>stage(stages.findIndex(x=>x[0]===s)));stage(0);}

let timer;const logs=["[OK] Ingested 240 synthetic records","[OK] Normalized asset and identity metadata","[INFO] 12 simulated findings flagged","[DONE] Dashboard model generated"];
if($("run")){$("run").onclick=()=>{clearTimeout(timer);$("run").disabled=true;$("log").textContent="";let i=0;function step(){stage(i);$("log").textContent+=logs[i]+"\n";if(++i<4)timer=setTimeout(step,650);else $("run").disabled=false}step()};
$("reset").onclick=()=>{clearTimeout(timer);$("log").textContent="System initialized. Awaiting simulation...";$("run").disabled=false;stage(0)};}

const nodes=[["DSPM",160,35,"Sensitive data discovery and exposure management."],["Cloud",268,98,"Azure and SaaS security posture."],["IAM",268,222,"Identity and privileged access governance."],["AI",160,285,"AI-enabled security workflow automation."],["DLP",52,222,"Database-level data protection."],["APIs",52,98,"Security platform integration."]];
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
