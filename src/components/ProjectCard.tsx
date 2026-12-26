import { Card } from '@bruceblay/materia-ui';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { portfolioIcons, type Project } from '../data';
import { PortfolioButton, Tags } from './ui';

export function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const Icon = portfolioIcons[project.icon];
  const detailId = `detail-${project.id}`;

  return (
    <Card className={`panel project-card ${open ? 'expanded' : ''}`}>
      <div className="project-top">
        <span className="project-symbol">
          <Icon size={23} />
        </span>
        <span className="meta">
          {project.company} · {project.category}
        </span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="project-metric">
        <strong>{project.metric}</strong>
        <span>{project.metricLabel}</span>
      </div>
      <Tags items={project.tags} />
      <PortfolioButton
        className="detail-button"
        variant="ghost"
        aria-expanded={open}
        aria-controls={detailId}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Hide details' : 'View case study'}{' '}
        {open ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
      </PortfolioButton>
      {open && (
        <ul id={detailId} className="project-detail">
          {project.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      )}
    </Card>
  );
}
