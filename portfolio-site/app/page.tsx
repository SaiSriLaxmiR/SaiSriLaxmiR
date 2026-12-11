"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github, Mail, Sparkles } from "lucide-react";

const experience = [
  {
    role: "Student Assistant — Data Science",
    org: "ASU Enterprise Partners",
    dates: "Sep 2026 — Present",
    bullets: [
      "Building the Salesforce AI Insights platform, developing recommendation systems that combine donor interests, engagement, giving, events and screening signals to personalize account-level insights.",
      "Engineered behavioral and temporal features across 120K+ contacts and designed A/B experiments to measure recommendation relevance, engagement and downstream outcomes.",
    ],
  },
  {
    role: "Member of Technical Staff",
    org: "Assure HR Labs",
    dates: "Jun 2025 — May 2026",
    bullets: [
      "Built Scout, an AI recruiting agent that unifies candidate, interview and funnel data to surface pipeline risks and next-best actions with RAG-grounded recommendations and workflow integrations.",
      "Analyzed 45K+ candidate records across recruiting funnels and acquisition channels to identify conversion bottlenecks, contributing to an 18% reduction in advertising spend.",
      "Developed a dynamic long-term memory layer for agentic recruiting workflows with ingestion and retrieval components that update context from recruiter interactions and evolving intent.",
    ],
  },
  {
    role: "AI/ML Intern",
    org: "Assure HR Labs",
    dates: "May 2024 — Aug 2024",
    bullets: [
      "Built predictive ML pipelines over recruiting-funnel data using XGBoost and time-to-fill forecasting over hiring-cycle data for operational decision support.",
      "Developed automated evaluation pipelines for LLM-based agent workflows by analyzing execution traces, tool calls, intermediate outputs and task completion.",
      "Designed an Azure-based recruitment intelligence system combining structured candidate data, vector retrieval and LLM re-ranking, reducing manual screening effort by 80%.",
    ],
  },
  {
    role: "Research Intern",
    org: "Indian Institute of Technology Bombay",
    dates: "May 2023 — Aug 2023",
    bullets: [
      "Developed geospatial spatiotemporal models for satellite time-series reconstruction, reducing RMSE by 20%.",
      "Built reproducible preprocessing and evaluation pipelines for large geospatial datasets using Xarray and NetCDF.",
    ],
  },
];

const projects = [
  {
    name: "CloudScale",
    category: "ML",
    tags: ["Time Series", "Optimization", "AWS", "scikit-learn"],
    description: "ML-driven cloud capacity planning with 15-minute workload forecasting, uncertainty-aware provisioning and explicit cost–reliability trade-offs.",
    metric: "27% lower MAE vs naive • 15% lower simulated cost vs reactive • 61% less overprovisioning",
    href: "https://github.com/SaiSriLaxmiR/CloudScale",
  },
  {
    name: "Mobile GUI Agent",
    category: "Agents",
    tags: ["Multimodal AI", "GUI Agents", "Memory", "Evaluation"],
    description: "Perturbation-aware evaluation for multimodal Android agents, testing memory-based recovery under UI state resets and interface disruptions.",
    metric: "Task success • recovery rate • subgoal retention • action overhead",
    href: "https://github.com/SaiSriLaxmiR/Mobile-GUI-Agent",
  },
  {
    name: "Auri",
    category: "Agents",
    tags: ["Voice AI", "AWS", "Docker", "Evaluation"],
    description: "Distributed Voice AI benchmarking platform for configurable speech pipelines with latency, quality and failure diagnostics.",
    metric: "Designed to support up to 2,160 evaluation runs",
    href: "https://github.com/SaiSriLaxmiR/Auri",
  },
  {
    name: "Recruitment Intelligence",
    category: "NLP",
    tags: ["RAG", "FAISS", "FastAPI", "Azure OpenAI"],
    description: "Three-stage resume-to-job matching system combining deterministic filters, semantic retrieval and LLM re-ranking.",
    metric: "80% reduction in manual screening effort",
    href: "https://github.com/SaiSriLaxmiR/recruitment-intelligence",
  },
  {
    name: "Table-Guard",
    category: "NLP",
    tags: ["LangGraph", "LLM Evaluation", "Counterfactuals"],
    description: "Runtime hallucination detector for table-grounded LLM answers using counterfactual perturbation testing across parallel agents.",
    metric: "Reliability-focused LLM evaluation",
    href: "https://github.com/SaiSriLaxmiR/Table-Guard",
  },
  {
    name: "KG-VLM Remote Sensing",
    category: "Research",
    tags: ["VLM", "Knowledge Graphs", "Few-shot Learning"],
    description: "Dual-knowledge-graph integration for improving few-shot classification of remote-sensing imagery.",
    metric: "Multimodal + structured knowledge research",
    href: "https://github.com/SaiSriLaxmiR/kg-vlm-remote-sensing",
  },
];

