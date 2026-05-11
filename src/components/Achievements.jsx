function Achievements() {
    const achievements = [
        { title: "Hackathon Winner", description: "Won first place in AI Innovation Hackathon 2024", year: "2024" },
        { title: "Open Source Contributor", description: "Contributed to 10+ open source projects on GitHub", year: "2023-2024" },
        { title: "Student Leader", description: "Led the Computer Science Society at university", year: "2023" },
        { title: "Research Publication", description: "Published paper on Cloud Computing in IEEE conference", year: "2023" }
    ];

    return (
        <section id="achievements" className="section">
            <h2>Achievements</h2>
            <div className="achievements">
                {achievements.map((ach, index) => (
                    <div key={index} className="achievement">
                        <h4>{ach.title}</h4>
                        <p>{ach.description}</p>
                        <p>{ach.year}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Achievements;