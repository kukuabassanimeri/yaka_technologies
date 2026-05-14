import "./Services.css";

const Services = () => {
  const services = [
    {
      icon: "🌐",
      title: "Website Development",
      desc: "We build fast, responsive, and scalable websites tailored to your needs.",
    },
    {
      icon: "🎨",
      title: "Website Design",
      desc: "Modern, clean, and user-friendly designs that enhance user experience.",
    },
    {
      icon: "🧠",
      title: "UI/UX Design",
      desc: "We craft intuitive interfaces focused on usability and conversion.",
    },
    {
      icon: "🖼️",
      title: "Branding & Graphic Design",
      desc: "Professional logos, brand identity, posters, flyers, cards and creative visuals.",
    },
    {
      icon: "📊",
      title: "Presentation Design",
      desc: "High-quality slides for business, school, and investor presentations.",
    },
    {
      icon: "📄",
      title: "Resume Writing",
      desc: "Professional CVs and cover letters that stand out to employers.",
    },
    {
      icon: "🎯",
      title: "Job & Scholarship Applications",
      desc: "We guide and support you in applying for opportunities successfully.",
    },
    {
      icon: "📁",
      title: "Portfolio Development",
      desc: "We help you build a strong personal or professional portfolio.",
    },
  ];

  return (
    <section className="container py-5">
      {/* HEADER */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">
          Our <span className="text-success">Services</span>
        </h1>
        <p className="mt-3 col-lg-7 mx-auto fs-6">
          We provide professional digital solutions to help you learn, grow, and
          access opportunities.
        </p>
      </div>

      {/* SERVICES GRID */}
      <div className="row g-4">
        {services.map((service, index) => (
          <div className="col-12 col-md-6 col-lg-3" key={index}>
            <div className="card about-card border-0 shadow-sm rounded-4 text-center h-100 p-4">
              {/* ICON */}
              <div
                className="mx-auto mb-4 d-flex align-items-center justify-content-center rounded-circle bg-light"
                style={{ width: "80px", height: "80px", fontSize: "2rem" }}
              >
                {service.icon}
              </div>

              {/* TITLE */}
              <h5 className="fw-bold">{service.title}</h5>

              {/* DESCRIPTION */}
              <p className="mt-3 small lh-lg fs-6">{service.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;