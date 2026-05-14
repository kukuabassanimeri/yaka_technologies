import "./Home.css";

const Home = () => {
  return (
    <>
      {/* Hero Section */}
      <section
        className="container position-relative"
        style={{ minHeight: "82vh" }}
      >
        <div
          className="row align-items-center hero-row"
          style={{ minHeight: "70vh" }}
        >
          {/* LEFT CONTENT */}
          <div className="col-lg-6">
            <h3
              className="hero-title"
              style={{
                fontSize: "3.5rem",
                fontWeight: "800",
                marginTop: "10px",
                color: "#000",
                lineHeight: "1.1",
                letterSpacing: "1px",
              }}
            >
              YAKA <span style={{ color: "#00c853" }}>TECHNOLOGIES</span>
            </h3>

            <p
              className="hero-subtitle"
              style={{
                fontSize: "1.4rem",
                fontWeight: "600",
                marginTop: "20px",
              }}
            >
              We Help You Get It Done
            </p>

            <p
              className="hero-description"
              style={{
                marginTop: "20px",
                fontSize: "1.05rem",
                lineHeight: "2",
                maxWidth: "520px",
              }}
            >
              Reliable And Affordable Digital Services Empowering Students, Job
              Seekers, Refugees, CBOs, NGOs, and Businesses In Kakuma.
            </p>
          </div>

          {/* RIGHT SERVICES ICONS */}
          <div className="col-lg-6">
            <div
              className="services-icons-container"
              style={{ position: "relative", width: "100%", height: "400px" }}
            >
              <div className="service-card one">
                🌐
                <span>Website</span>
              </div>

              <div className="service-card two">
                💼
                <span>Portfolio</span>
              </div>

              <div className="service-card three">
                📄
                <span>CV Writing</span>
              </div>

              <div className="service-card four">
                🎨
                <span>Graphic Design</span>
              </div>

              <div className="service-card five">
                📱
                <span>Mobile Apps</span>
              </div>

              <div className="service-card six">
                🧑‍💻
                <span>Job & Scholarship Applications</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wave Section */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
        className="wave"
        style={{ display: "block", marginTop: "-230px" }}
      >
        <path
          fill="#00c853"
          fillOpacity="1"
          d="M0,64L120,106.7C240,149,480,235,720,234.7C960,235,1200,149,1320,106.7L1440,64L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z"
        ></path>
      </svg>
    </>
  );
};

export default Home;
