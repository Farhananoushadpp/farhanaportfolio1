import profileImage from '../assets/heroprofile.jpg';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              I am a passionate Junior MERN Stack Developer with over one year of experience building full-stack web applications. 
              I enjoy creating user-friendly interfaces, implementing clean and efficient code, and learning new technologies. 
              Alongside development, I share my knowledge through teaching and content creation, aiming to help others understand 
              software development concepts from beginner to advanced levels.
            </p>
            <p>
              My journey in web development combines technical expertise with a passion for education. I believe in writing 
              code that not only works but is also maintainable and scalable. When I'm not coding, you'll find me creating 
              educational content or helping fellow developers on their learning journey.
            </p>
            <div className="about-highlights">
              <div className="highlight">
                <h3>1+ Year</h3>
                <p>Development Experience</p>
              </div>
              <div className="highlight">
                <h3>MCA & BCA</h3>
                <p>Computer Applications</p>
              </div>
              <div className="highlight">
                <h3>UAE Based</h3>
                <p>Available for Projects</p>
              </div>
            </div>
          </div>
          <div className="about-image">
            <div className="image-placeholder">
              <img src={profileImage} alt="Farhana P Professional" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
