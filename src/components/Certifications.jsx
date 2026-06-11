function Certifications() {
  const certifications = [
    "Microsoft Azure Fundamentals",
    "AWS Cloud Practitioner",
    "Salesforce Trailblazer",
    "AI & Data Science Certifications"
  ];

  return (
    <section id="certifications" className="certifications" data-aos="fade-up">
      <h2>Certifications</h2>

      <div className="certifications-grid">
        {certifications.map((cert, index) => (
          <div key={index} className="cert-card" data-aos="zoom-in">
            {cert}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;