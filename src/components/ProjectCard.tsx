import { useState } from 'react';
import { media } from '../data/media';
import type { Project } from '../data/projects';
import { useText } from '../locales';
import { Photo } from './ui';

export function ProjectCard({ project }: { project: Project }) {
  const { realisations: text } = useText();
  const [current, setCurrent] = useState(0);
  const details = text.projects[project.id];
  const { specs } = text;

  const lines = [
    [specs.power, details.power],
    [specs.year, details.year],
    [project.inProgress ? specs.expectedOutput : specs.output, details.output],
    [specs.co2, details.co2],
    [specs.scope, details.scope],
  ];

  return (
    <article className="project">
      <figure className="project-photo">
        <Photo src={media.project(project.photos[current]).large} alt={`${project.name}, ${details.sector}`} />
        {project.inProgress && <span className="project-tag">{text.inProgress}</span>}
      </figure>
      <div className="project-thumbs" role="group" aria-label={text.photos}>
        {project.photos.map((photo, index) => (
          <button key={photo} type="button" aria-pressed={index === current} onClick={() => setCurrent(index)}>
            <Photo src={media.project(photo).small} alt={`${text.photo} ${index + 1}`} />
          </button>
        ))}
      </div>
      <div>
        <h3 className="project-name">{project.name}</h3>
        <p className="project-sector">{details.sector}</p>
        <p className="project-text">{details.text}</p>
        <dl className="project-specs">
          {lines.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </article>
  );
}
