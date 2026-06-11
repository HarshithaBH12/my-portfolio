function Achievements() {
  const achievements = [
    {
      title: "🏆 First Place – Human Heart Rate Monitoring System",
      description:
        "Secured First Place in a college level project presentation competition for developing an IoT based Human Heart Rate Monitoring System focused on real time health monitoring."
    },

    {
      title: "🏆 KCST Project Selection",
      description:
        "Facial Recognition Driver License Verification System was selected for presentation at KCST, recognizing its application of Deep Learning and Computer Vision for identity verification."
    },

    {
      title: "🤝 Event Coordination & Management",
      description:
        "Managed event logistics, registrations and participant engagement during college fests, contributing to the successful execution of student activities and technical events."
    },

    {
      title: "🤝 NSS Community Service Volunteer",
      description:
        "Participated in NSS community service activities focused on social awareness, community engagement and volunteer driven initiatives."
    }
  ];

  return (
    <section
      id="achievements"
      className="achievements"
      data-aos="fade-up"
    >
      <h2>Achievements & Activities</h2>

      <div className="achievements-container">
        {achievements.map((item, index) => (
          <div
            key={index}
            className="achievement-card"
            data-aos="zoom-in"
          >
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;