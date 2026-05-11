function CertificateModal({ certificate, onClose }) {
    if (!certificate) return null;

    const handleDownloadCertificate = () => {
        if (certificate.downloadUrl) {
            window.open(certificate.downloadUrl, "_blank");
        } else {
            alert("Certificate file not available.");
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div
                className="modal-content certificate-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="modal-header">
                    <div className="cert-header-info">
                        <div className="cert-logo">
                            {certificate.logo}
                        </div>

                        <div>
                            <h2>{certificate.title}</h2>

                            <p className="cert-issuer">
                                Issued by {certificate.issuer}
                            </p>
                        </div>
                    </div>

                    <button
                        className="modal-close"
                        onClick={onClose}
                    >
                        ×
                    </button>
                </div>

                <div className="modal-body">
                    <div className="certificate-details">

                        <div className="cert-meta">
                            <div className="meta-item">
                                <span className="meta-label">
                                    Issue Date:
                                </span>

                                <span className="meta-value">
                                    {certificate.year}
                                </span>
                            </div>

                            <div className="meta-item">
                                <span className="meta-label">
                                    Certificate ID:
                                </span>

                                <span className="meta-value">
                                    {certificate.certificateId}
                                </span>
                            </div>

                            <div className="meta-item">
                                <span className="meta-label">
                                    Validity:
                                </span>

                                <span className="meta-value">
                                    {certificate.validity}
                                </span>
                            </div>
                        </div>

                        <div className="cert-description">
                            <h3>Certificate Overview</h3>

                            <p>{certificate.description}</p>
                        </div>

                        <div className="cert-skills">
                            <h3>Skills Validated</h3>

                            <div className="skills-tags">
                                {certificate.skills.map((skill, index) => (
                                    <span
                                        key={index}
                                        className="skill-tag"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="cert-verification">
                            <h3>Verification</h3>

                            <p>
                                Verify this certificate's authenticity:
                            </p>

                            <a
                                href={certificate.verificationLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary verification-link"
                            >
                                Verify Certificate
                            </a>
                        </div>

                        <div className="cert-download">
                            <h3>Download Certificate</h3>

                            <p>
                                Download a copy of this certificate:
                            </p>

                            <button
                                className="btn-secondary download-btn"
                                onClick={handleDownloadCertificate}
                            >
                                📥 Download Certificate
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default CertificateModal;