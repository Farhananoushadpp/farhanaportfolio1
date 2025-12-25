import './Skills.css';

const Skills = () => {
  const skills = [
    {
      category: "Programming & Web Development",
      items: ["C", "JavaScript (ES5–ES6+)", "MERN Stack", "HTML5", "CSS3"]
    },
    {
      category: "Databases",
      items: ["MongoDB", "MySQL"]
    },
    {
      category: "Tools & Platforms",
      items: ["Git & GitHub", "Docker (Basics)", "Vite", "Windows & Linux"]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Technical Skills</h2>
        <div className="skills-grid">
          {skills.map((category, index) => (
            <div key={index} className="skill-category">
              <h3>{category.category}</h3>
              <div className="skills-list">
                {category.items.map((skill, skillIndex) => (
                  <span key={skillIndex} className="skill-item"><span>{skill}</span></span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
