import { type PageComponent } from 'rasengan';
import AppShell from '@/components/AppShell';

const projects = [
  {
    number: '01',
    type: 'AI-supported research',
    title: 'TIB AIssistant',
    text: 'I engineer a platform that supports researchers with literature work, methodology, data analysis and scientific writing.',
    tags: ['LLMs', 'Agents', 'Research workflows'],
    href: 'https://gitlab.com/TIBHannover/orkg/tib-aissistant',
  },
  {
    number: '02',
    type: 'Scholarly infrastructure',
    title: 'TIB MCP',
    text: 'I build tools for a Model Context Protocol server that connects scholarly services and research data to compatible assistants.',
    tags: ['MCP', 'FastMCP', 'Scholarly tools'],
    href: 'https://gitlab.com/TIBHannover/orkg/tib-aissistant/tib-mcp',
  },
  {
    number: '03',
    type: 'Food information engineering',
    title: 'TSOTSA',
    text: 'I engineer a linked open food knowledge platform for research, semantic discovery and culturally grounded nutrition information.',
    tags: ['Neuro-symbolic AI', 'Semantic search', 'Knowledge graphs'],
    href: 'https://tsotsa.org',
  },
  {
    number: '04',
    type: 'Open research dataset',
    title: 'TSOTSAGraph',
    text: 'I co-created this provenance-aware open food knowledge graph with 994,965 RDF triples, 59,834 named individuals and 1,834 food resources.',
    tags: ['RDF', 'Provenance', 'Semantic alignment'],
    href: 'https://doi.org/10.5281/zenodo.20400373',
  },
  {
    number: '05',
    type: 'Computer vision & RAG',
    title: 'Semantic Food AI',
    text: 'I built this Python pipeline for food-image classification, USDA and ORKG enrichment, semantic retrieval and nutrient inference.',
    tags: ['PyTorch', 'Transformers', 'Knowledge graphs'],
    href: 'https://github.com/jeanpetitY/semantic-image-annotation',
  },
  {
    number: '06',
    type: 'Full-stack AI product',
    title: 'OralEval',
    text: 'I worked on an oral-exam simulator with a Next.js and TypeScript interface and a tested FastAPI and LangGraph backend.',
    tags: ['Next.js', 'FastAPI', 'LangGraph'],
    href: 'https://github.com/jeanpetitY/Backend-hackathon-l3s',
  },
];

const Projects: PageComponent = () => (
  <AppShell className="inner-page projects-page">
    <header className="inner-hero section-shell">
      <div>
        <p className="eyebrow">Six selected projects</p>
        <h1>Research<br /><span>in practice.</span></h1>
      </div>
      <div className="inner-hero-copy">
        <p>This selection shows the research software, data and AI systems I have built or helped develop.</p>
        <span>Frontend, backend, AI and scholarly infrastructure</span>
      </div>
    </header>

    <section className="project-grid section-shell" aria-label="Selected projects">
      {projects.map((project) => (
        <a className="project-card" href={project.href} target="_blank" rel="noopener noreferrer" key={project.title}>
          <div className="project-card-top"><span>{project.number}</span><small>{project.type}</small></div>
          <div className="project-card-body"><h2>{project.title}</h2><p>{project.text}</p></div>
          <div className="project-card-footer"><div>{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><strong>View project</strong></div>
        </a>
      ))}
    </section>
  </AppShell>
);

Projects.path = '/projects';
Projects.metadata = {
  title: 'Projects - Jean Petit BIKIM',
  description: 'TSOTSA, TSOTSAGraph, TIB AIssistant, TIB MCP and selected AI research projects by Jean Petit BIKIM.',
};

export default Projects;
