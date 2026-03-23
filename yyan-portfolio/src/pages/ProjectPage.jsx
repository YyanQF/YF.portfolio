import { useParams } from "react-router-dom";
import projects from "../data/projects";

const ProjectPage = () => {
  const { id } = useParams();
  const project = projects.find(p => p.id === id);

  if (!project) return <h1>Project not found</h1>;

  return (
    <div className="project-container">

      {/* SECTION 1 */}
      <section className="snap-section">
        <h1>{project.title}</h1>
        <p>{project.description}</p>
      </section>

      {/* SECTION 2 */}
      <section className="snap-section">
        <h2>Dev Logs</h2>
        {project.devLogs.map((log, i) => (
          <div key={i} className="devlog-card">{log}</div>
        ))}
      </section>

    </div>
  );
};

export default ProjectPage;