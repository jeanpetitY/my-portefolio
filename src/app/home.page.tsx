import { type PageComponent, Link } from 'rasengan';
import Image from '@rasenganjs/image';
import AppShell from '@/components/AppShell';
import ResumeDownload from '@/components/ResumeDownload';

const experiences = [
  {
    period: '2026 - Present',
    organization: 'TIB and Leibniz University Hannover',
    role: 'PhD Researcher',
    text: 'Researching the neuro-symbolic organization of scientific knowledge through TSOTSA and TSOTSAGraph, while engineering TIB AIssistant, TIB MCP and other AI-supported scholarly infrastructure.',
    tags: ['Neuro-symbolic AI', 'TSOTSA', 'Scholarly agents'],
  },
  {
    period: 'Since 2025',
    organization: 'TSOTSA, Food Information Engineering',
    role: 'Research Engineer',
    text: 'Engineering a linked open food knowledge platform with semantic search, grounded assistance and multimodal data, and co-creating a provenance-aware graph with 994,965 RDF triples.',
    tags: ['Knowledge graphs', 'Food data', 'RAG'],
  },
  {
    period: 'Jan - Nov 2025',
    organization: 'SemTab at ISWC',
    role: 'SemTab 2025 Co-chair',
    text: 'Co-organized SemTab 2025, designed evaluation tasks and performance metrics for Secu-Table, contributed to system evaluation and co-authored the challenge report.',
    tags: ['Benchmark design', 'Evaluation', 'Community'],
  },
  {
    period: 'Jan 2024 - Dec 2025',
    organization: 'TIB, Software Engineering and HCI',
    role: 'Research Scholar',
    text: 'Built and evaluated an ORKG-based RAG prototype covering more than 1,000 foods across approximately 50 African countries and contributed a PDF-annotation workflow to the ORKG frontend.',
    tags: ['Software engineering', 'Multimodal search', 'ORKG'],
  },
  {
    period: '2024',
    organization: 'TSOTSA Team, SemTab at ISWC',
    role: 'AI Researcher - Challenge Winner',
    text: 'Co-designed a hybrid semantic table annotation system combining prompting, GPT-3 fine-tuning and symbolic rules, winning the Accuracy and STI vs LLMs tracks.',
    tags: ['Semantic tables', 'GPT models', 'Team research'],
  },
  {
    period: '2023',
    organization: 'NeurIPS LLM Efficiency Challenge',
    role: 'Challenge Participant',
    text: 'Worked on efficient fine-tuning of an open-source LLM under the challenge constraint of one day and one GPU, with HELM-based benchmark evaluation.',
    tags: ['Machine learning', 'LLM fine-tuning', 'HELM'],
  },
];

