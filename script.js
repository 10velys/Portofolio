/* ================= DATA (edit di sini) ================= */
const experience = [
 {cat:"Lab Assistant",date:"Sep 2025 – Dec 2025",title:"Laboratory Assistant: Neural Network & Deep Learning",org:"Universitas Trisakti",
  sum:"20+ students, 10+ practicum sessions. Taught students to diagnose, evaluate, and improve model performance in Python.",
  pts:["Perceptron to MLP for regression and MNIST classification.","Computer vision: Viola-Jones, MTCNN, FaceNet, VGG16/19.","Optimization with Learning Curves, Dropout, data augmentation, GridSearchCV.","Evaluation with Confusion Matrix, ROC Curves, Permutation Feature Importance."]},
 {cat:"Organization",date:"Aug 2025 – Jul 2026",title:"Head of Academic Development Division",org:"Informatics Engineering Student Association, Research & Technology Dept.",
  sum:"Led academic programs that raise student participation in technology competitions.",
  pts:["Initiated CompeTIF, coordinating 50+ new students for IT competitions.","Vice Chairperson of INCEPTION 2025 (UI/UX competition & seminar).","INCEPTION 2025 attracted 56 teams from 9 provinces and 17 cities/regencies."]},
 {cat:"Coding Camp",date:"Feb – Jul 2025",title:"Front-End & Back-End Developer Cohort",org:"Coding Camp 2025 by DBS Foundation",
  sum:"Independent Study program: 11 courses from programming basics to full-stack web development. Full Graduate, capstone score 94.6/100.",
  pts:["HTML, CSS, JavaScript, Node.js, RESTful API, Git & GitHub.","Web APIs, accessibility, PWA, and deployment.","Course scores between 88.2 and 94.6 out of 100."]},
 {cat:"Lab Assistant",date:"Mar – Jun 2025",title:"Laboratory Assistant: Software Design & Analysis",org:"Universitas Trisakti",
  sum:"18 students, 10 practicum sessions, UML modeling with Visual Paradigm.",
  pts:["Activity, Sequence, Class, and Component Diagrams.","Evaluated diagrams for correctness and consistency with requirements.","Helped refine practicum modules and learning materials."]},
 {cat:"Lab Assistant",date:"Sep – Dec 2024",title:"Laboratory Assistant: Data Processing",org:"Universitas Trisakti",
  sum:"20+ students, 9 practicum sessions across data analysis, machine learning, and image processing.",
  pts:["Debugging support to improve model functionality and performance.","Developed practicum modules with the lecturer.","Practiced explaining complex concepts in an accessible way."]},
 {cat:"Lab Assistant",date:"Mar – Jun 2024 & 2025",title:"Laboratory Assistant: Data Structure & Algorithm",org:"Universitas Trisakti",
  sum:"60+ students across 20 practicum sessions over 2 semesters, in Python.",
  pts:["Stacks, Queues, Linked Lists, Binary Search Trees, sorting, runtime analysis.","Graded assignments on correctness, code quality, and algorithmic principles.","Developed practicum modules aligned with lectures."]},
 {cat:"Organization",date:"Aug – Dec 2024",title:"Technical Staff & Volunteer",org:"Innovative Idea Contest FTI · Bebras Challenge Indonesia (Trisakti)",
  sum:"Volunteer for two university competitions.",
  pts:["Assessed 40+ proposals on innovation and creativity.","Wrote answer explanations for Bebras Penggalang-level problems.","Resolved participants’ technical issues and served as MC for the opening ceremony."]}
];