const labs = [
  ["Dynamic Agentic RAG", "Multi-hop financial QA with token-efficient retrieval and cross-model evaluation.", "https://github.com/SaiSriLaxmiR/Multi-Research-Agent"],
  ["DocLensRAG", "Document-centered retrieval and grounded reasoning experiments.", "https://github.com/SaiSriLaxmiR/DocLensRAG"],
  ["Rewrite Feedback in RL", "Rewrite-based scalar reward modeling for RLHF experiments.", "https://github.com/SaiSriLaxmiR/Rewrite-Feedback-in-Reinforcement-Learning"],
  ["Text-to-Sign Conversion", "Text-to-Indian-Sign-Language conversion through animation.", "https://github.com/SaiSriLaxmiR/text_to_sign_conversion"],
  ["Business Intelligence Copilot", "AI-assisted analytics and decision-support experimentation.", "https://github.com/SaiSriLaxmiR/Business-Intelligence-Copilot"],
  ["Satellite SST Modeling", "Spatiotemporal reconstruction of satellite-derived sea-surface temperature.", "https://github.com/SaiSriLaxmiR/Spatiotemporal-Modeling-and-Interpolation-of-Satellite-Derived-Sea-Surface-Temperature"],
];

const skills = [
  ["Python", 16, 24, "Core language across ML, data, APIs and experimentation."],
  ["PyTorch", 33, 12, "Deep learning and multimodal modeling."],
  ["RAG", 72, 15, "Retrieval-grounded assistants and recommendation workflows."],
  ["Agentic AI", 87, 32, "Tool-using agents, memory, trace evaluation and recovery."],
  ["XGBoost", 13, 54, "Structured-data classification and risk modeling."],
  ["Time Series", 28, 74, "Forecasting, lag features and temporal validation."],
  ["SQL", 49, 86, "Analytics, data preparation and operational data systems."],
  ["FastAPI", 71, 77, "Serving ML and AI workflows through APIs."],
  ["Azure", 89, 64, "Enterprise AI and recruitment intelligence systems."],
  ["AWS", 54, 18, "Cloud evaluation and ML systems."],
];

