import "./Statistics.css";

function Statistics() {
  return (
    <section className="statistics" id="statistics">

      <div className="stat-card" data-aos="fade-up">
        <h2>4+</h2>
        <p>Projects Completed</p>
      </div>

      <div className="stat-card" data-aos="fade-up" data-aos-delay="100">
        <h2>Cyber</h2>
        <p>Security Student</p>
      </div>

      <div className="stat-card" data-aos="fade-up" data-aos-delay="200">
        <h2>React</h2>
        <p>Developer</p>
      </div>

      <div className="stat-card" data-aos="fade-up" data-aos-delay="300">
        <h2>ML</h2>
        <p>Machine Learning Learner</p>
      </div>

    </section>
  );
}

export default Statistics;