const projects = [
 {feature:true,tag:"Project 5 · Capstone VR · 7th semester",title:"Hospitality VR Game for Children with Down Syndrome",imgs:["images/vr-main.png","images/vr-main2.jpeg","images/vr-main3.jpeg","images/vr-main4.png"],
  desc:"VR training game that supports motor skill development through hotel tasks: disposing of trash, arranging pillows, replacing towels. Built with Unity and deployed on Meta Quest 3S. Tested for 1 month with 15+ children at Rumah Ceria Down Syndrome by POTADS, reaching a 92.05% overall success rate.",
  tech:["Unity","C#","Blender","Meta Quest 3S"],links:[["Repository","https://github.com/10velys/Capstone_VR"],["Video Demo","https://drive.google.com/drive/folders/1nP5w_mWMDs51x0TBLipI5rst7w_a9L6N?usp=drive_link"]]},
 {tag:"Project 4 · Capstone Coding Camp",title:"Kalkulori: Calorie Tracking & Food Recommendation",imgs:["images/kalkulori4.png","images/kalkulori.png","images/kalkulori2.png","images/kalkulori3.png","images/kalkulori5.png","images/kalkulori6.png","images/kalkulori7.png","images/kalkulori8.jpeg"],
  desc:"Web app with machine learning that gives daily food recommendations from nutritional needs, preferences, and eating history. My role: Front-End Developer (Figma design, UI, API integration).",
  tech:["JavaScript","Tailwind","Webpack","Figma"],links:[["Live demo","https://kalkulori.web.app/"],["Repository","https://github.com/CC25-CF210/Kalkulori"]]},
 {tag:"Project 1 · Intelligent System",title:"Nutriverse: Food Calorie Detection",imgs:["images/nutriverse.png","images/nutriverse2.png","images/nutriverse3.png","images/nutriverse4.png"],
  desc:"AI-based food identification design that helps people control calorie intake and choose what to eat, built with a CNN in TensorFlow Keras. This is a 3rd semester-end project for the Intelligent Systems course. ",
  tech:["Python","TensorFlow","CNN"],links:[["Instagram post","https://www.instagram.com/p/C-sNYDEy6Im/?igsh=OTA3eXR0ZWFhbWh0"]]},
 {tag:"Project 2 · Software Engineering",title:"Sys1mplement: Integrated Project Tracking System",imgs:["images/IS.png","images/IS2.png","images/IS3.png","images/IS4.png"],
  desc:"Integrated system for tracking project implementation, built to improve data access for every stakeholder. I wrote the use case, activity, and sequence diagrams and the functional specifications.",
  tech:["UML","Visual Paradigm"],links:[["Prototype","https://www.figma.com/design/MRpN0JOcP0MeMNRJWwJSIC/Implementation-System-App?node-id=0-1&t=jKb7BDIKO4MPyLeg-1"]]},
 {tag:"Project 3 · GEMASTIK 2024 (UI/UX)",title:"CoboSpace: Learn Programming & Robotics",imgs:["images/cobospace.png","images/cobospace2.png","images/cobospace3.png"],
  desc:"Gamified educational app design for elementary and middle school kids to learn programming and robotics. Designed with a team of 3.",
  tech:["Figma","UI/UX"],links:[["Prototype","https://www.figma.com/design/vjkmZyg1meM1MhjArwW5DQ/Gemastik24?m=auto&t=sFe0qVAsEVRKGab8-1"]]}
];

const certs = [
 ["Fundamentals of Deep Learning (NVIDIA)","nvidia"],["Programming Logic 101","logic"],["Basic Programming for Software Developers","dasar"],
 ["Basic Git with GitHub","git"],["Basic JavaScript Programming","js"],["Front-End Web for Beginners","fe"],
 ["Fundamental Front-End Web Development","fe-fundamental"],["Intermediate Web Development","web-intermediate"],["Back-End for Beginners with JavaScript","be"],
 ["Financial Literacy 101","finlit"],["English for Business Communication (B2)","english"],
 ["Lab Assistant: Data Structure & Algorithm 2024","lab-dsa-2024"],["Lab Assistant: Data Structure & Algorithm 2025","lab-dsa-2025"],
 ["Lab Assistant: Data Processing","lab-dp"],["Lab Assistant: Software Design & Analysis","lab-sda"],["Lab Assistant: Neural Network & Deep Learning","lab-nndl"]
];

/* ================= RENDER ================= */
const $ = s => document.querySelector(s);
const esc = s => s.replace(/&/g,"&amp;").replace(/</g,"&lt;");

// Experience + filter
const cats = ["All",...new Set(experience.map(e=>e.cat))];
const filters = $("#expFilters"), timeline = $("#timeline");
function renderExp(cat){
  timeline.innerHTML = experience.filter(e=>cat==="All"||e.cat===cat).map((e,i)=>`
   <li class="t-item" style="animation-delay:${i*60}ms">
     <span class="date">${e.date}</span><h3>${esc(e.title)}</h3><p class="org">${esc(e.org)}</p>
     <p>${esc(e.sum)}</p>
     <details><summary>Details</summary><ul>${e.pts.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></details>
   </li>`).join("");
  filters.querySelectorAll("button").forEach(b=>b.setAttribute("aria-selected",b.dataset.c===cat));
}
filters.innerHTML = cats.map(c=>`<button role="tab" data-c="${c}">${c}</button>`).join("");
filters.addEventListener("click",e=>{const b=e.target.closest("button");if(b)renderExp(b.dataset.c)});
renderExp("All");