const skillGroups = [
  {
    number: '01',
    title: 'Frontend',
    summary: 'I build responsive web and mobile interfaces for research tools, data exploration and AI-assisted workflows.',
    skills: ['React', 'Next.js', 'Rasengan.js', 'React Native', 'Expo', 'TypeScript', 'JavaScript', 'HTML5', 'CSS & SCSS', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    number: '02',
    title: 'Backend',
    summary: 'I develop APIs and MCP services that connect models, data sources and user-facing applications.',
    skills: ['Python', 'FastAPI', 'Flask', 'Django', 'FastMCP & MCP', 'REST APIs', 'SQL', 'PostgreSQL', 'Docker', 'Kubernetes', 'AWS', 'Git', 'pytest & CI/CD'],
  },
  {
    number: '03',
    title: 'AI',
    summary: 'My work combines machine learning, language models, AI agents, structured knowledge and computer vision.',
    skills: ['Machine learning', 'Supervised learning', 'LLMs', 'RAG', 'AI agents', 'PyTorch', 'scikit-learn', 'Transformers', 'PEFT & SFT', 'LangChain', 'LangGraph', 'Knowledge graphs', 'RDF & SPARQL', 'Qdrant & Pinecone', 'Computer vision'],
  },
];

const Home: PageComponent = () => (
  <AppShell className="home-page">
    <section className="home-hero">
      <div className="hero-copy">
        <p className="eyebrow"><span className="live-dot" /> PhD researcher at TIB in Hannover</p>
        <h1 className="hero-title">
          <span>Hi, I&apos;m</span>
          <span className="generated-name-box"><span className="generated-name">Jean Petit BIKIM</span></span>
        </h1>
        <p className="hero-text">
          I research the neuro-symbolic organization of scientific knowledge through TSOTSA
          and TSOTSAGraph, while engineering TIB AIssistant, TIB MCP and other AI-supported
          scholarly tools.
        </p>
        <div className="hero-actions">
          <Link className="button button-primary" to="/projects">Explore my projects</Link>
          <Link className="button button-secondary" to="/publications">View publications</Link>
          <ResumeDownload className="button button-secondary button-resume" />
        </div>
      </div>

      <div className="hero-visual" aria-label="Portrait of Jean Petit BIKIM">
        <div className="portrait-frame">
          <div className="hero-portrait">
            <Image src="/pp.jpeg" alt="Jean Petit BIKIM" width={2560} height={1927} loading="eager" mode="blur" objectfit="cover" />
          </div>
          <span className="portrait-caption">Researcher and full-stack developer</span>
        </div>
      </div>
    </section>

    <section className="home-facts" aria-label="Profile highlights">
      <div><strong>PhD</strong><span>TIB and Leibniz University Hannover</span></div>
      <div><strong>06</strong><span>Selected research outputs</span></div>
      <div><strong>994K+</strong><span>RDF triples in TSOTSAGraph</span></div>
      <div><strong>02</strong><span>SemTab 2024 winning tracks</span></div>
    </section>

    <section className="practice-section section-shell">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Research &amp; engineering</p>
          <h2>Research topics<br />and <span>working software.</span></h2>
        </div>
        <p>
          My work sits between research and implementation: I study how people interact
          with knowledge, then turn those findings into tools researchers can actually use.
        </p>
      </div>
      <div className="practice-grid">
        <article><span>01</span><h3>Neuro-symbolic AI</h3><p>Using TSOTSA as a food-domain testbed for combining language models, knowledge graphs and multimodal data.</p></article>
        <article><span>02</span><h3>Research interfaces</h3><p>Engineering TIB AIssistant and human-centered interactions for scholarly discovery, analysis and knowledge reuse.</p></article>
        <article><span>03</span><h3>Knowledge systems</h3><p>Building TSOTSAGraph, TIB MCP, RAG pipelines and full-stack applications for research and open data.</p></article>
      </div>
    </section>

    <section className="skills-section" id="skills">
      <div className="section-shell">
        <div className="section-heading skills-heading">
          <div>
            <p className="eyebrow">Technical skills</p>
            <h2>Tools I use<br /><span>in my work.</span></h2>
          </div>
          <p>
            These are the main technologies I use across current research and software projects,
            from user interfaces and APIs to machine learning and infrastructure.
          </p>
        </div>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <div className="skill-card-heading"><span>{group.number}</span><h3>{group.title}</h3></div>
              <p>{group.summary}</p>
              <ul className="skill-list" aria-label={group.title + ' skills'}>
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="current-work-section">
      <div className="section-shell current-work-inner">
        <div className="compact-heading">
          <p className="eyebrow">Current projects</p>
          <h2>What I am working on.</h2>
        </div>
        <div className="work-list">
          <a href="https://tsotsa.org" target="_blank" rel="noopener noreferrer">
            <span>TIB, doctoral research platform</span><strong>TSOTSA</strong><p>A linked open food knowledge platform for research, semantic discovery and culturally grounded nutrition information.</p><small>Knowledge graphs, semantic search and grounded assistance</small>
          </a>
          <a href="https://gitlab.com/TIBHannover/orkg/tib-aissistant" target="_blank" rel="noopener noreferrer">
            <span>TIB, AI-supported research</span><strong>TIB AIssistant</strong><p>A platform of assistants for literature work, methodology, data analysis and scientific writing.</p><small>LLMs, agents and research workflows</small>
          </a>
          <a href="https://gitlab.com/TIBHannover/orkg/tib-aissistant/tib-mcp" target="_blank" rel="noopener noreferrer">
            <span>TIB, scholarly infrastructure</span><strong>TIB MCP</strong><p>MCP-compatible access to scholarly tools and research data services.</p><small>MCP tools and service integrations</small>
          </a>
          <a href="https://doi.org/10.5281/zenodo.20400373" target="_blank" rel="noopener noreferrer">
            <span>Open food knowledge, version 2.1.0</span><strong>TSOTSAGraph</strong><p>A provenance-aware food knowledge graph containing 994,965 RDF triples and 1,834 food resources.</p><small>RDF, provenance and semantic alignment</small>
          </a>
        </div>
        <Link className="text-link" to="/projects">See all projects</Link>
      </div>
    </section>

    <section className="profile-section section-shell">
      <div className="compact-heading">
        <p className="eyebrow">Profile</p>
        <h2>Research and<br /><span>engineering.</span></h2>
      </div>
      <div className="profile-grid">
        <article><span>Doctoral research</span><h3>Neuro-Symbolic Organization of Scientific Knowledge</h3><p>Research at TIB using TSOTSA and TSOTSAGraph as a food-domain testbed, under the supervision of Prof. Dr. Sören Auer and Dr. Azanzi Jiomekong.</p></article>
        <article><span>Background</span><h3>Information Systems &amp; Software Engineering</h3><p>Master and Bachelor in Computer Science at the University of Yaoundé 1.</p></article>
        <article><span>Technical practice</span><h3>Frontend, backend and AI</h3><p>I work across user interfaces, APIs, AI pipelines, knowledge systems and cloud infrastructure.</p></article>
      </div>
    </section>

    <section className="experience-section">
      <div className="experience-inner section-shell">
        <div className="section-heading experience-heading">
          <div><p className="eyebrow">Experience</p><h2>Research, engineering<br />and <span>delivery.</span></h2></div>
          <p>My experience connects peer-reviewed research, full-stack engineering, open data and international benchmark organization.</p>
        </div>
        <div className="experience-list">
          {experiences.map((experience, index) => (
            <article className="experience-item" key={experience.role + experience.organization}>
              <div className="experience-period"><span>{String(index + 1).padStart(2, '0')}</span><strong>{experience.period}</strong></div>
              <div className="experience-title"><span>{experience.organization}</span><h3>{experience.role}</h3></div>
              <div className="experience-description"><p>{experience.text}</p><div>{experience.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="recognition-section section-shell">
      <div className="section-heading recognition-heading">
        <div><p className="eyebrow">Awards</p><h2>IBM Research Award<br /><span>at ISWC 2024.</span></h2></div>
        <p>Recognized for the TSOTSA Team&apos;s top-performing systems in both the Accuracy and STI vs LLMs tracks of SemTab 2024.</p>
      </div>
      <div className="award-grid">
        <figure><img src="/accuracyTrack.png" alt="IBM Research Award -- SemTab Accuracy track" /><figcaption><strong>Accuracy Track</strong><span>Top-performing system</span></figcaption></figure>
        <figure><img src="/aSTI vs LLMs track.png" alt="IBM Research Award -- SemTab STI versus LLMs track" /><figcaption><strong>STI vs LLMs Track</strong><span>Top-performing system</span></figcaption></figure>
      </div>
    </section>

    <section className="language-section">
      <div className="language-inner section-shell">
        <div className="compact-heading">
          <p className="eyebrow">Languages</p>
          <h2>Languages I<br /><span>work in.</span></h2>
        </div>
        <div className="language-list">
          <article><span>01</span><div><h3>French</h3><p>Native</p></div></article>
          <article><span>02</span><div><h3>English</h3><p>Fluent</p></div></article>
        </div>
      </div>
    </section>

  </AppShell>
);

Home.path = '/';
Home.metadata = {
  title: 'Jean Petit BIKIM - AI Research Engineer',
  description: 'Portfolio of Jean Petit BIKIM, PhD researcher building TSOTSA, TSOTSAGraph, TIB AIssistant, TIB MCP and neuro-symbolic AI systems.',
};

export default Home;
