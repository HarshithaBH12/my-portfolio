import introVideo from "../assets/Video.mp4";

function Hero() {
  return (
    <section className="hero-video-section">

 <video
  className="hero-bg-video"
  
  controls 
  playsInline
  preload="auto"
   onEnded={() => {
    document
      .getElementById("about")
      ?.scrollIntoView({
        behavior: "smooth",
      });
  }}
>
  <source src={introVideo} type="video/mp4" />
</video>

      <div className="hero-overlay">

        <h1>Hi, I'm</h1>

        <h2 className="hero-name">
          HARSHITHA B H
        </h2>

        <h3>
          Software Engineer | Data Analyst | Artificial Intelligence
        </h3>

        <p>
          Transforming Data into Intelligence,
          Intelligence into Impact.
        </p>

        <div className="hero-buttons">

          <a href="#projects">
            <button>View Projects</button>
          </a>

          <a href="#connect">
            <button>Connect</button>
          </a>

        </div>

      </div>

    </section>
  );
}

export default Hero;