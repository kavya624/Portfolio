import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";

function Projects() {
    const [selectedProject, setSelectedProject] = useState(null);

    const projects = [
        {
            id: 1,
            title: "Tale App",
            desc: "Built using AWS",
            fullDescription: "Tale App is a storytelling platform that enables users to create and share stories and listen to stories.",
            technologies: ["html", "javascript", "css", "python", "Flask", "Django", "SQl"],
            features: [" Tale App is a storytelling platform you developed, allowing users to create, share, and listen to digital stories"],
            githubLink: "https://github.com/kavya624",
            liveLink: "https://cloud-app-demo.com"
        },
        {
            id: 2,
            title: "AI Model",
            desc: "Machine Learning project",
            fullDescription: "An advanced machine learning model for predictive analytics using deep learning techniques. Implements neural networks for classification and regression tasks with high accuracy.",
            technologies: ["Python", "TensorFlow", "Pandas", "Scikit-learn", "Jupyter"],
            features: ["Deep learning algorithms", "Data preprocessing", "Model training", "Performance evaluation"],
            githubLink: "https://github.com/kavya624",
            liveLink: null
        }
    ];

    const handleViewProject = (project) => {
        setSelectedProject(project);
    };

    const handleCloseModal = () => {
        setSelectedProject(null);
    };

    return (
        <section id="projects" className="section">
            <h2>Projects</h2>
            <div className="projects">
                {projects.map((project) => (
                    <ProjectCard
                        key={project.id}
                        title={project.title}
                        desc={project.desc}
                        onViewProject={() => handleViewProject(project)}
                    />
                ))}
            </div>
            {selectedProject && (
                <ProjectModal
                    project={selectedProject}
                    onClose={handleCloseModal}
                />
            )}
        </section>
    );
}

export default Projects;