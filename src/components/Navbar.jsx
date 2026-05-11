function Navbar({ setActiveSection, activeSection }) {
    const handleNavClick = (section) => {
        setActiveSection(section);
    };

    return (
        <nav className="navbar">
            <h2>KUMMARI KAVYA SRI</h2>
            <div className="nav-links">
                <a
                    href="#"
                    className={activeSection === "home" ? "active" : ""}
                    onClick={(e) => { e.preventDefault(); handleNavClick("home"); }}
                >
                    Home
                </a>
                <a
                    href="#"
                    className={activeSection === "about" ? "active" : ""}
                    onClick={(e) => { e.preventDefault(); handleNavClick("about"); }}
                >
                    About
                </a>
                <a
                    href="#"
                    className={activeSection === "projects" ? "active" : ""}
                    onClick={(e) => { e.preventDefault(); handleNavClick("projects"); }}
                >
                    Projects
                </a>
                <a
                    href="#"
                    className={activeSection === "certifications" ? "active" : ""}
                    onClick={(e) => { e.preventDefault(); handleNavClick("certifications"); }}
                >
                    Certifications
                </a>
                <a
                    href="#"
                    className={activeSection === "achievements" ? "active" : ""}
                    onClick={(e) => { e.preventDefault(); handleNavClick("achievements"); }}
                >
                    Achievements
                </a>
            </div>
        </nav>
    );
}

export default Navbar;