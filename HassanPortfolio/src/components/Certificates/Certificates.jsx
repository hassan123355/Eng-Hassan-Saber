import "./Certificates.css";

function Certificates() {
  return (
    <section className="certificates" id="certificates">

      <h2>
        My <span>Certificates</span>
      </h2>

      <div className="certificates-container">

        <div className="certificate-card">
          <h3>Cyber Security</h3>
          <p>ITI</p>
        </div>

        <div className="certificate-card">
          <h3>Machine Learning</h3>
          <p>Python Training</p>
        </div>

        <div className="certificate-card">
          <h3>React Development</h3>
          <p>Portfolio Project</p>
        </div>

      </div>

    </section>
  );
}

export default Certificates;