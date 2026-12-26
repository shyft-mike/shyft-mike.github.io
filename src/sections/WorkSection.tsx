import { useState } from 'react';
import { ProjectCard } from '../components/ProjectCard';
import { PortfolioButton, SectionHeading } from '../components/ui';
import { projectCategories, projects } from '../data';

const filters = ['All', ...projectCategories] as const;
type ProjectFilter = (typeof filters)[number];

export function WorkSection() {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const visibleProjects =
    filter === 'All'
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section id="work">
      <SectionHeading
        title="Selected work"
        description="A few of the engineering challenges I’ve helped solve."
      />
      <div className="filter-row" aria-label="Filter case studies">
        {filters.map((item) => (
          <PortfolioButton
            key={item}
            className={`filter ${item === filter ? 'selected' : ''}`}
            variant="window"
            aria-pressed={item === filter}
            onClick={() => setFilter(item)}
          >
            {item}
          </PortfolioButton>
        ))}
      </div>
      <div className="projects-grid">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