// Projects
const arrow=d=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const slider=(imgs,title)=>`
  <div class="slider" role="group" aria-roledescription="carousel" aria-label="Foto ${title}">
   <div class="track">${imgs.map((s,i)=>`<img src="${s}" alt="${title}, foto ${i+1} dari ${imgs.length}" loading="lazy" draggable="false">`).join("")}</div>
   ${imgs.length>1?`<button class="s-btn prev" aria-label="Foto sebelumnya">${arrow("M15 5l-7 7 7 7")}</button>
   <button class="s-btn next" aria-label="Foto berikutnya">${arrow("M9 5l7 7-7 7")}</button>
   <div class="dots">${imgs.map((_,i)=>`<button aria-label="Ke foto ${i+1}"></button>`).join("")}</div>`:""}
  </div>`;
$("#projGrid").innerHTML = projects.map(p=>`
 <article class="card reveal${p.feature?" feature":""}">
  ${slider(p.imgs,esc(p.title))}
  <div class="card-body">
   <span class="tag">${esc(p.tag)}</span><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
   <ul class="chips">${p.tech.map(t=>`<li>${t}</li>`).join("")}</ul>
   ${p.links.length?`<div class="card-links">${p.links.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join("")}</div>`:""}
  </div>
 </article>`).join("");

// Slider (manual, tanpa autoplay)
document.querySelectorAll(".slider").forEach(sl=>{
  const track=sl.querySelector(".track"), n=track.children.length, dots=[...sl.querySelectorAll(".dots button")];
  if(n<2)return;
  let i=0;
  const go=k=>{i=(k+n)%n;track.style.transform=`translateX(${-i*100}%)`;
    dots.forEach((d,j)=>d.classList.toggle("on",j===i));
    [...track.children].forEach((im,j)=>im.setAttribute("aria-hidden",j!==i))};
  sl.querySelector(".prev").addEventListener("click",()=>go(i-1));
  sl.querySelector(".next").addEventListener("click",()=>go(i+1));
  dots.forEach((d,j)=>d.addEventListener("click",()=>go(j)));
  sl.tabIndex=0;
  sl.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")go(i-1);if(e.key==="ArrowRight")go(i+1)});
  let x0=null;
  sl.addEventListener("pointerdown",e=>{x0=e.clientX});
  sl.addEventListener("pointerup",e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>40)go(i+(dx<0?1:-1))});
  go(0);
});

// Certificates
$("#certGrid").innerHTML = certs.map(c=>`
 <a class="cert-item reveal" href="images/certs/${c[1]}.jpg" target="_blank" rel="noopener">
  <img src="images/certs/${c[1]}.jpg" alt="Sertifikat ${esc(c[0])}" loading="lazy"><span>${esc(c[0])}</span></a>`).join("");

/* ================= BEHAVIOUR ================= */
$("#year").textContent = new Date().getFullYear();

// Navbar: shadow, mobile menu, active link
const nav = $("#nav"), menu = $("#menu"), burger = $("#burger");
addEventListener("scroll",()=>nav.classList.toggle("scrolled",scrollY>10),{passive:true});
burger.addEventListener("click",()=>{const o=menu.classList.toggle("open");burger.setAttribute("aria-expanded",o)});
menu.addEventListener("click",e=>{if(e.target.tagName==="A"){menu.classList.remove("open");burger.setAttribute("aria-expanded",false)}});
const links = [...menu.querySelectorAll("a")];
const secObs = new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting) links.forEach(l=>l.classList.toggle("active",l.getAttribute("href")==="#"+e.target.id));
}),{rootMargin:"-45% 0px -50% 0px"});
document.querySelectorAll("main section[id]").forEach(s=>secObs.observe(s));

// Reveal cards once
const revObs = new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add("in");revObs.unobserve(e.target)}
}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>revObs.observe(el));

// Count-up stats
document.querySelectorAll("[data-count]").forEach(el=>{
  const end=+el.dataset.count, dec=+(el.dataset.dec||0), suf=el.dataset.suffix||"";
  if(matchMedia("(prefers-reduced-motion:reduce)").matches){el.textContent=end.toFixed(dec)+suf;return}
  const t0=performance.now();
  (function tick(t){const p=Math.min((t-t0)/1400,1);
    el.textContent=(end*(1-Math.pow(1-p,3))).toFixed(dec)+suf;
    if(p<1)requestAnimationFrame(tick)})(t0);
});