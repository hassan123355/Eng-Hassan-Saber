import "./Hero.css";

function Hero() {
  return (
    <section 
className="hero" 
id="home"
data-aos="fade-up"
>
      <div className="hero-container">
        
        <div className="left" data-aos="fade-right">
  <p className="typing">
    Cyber Security Student
  </p>

  <div className="line"></div>

  <button>Download CV</button>
</div>

        <div className="center" data-aos="zoom-in">
          <img src="/me.jpg" alt="Hassan" />

          <h1>Eng-Hassan Saber</h1>
        </div>

      </div>
    </section>
  );
}

export default Hero;