
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaDatabase
} from 'react-icons/fa';

function Skills() {
  const skills = [
    {
      icon: <FaHtml5 />,
      name: 'HTML5',
      description: 'Building structured and semantic web pages.'
    },
    {
      icon: <FaCss3Alt />,
      name: 'CSS3',
      description: 'Creating responsive and attractive designs.'
    },
    {
      icon: <FaJs />,
      name: 'JavaScript',
      description: 'Adding dynamic functionality to websites.'
    },
    {
      icon: <FaReact />,
      name: 'React JS',
      description: 'Building interactive user interfaces.'
    },
    {
      icon: <FaPython />,
      name: 'Python',
      description: 'Developing applications and backend logic.'
    },
    {
      icon: <FaDatabase />,
      name: 'Database',
      description: 'Working with database storage and queries.'
    }
  ];

  return (
    <section className="skills" id="skills">

      <h2 className="section-title">
        My <span>Skills</span>
      </h2>

      <div className="skills-container">

        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill.icon}

            <h3>{skill.name}</h3>

            <p>{skill.description}</p>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Skills;