function SemanticGraph() {
  const nodes = [
    [50, 49, "Applied AI", "core"],
    [26, 22, "NLP", "1"],
    [76, 22, "Agents", "2"],
    [21, 70, "Data", "3"],
    [79, 71, "Systems", "1"],
    [47, 12, "RAG", "2"],
    [50, 84, "Forecasting", "3"],
    [91, 47, "Evaluation", "1"],
  ] as const;
  const edges = [[50,49,26,22],[50,49,76,22],[50,49,21,70],[50,49,79,71],[26,22,47,12],[76,22,91,47],[21,70,50,84],[79,71,91,47]];
  return <div className="semantic-card">
    <div className="semantic-head"><b>semantic_map.ai</b><span>interactive profile graph</span></div>
    <div className="graph">
      {edges.map((e,i)=>{const [x1,y1,x2,y2]=e; const dx=x2-x1,dy=y2-y1,len=Math.sqrt(dx*dx+dy*dy),angle=Math.atan2(dy,dx)*180/Math.PI; return <span key={i} className="edge" style={{left:`${x1}%`,top:`${y1}%`,width:`${len}%`,transform:`rotate(${angle}deg)`}} />})}
      {nodes.map(([x,y,label,tone])=><motion.span key={label} className={`node ${tone==='core'?'core':''}`} data-tone={tone==='core'?undefined:tone} style={{left:`${x}%`,top:`${y}%`}} initial={{scale:.8,opacity:0}} animate={{scale:1,opacity:1}} transition={{delay:.08**x/10}}>{tabel}</motion.span>)}
    </div>
  </div>
}

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [activeSkill, setActiveSkill] = useState("Applied AI");
  const categories = ["All", "ML", "Agents", "NLP", "Research"];
  const filtered = useMemo(()=>filter === "All" ? projects : projects.filter(p=>p.category===filter), [filter]);
  const activeDesc = activeSkill === "Applied AI" ? "I connect modeling, retrieval, agents and data systems into measurable products." : skills.find(s=>s[0]===activeSkill)?.[3];

  return <main className="page">
    <nav className="nav"><div className="container nav-inner"><a className="brand" href="#top">Sai Sri Laxmi Ryakam</a><div className="nav-links"><a href="#experience">Experience</a><a href="#research">Research</a><a href="#projects">Projects</a><a href="#skills">Skills</a></div><div className="nav-cta"><a className="btn" href="https://github.com/SaiSriLaxmiR" target="_blank"><Github size={16}/> GitHub</a><a className="btn primary" href="mailto:saisrilaxmiryakam@gmail.com"><Mail size={16}/> Contact</a></div></div></nav>

    <section id="top" className="hero"><div className="container hero-grid"><div><span className="kicker"><span className="dot"/> Applied AI • NLP • Data Science</span><h1>Turning complex data into <span className="gradient-text">intelligent systems.</span></h1><p className="hero-copy">I build recommendation systems, retrieval-augmented AI, agent evaluation frameworks and predictive ML systems — from research prototypes to enterprise workflows.</p><div className="hero-actions"><a className="btn primary" href="#projects"><Sparkles size={16}/> Explore my work</a><a className="btn" href="https://github.com/SaiSriLaxmiR" target="_blank"><Github size={16}/> View GitHub</a></div><div className="hero-note">M.S. Artificial Intelligence Engineering, Arizona State University • B.Tech, IIT Bombay</div></div><SemanticGraph/></div></section>

    <div className="container stats"><div className="stat"><strong>120K+</strong><span>contacts modeled for recommendation and personalization</span></div><div className="stat"><strong>45K+</strong><span>candidate records analyzed across recruiting funnels</span></div><div className="stat"><strong>80%</strong><span>reduction in manual screening effort</span></div><div className="stat"><strong>39%</strong><span>improvement in multi-hop RAG experiments</span></div><div className="stat"><strong>20%</strong><span>RMSE reduction in satellite time-series modeling</span></div></div>

    <section id="experience" className="section"><div className="container"><div className="section-heading"><div><div className="eyebrow">Experience</div><h2>AI that ships into workflows.</h2></div><p className="section-sub">Recommendation, predictive modeling, recruiting intelligence, agent memory and data products across ASU Enterprise Partners, Assure HR Labs and IIT Bombay.</p></div><div className="timeline">{experience.map((e,i)=><motion.article key={e.role} className="exp-card" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay:i*.04}}><div className="exp-meta">{e.dates}</div><div><div className="exp-title">{e.role}</div><div className="exp-org">{e.org}</div><ul className="exp-bullets">{e.bullets.map(b=><li key={b}>{b}</li>)}</ul></div></motion.article>)}</div></div></section>

    <section id="research" className="section alt"><div className="container"><div className="section-heading"><div><div className="eyebrow">Research</div><h2>Robustness, retrieval and multimodal intelligence.</h2></div><p className="section-sub">My research focuses on signals that remain useful under perturbation — across language, retrieval, geospatial data and interactive agents.</p></div><div className="research-grid"><article className="research-card"><div className="eyebrow">Robust NLP</div><h3>Structural–Semantic Intervention Learning</h3><p>Code-mixed toxicity detection designed to reduce dependence on brittle lexical cues and improve counterfactual robustness.</p><div className="research-result"><div><strong>+21.7%</strong><span>counterfactual-family accuracy</span></div><div><strong>−17.2%</strong><span>structural sensitivity</span></div></div></article><article className="research-card"><div className="eyebrow">Agentic RAG</div><h3>Dynamic multi-hop retrieval</h3><p>Token-efficient retrieval architecture for financial queries with cross-model evaluation and controlled baselines.</p><div className="research-result"><div><strong>+39%</strong><span>vs baseline systems</span></div><div><strong>2%</strong><span>performance variance across LLMs</span></div></div></article><article className="research-card"><div className="eyebrow">Spatiotemporal ML</div><h3>Satellite time-series reconstruction</h3><p>Geospatial modeling and reproducible preprocessing for large environmental datasets using Xarray and NetCDF.</p><div className="research-result"><div><strong>−20%</strong><span>RMSE vs prior baseline</span></div></div></article></div></div></section>

    <section id="projects" className="section"><div className="container"><div className="section-heading"><div><div className="eyebrow">Selected projects</div><h2>Built across the AI stack.</h2></div><div className="filter-row">{categories.map(c=><button key={c} className={`filter ${filter===c?'active':''}`} onClick={()=>setFilter(c)}>{c}</button>)}</div></div><div className="projects">{filtered.map((p,i)=><motion.article key={p.name} className="project" layout initial={{opacity:0,scale:.98}} animate={{opacity:1,scale:1}} transition={{delay:i*.03}}><div className="project-top"><div><h3>{p.name}</h3><div className="tags">{p.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div></div><a className="project-link" href={p.href} target="_blank">GitHub <ArrowUpRight size={13} style={{display:'inline'}}/></a></div><p>{p.description}</p><div className="metric">{p.metric}</div></motion.article>)}</div></div></section>

    <section id="skills" className="section alt"><div className="container"><div className="section-heading"><div><div className="eyebrow">Skill graph</div><h2>From data to deployed intelligence.</h2></div><p className="section-sub">The portfolio is intentionally cross-functional: model development, retrieval, agent systems, cloud infrastructure and evaluation.</p></div><div className="skills-wrap"><div className="skills-copy"><h3>Technical toolkit</h3><div className="skill-groups"><div className="skill-group"><b>Programming & Data</b><div className="skill-list">{["Python","SQL","C/C++","Pandas","NumPy","PostgreSQL","Xarray"].map(x=><span className="skill" key={x}>{x}</span>)}</div></div><div className="skill-group"><b>AI / ML</b><div className="skill-list">{["PyTorch","scikit-learn","XGBoost","LLMs","RAG","Agentic AI","Time Series","Model Evaluation"].map(x=><span className="skill" key={x}>{x}</span>)}</div></div><div className="skill-group"><b>Systems & Cloud</b><div className="skill-list">{["Azure","AWS","GCP","Docker","FastAPI","Git","LangGraph","FAISS"].map(x=><span className="skill" key={x}>{x}</span>)}</div></div></div></div><div className="skill-map"><div className="skill-cloud"><div className="skill-orbit">Applied AI</div>{skills.map(([n,x,y])=><button key={n as string} className={`skill-chip ${activeSkill===n?'active':'g}`} style={{left:`${x}%`,top:`${y}%`}} onClick={()=>setActiveSkill(n as string)}>{n}</button>)}<div className="skill-caption"><b>{activeSkill}</b> — {activeDesc}</div></div></div></div></div></section>

    <section className="section"><div className="container"><div className="section-heading"><div><div className="eyebrow">More builds</div><h2>Experiments, systems and open-source work.</h2></div><p className="section-sub">A wider view of my GitHub work across NLP, agents, multimodal learning and AI tooling.</p></div><div className="lab-grid">{labs.map(([n,d,u])=><a className="lab-item" href={u} target="_blank" key={n}><b>{n} ↗</b><span>{d}</span></a>)}</div></div></section>

    <section className="contact"><div className="container"><div className="contact-card"><div><div className="eyebrow">Let’s build something useful</div><h2>Interested in applied AI, data science or intelligent product systems?</h2></div><div className="contact-actions"><a className="btn primary" href="mailto:saisrilaxmiryakam@gmail.com"><Mail size={16}/> Email me</a><a className="btn" href="https://github.com/SaiSriLaxmiR" target="_blank"><Github size={16}/> GitHub</a></div></div></div></section>

    <footer className="container footer"><span>© 2026 Sai Sri Laxmi Ryakam</span><span>Built with Next.js • Vercel-ready</span></footer>
  </main>;
}
