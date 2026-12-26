import { BookOpen, Printer } from 'lucide-react';
import { Panel, PortfolioButton, SectionHeading, Tags } from '../components/ui';
import { experience } from '../data';

export function ExperienceSection() {
  return (
    <section id="experience">
      <SectionHeading
        title="Experience"
        description="From application development to hands-on engineering and architecture."
        action={
          <PortfolioButton
            className="print"
            variant="ghost"
            onClick={() => window.print()}
          >
            <Printer size={17} /> Print career summary
          </PortfolioButton>
        }
      />
      <Panel className="timeline-panel">
        {experience.map((job) => (
          <article className="timeline-item" key={job.company}>
            <div className="timeline-marker">
              <span />
            </div>
            <div className="timeline-date">{job.years}</div>
            <div className="timeline-content">
              <h3>{job.company}</h3>
              <div className="role">{job.role}</div>
              <p>{job.summary}</p>
              <Tags items={job.skills} />
            </div>
          </article>
        ))}
        <div className="education">
          <BookOpen size={21} />
          <div>
            <h3>University of North Florida</h3>
            <p>B.S. in Information Science</p>
          </div>
        </div>
      </Panel>
    </section>
  );
}
