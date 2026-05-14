const Portfolio = () => {
  const projects = [
    {
      id: 1,

      title: "Personal Portfolio Website",

      image: "/me.jpeg",

      description:
        "A modern and responsive portfolio website designed to showcase my skills, projects, and professional experience",

      link: "https://abassy.vercel.app/",
    },

    {
      id: 2,

      title: "Business Website Design",

      image: "/chatisha_kca.png",

      description:
        "A professional business website developed with responsive design, modern layouts, and optimized user experience for clients.",

      link: "https://abassy.vercel.app/",
    },

    {
      id: 3,

      title: "Business Website Design",

      image: "/me.jpeg",

      description:
        "A professional business website developed with responsive design, modern layouts, and optimized user experience for clients.",

      link: "https://abassy.vercel.app/",
    },
  ];

  return (
    <>
      <section className="container py-5">
        {/* HEADING */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">
            Our <span className="text-success">Portfolio</span>
          </h1>

          <p className="mt-3">
            Some of the projects and digital solutions we have worked on.
          </p>
        </div>

        {/* PROJECTS */}
        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-lg-4" key={project.id}>
              <div className="card about-card border-0 shadow-sm rounded-4 h-100 overflow-hidden">
                {/* PROJECT IMAGE */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="img-fluid w-100"
                  style={{
                    objectFit: "cover",
                    height: "250px",
                    objectPosition: "top",
                  }}
                />

                {/* PROJECT CONTENT */}
                <div className="card-body p-4 text-center">
                  <h4 className="fw-bold">{project.title}</h4>

                  <p className="mt-3 lh-lg fs-6">{project.description}</p>

                  <div className="mt-4">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-success rounded px-4 w-100"
                    >
                      Live Preview
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Portfolio;
