import "./Contact.css";

function Contact() {
  return (
    <section className="contact" id="contact" data-aos="fade-right">

      <h4>CONTACT</h4>

      <h2>Let's Work Together</h2>

      <p>
        If you have a project, internship opportunity, or just want to say
        hello, feel free to contact me.
      </p>


      <div className="contact-info">


        <a
          href="mailto:hsabr03333@gmail.com"
          className="card"
          data-aos="flip-up"
        >
          <h3>Email</h3>
        </a>



        <a
          href="https://github.com/hassan123355"
          target="_blank"
          rel="noopener noreferrer"
          className="card"
          data-aos="flip-up"
        >
          <h3>GitHub</h3>
        </a>



        <a
          href="https://www.linkedin.com/in/hassan-saber-0a288236a?utm_source=share_via&utm_content=profile&utm_medium=member_android"
          target="_blank"
          rel="noopener noreferrer"
          className="card"
          data-aos="flip-up"
        >
          <h3>LinkedIn</h3>
        </a>



        <a
          href="https://wa.me/201027902177"
          target="_blank"
          rel="noopener noreferrer"
          className="card"
          data-aos="flip-up"
        >
          <h3>WhatsApp</h3>
        </a>


      </div>


    </section>
  );
}

export default Contact;