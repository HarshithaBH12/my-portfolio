function Projects() {
  const projects = [
    {
      title: "UrbanPulse AI",
      description:
        "Built a city-scale digital twin platform integrating traffic, weather, pollution, energy and event datasets. Developed predictive analytics models and interactive dashboards to support real-time urban planning, trend forecasting and data-driven decision making.",
    },

    {
      title: "AI Cyber Threat Detection System",
      description:
        "Developed an AI-powered cybersecurity solution using LLMs, RAG and Prompt Engineering. Automated threat analysis, risk classification and response generation to improve cybersecurity monitoring and incident assessment.",
    },

    {
      title: "Facial Recognition Driver License Verification System",
      description:
        "Built a Deep Learning and Computer Vision based identity verification system for driver license authentication. Implemented facial recognition for secure user verification and fraud prevention. Selected for presentation at KCST for its technical innovation.",
    },

    {
      title: "Human Heart Rate Monitoring System",
      description:
        "Designed an IoT-based Human Heart Rate Monitoring System for real-time health tracking and pulse analysis. Developed a monitoring interface to provide continuous insights and secured First Place in a project presentation competition.",
    },
  ];

  return (
    <section id="projects" className="projects">

      <div
        className="section-title"
        data-aos="fade-up"
      >
        

        <h2>
          Projects
        </h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div
            key={index}
            className="project-card"
            data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
          >
            <h3>{project.title}</h3>

            <p>{project.description}</p>

           
          </div>
        ))}
      </div>

    </section>
  );
}

export default Projects;
