import "./About.css";

function About() {

  return (

    <section className="about" id="about" data-aos="fade-up">

      <div className="about-content">

        <h2>
          About <span>Me</span>
        </h2>


        <p>
          I'm Eng Hassan Saber , a Cyber Security student and Web Developer.
          I enjoy building secure, modern and interactive applications.
          My passion is combining programming with cybersecurity to create
          useful and safe digital solutions.
        </p>


        <p>
          I have experience with Python, React, Flask, Database systems,
          and security concepts like hashing, password protection and
          vulnerability analysis.
        </p>


        <div className="about-info">


          <div>
            <h3>Education</h3>
            <span>
              Cyber Security Student
            </span>
          </div>


          <div>
            <h3>Focus</h3>
            <span>
              Web Development & Security
            </span>
          </div>


          <div>
            <h3>Goal</h3>
            <span>
              Building Secure Technologies
            </span>
          </div>


        </div>


      </div>

    </section>

  );

}

export default About;