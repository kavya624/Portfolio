function Hero() {
    const handleDownloadCV = () => {
        // Check if file exists before attempting download
        fetch('/Kavya_Sri_Resume(2p).pdf')
            .then(response => {
                if (response.ok) {
                    // File exists, proceed with download
                    const link = document.createElement('a');
                    link.href = '/Kavya_Sri_Resume(2p).pdf';
                    link.download = 'Kavya_Sri_Resume.pdf'; // Clean download name without parentheses
                    link.target = '_blank';
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                } else {
                    // File doesn't exist, show alert
                    alert('Resume file not found. Please ensure Kavya_Sri_Resume(2p).pdf is in the public folder.');
                }
            })
            .catch(error => {
                // Error occurred, show alert
                alert('Resume file not found. Please ensure Kavya_Sri_Resume(2p).pdf is in the public folder.');
                console.error('Error downloading CV:', error);
            });
    };

    return (
        <section className="hero" id="home">
            <h1>Hello, I'm <span>Kavya Sri</span> 👋</h1>
            <p>Cloud & AI Enthusiast</p>
            <div className="hero-buttons">
                <button>View Work</button>
                <button className="btn-secondary" onClick={handleDownloadCV}>
                    Download CV
                </button>
            </div>
            <div className="hero-social">
                <a
                    href="https://www.linkedin.com/in/kavya-sri-330198348"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link linkedin"
                    aria-label="LinkedIn Profile"
                >
                    💼 LinkedIn
                </a>
                <a
                    href="https://github.com/kavya624"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link github"
                    aria-label="GitHub Profile"
                >
                    💻 GitHub
                </a>
            </div>
        </section>
    );
}

export default Hero;