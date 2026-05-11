function ProjectCard({ title, desc, onViewProject }) {
    return (
        <div className="card">
            <h3>{title}</h3>
            <p>{desc}</p>
            <button className="btn-secondary" onClick={onViewProject}>
                View Project
            </button>
        </div>
    );
}

export default ProjectCard;