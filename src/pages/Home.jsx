import Hero from "../components/Hero";

function Home() {
    return (
        <>
            <Hero />
            <section className="section home-overview">
                <h2>WELCOME TO MY PORTFOLIO</h2>
                <div className="overview-content">
                    <div className="overview-card">
                        <h3>About Me</h3>
                        <p>

                            Hi, I’m KUMMARI KAVYA SRI👋

                            A Computer Science student passionate about building impactful digital solutions.

                            I’m especially interested in Cloud Computing and Artificial Intelligence, and I enjoy creating modern, user-friendly web applications using technologies like React and AWS.

                            I love solving real-world problems through code, continuously learning new skills, and improving myself with every project I build.

                            My goal is to grow into a skilled software developer who creates efficient, scalable, and meaningful applications.
                        </p>
                    </div>
                    <div className="overview-card">
                        <h3>Skills & Expertise</h3>
                        <p>Cloud Platforms (AWS, Azure, GCP), Machine Learning, Web Development, Python, JavaScript, React, and DevOps practices.</p>
                    </div>
                    <div className="overview-card">
                        <h3>What I Do</h3>
                        <p>Building scalable cloud solutions, developing AI-powered applications, and creating user-friendly web experiences that make a difference.</p>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Home;