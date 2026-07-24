import "./Skills.css";

function Skills() {

  const skills = [
    "Cyber Security",
    "Python",
    "React JS",
    "JavaScript",
    "Flask",
    "SQL Database",
    "Linux",
    "Machine Learning"
  ];


  return (

<section className="skills" id="skills" data-aos="fade-left">



      <h2>
        My <span>Skills</span>
      </h2>


      <div className="skills-container">

        {
          skills.map((skill, index)=>(

            <div
  className="skill-card"
  key={skill}
  data-aos="flip-left"
>

              <h3>
                {skill}
              </h3>

              <p>
                Experience in building projects and solving real-world problems.
              </p>

            </div>

          ))
        }


      </div>


    </section>

  );

}


export default Skills;