import './Projects.css';
import chargemeterImage from '../assets/chargemeter1.jpg';
import thirdeyeImage from '../assets/thirdeye1.jpg';
import eventbookingImage from '../assets/eventbooking1.jpg';
import promodoroImage from '../assets/promodoro.jpg';
import minigameImage from '../assets/minigame.png';
import gymsiteImage from '../assets/gymsite.jpg';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Ticket Booking System",
      description: "Full-stack web application for booking tickets with user authentication, payment integration, and real-time seat selection.",
      technologies: ["React", "Node.js", "MongoDB", "Express", "JWT"],
      githubUrl: "https://github.com/farhananoushadpp/ticket-booking-system",
      demoUrl: "https://ticket-booking-demo.vercel.app"
    },
    {
      id: 2,
      title: "ChargeMeter",
      description: "Utility-based application for tracking and managing electricity consumption with billing calculations and usage analytics.",
      technologies: ["React", "Express", "MongoDB", "Chart.js", "API Integration"],
      githubUrl: "https://github.com/farhananoushadpp/chargemeter",
      demoUrl: "https://chargemeter-demo.vercel.app"
    },
    {
      id: 3,
      title: "ThirdEye Studio",
      description: "Professional business website for ThirdEye Studio with modern design, responsive layout, and content management features.",
      technologies: ["React", "Next.js", "Tailwind CSS", "Strapi CMS", "Vercel"],
      githubUrl: "https://github.com/farhananoushadpp/thirdeye-studio",
      demoUrl: "https://thirdeyestudio.com"
    },
    {
      id: 4,
      title: "Fit Club",
      description: "Responsive fitness website with class scheduling, membership management, and trainer profiles for Fit Club gym.",
      technologies: ["React", "Node.js", "Express", "MySQL", "Bootstrap"],
      githubUrl: "https://github.com/farhananoushadpp/fit-club-gym",
      demoUrl: "https://fit-club-demo.vercel.app"
    },
    {
      id: 5,
      title: "Mini Game Arcade",
      description: "Interactive gaming platform featuring a Quiz Game and Rock-Paper-Scissors with score tracking and multiplayer functionality.",
      technologies: ["React", "Socket.io", "Node.js", "Express", "Game Logic"],
      githubUrl: "https://github.com/farhananoushadpp/mini-game-arcade",
      demoUrl: "https://game-arcade-demo.vercel.app"
    },
    {
      id: 6,
      title: "Pomodoro Timer",
      description: "Task manager application with Pomodoro timer modes, break reminders, and productivity tracking features.",
      technologies: ["React", "Redux", "LocalStorage", "CSS Animations", "Notifications"],
      githubUrl: "https://github.com/farhananoushadpp/pomodoro-timer",
      demoUrl: "https://pomodoro-timer-demo.vercel.app"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>My Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <div className="project-placeholder">
                  {project.title === "Ticket Booking System" ? (
                    <img src={eventbookingImage} alt={project.title} />
                  ) : project.title === "ChargeMeter" ? (
                    <img src={chargemeterImage} alt={project.title} />
                  ) : project.title === "ThirdEye Studio" ? (
                    <img src={thirdeyeImage} alt={project.title} />
                  ) : project.title === "Pomodoro Timer" ? (
                    <img src={promodoroImage} alt={project.title} />
                  ) : project.title === "Mini Game Arcade" ? (
                    <img src={minigameImage} alt={project.title} />
                  ) : project.title === "Fit Club" ? (
                    <img src={gymsiteImage} alt={project.title} />
                  ) : (
                    <img src={`/api/placeholder/350/200`} alt={project.title} />
                  )}
                </div>
              </div>
              <div className="project-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
