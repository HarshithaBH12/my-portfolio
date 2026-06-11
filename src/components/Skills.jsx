function Skills() {
  const skillCategories = [
    {
      title: "Programming",
      skills: ["Python", "Java", "SQL"],
    },

    {
      title: "Data & Analytics",
      skills: [
        "Data Analytics",
        "Data Visualization",
        "Power BI",
        "Business Intelligence",
      ],
    },

    {
      title: "Artificial Intelligence",
      skills: [
        "Machine Learning",
        "Deep Learning",
        "Generative AI",
        "Prompt Engineering",
        "Computer Vision",
      ],
    },

    {
      title: "Tools & Technologies",
      skills: [
        "Git",
        "GitHub",
        "MySQL",
        "AWS",
        "N8N"
      ],
    },
  ];

  return (
   <section id="skills" className="skills">

  <div
    className="section-title"
    data-aos="fade-up"
  >
    

    <h2>
      Skills
    </h2>
  </div>

  <div className="skills-container">
    {skillCategories.map((category, index) => (
      <div
        key={index}
        className="skill-category"
        data-aos={
          index % 2 === 0
            ? "fade-right"
            : "fade-left"
        }
      >
        <h3>{category.title}</h3>

        <div className="skill-list">
          {category.skills.map((skill, skillIndex) => (
            <span
              key={skillIndex}
              className="skill-badge"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    ))}
  </div>
</section>
  );
}

export default Skills;