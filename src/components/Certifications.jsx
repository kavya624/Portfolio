import { useState } from "react";
import CertificateModal from "./CertificateModal";

function Certifications() {
    const [selectedCertificate, setSelectedCertificate] = useState(null);

    const certs = [
        {
            id: 1,
            title: "AWS Academy Graduate - Cloud Foundations",
            issuer: "Amazon Web Services",
            year: "2026",
            description: "AWS Cloud Foundations certification.",
            skills: ["AWS", "Cloud", "Security"],
            certificateId: "AWS-FOUNDATIONS-2026",
            verificationLink: "https://www.credly.com/go/B2sUxL8c",
            validity: "Valid",
            logo: "AWS",
            downloadUrl: "/certificates/aws.pdf"
        },

        {
            id: 2,
            title: "Salesforce Certified Agentforce Specialist",
            issuer: "Salesforce",
            year: "2025",
            description: "Salesforce CRM certification.",
            skills: ["Salesforce", "CRM", "Automation"],
            certificateId: "7326694",
            verificationLink: "https://sforce.co/verifycerts",
            validity: "Valid",
            logo: "Salesforce",
            downloadUrl: "/certificates/salesforce.pdf"
        },

        {
            id: 3,
            title: "Oracle AI Vector Search Certified Professional",
            issuer: "Oracle",
            year: "2025",
            description: "Oracle AI Vector Search certification.",
            skills: ["Oracle AI", "Vector Search"],
            certificateId: "102117642DB23AIOCP",
            verificationLink: "https://education.oracle.com",
            validity: "Valid",
            logo: "Oracle",
            downloadUrl: "/certificates/oracle.pdf"
        }
    ];

    const handleViewCertificate = (certificate) => {
        setSelectedCertificate(certificate);
    };

    const handleCloseModal = () => {
        setSelectedCertificate(null);
    };

    return (
        <section id="certifications" className="section">
            <h2>Certifications</h2>

            <div className="certifications">
                {certs.map((cert) => (
                    <div key={cert.id} className="cert-card">
                        <h4>{cert.title}</h4>

                        <p>
                            <strong>Issuer:</strong> {cert.issuer}
                        </p>

                        <p>
                            <strong>Year:</strong> {cert.year}
                        </p>

                        <button
                            className="btn-outline"
                            onClick={() => handleViewCertificate(cert)}
                        >
                            View Certificate
                        </button>
                    </div>
                ))}
            </div>

            {selectedCertificate && (
                <CertificateModal
                    certificate={selectedCertificate}
                    onClose={handleCloseModal}
                />
            )}
        </section>
    );
}

export default Certifications;