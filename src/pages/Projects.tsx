import SectionWrapper from '../components/SectionWrapper';
import ProjectCard from '../components/ProjectCard';
import { PROJECTS } from '../constants';

export default function Projects() {
  return (
    <div className="pt-24 pb-12">
      <SectionWrapper>
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-neutral-900 dark:text-white mb-4">
            My Projects
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto text-lg">
            A collection of my recent work, ranging from web applications to creative digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div key={project.id}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
