import "./Contact.css";
const Contact = () => {
  return (
    <section className="container py-5">
      {/* Heading */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">
          Contact <span className="text-success">Us</span>
        </h1>
        <p className="mt-3 col-lg-7 mx-auto fs-6">
          Reach out to place an order, ask about our services, or visit our
          location in Kakuma 3 market.
        </p>
      </div>

      <div className="row g-4 justify-content-center">
        {/* Location Card */}
        <div className="col-md-6">
          <div className="card about-card border-0 shadow-sm rounded-4 h-100 p-4">
            <div className="text-center mb-4">
              <div
                className="mx-auto d-flex align-items-center justify-content-center rounded-circle bg-light"
                style={{ width: "80px", height: "80px" }}
              >
                <i className="bi bi-geo-alt-fill text-success fs-2"></i>
              </div>
            </div>

            <h4 className="fw-bold text-center mb-3">Our Location</h4>

            <p className="text-center lh-lg fs-6">
              YAKA Technologies is located in Kakuma, Kenya. Visit us for
              digital services, printing, online applications, and technology
              support.
            </p>

            <div className="text-center mt-3">
              <i class="bi bi-pin-fill text-success me-3 fs-5"></i>
              <span>Kakuma 3 Market </span>
            </div>
          </div>
        </div>

        {/* Contact Card */}
        <div className="col-md-6">
          <div className="card about-card border-0 shadow-sm rounded-4 h-100 p-4">
            <div className="text-center mb-4">
              <div
                className="mx-auto d-flex align-items-center justify-content-center rounded-circle bg-light"
                style={{ width: "80px", height: "80px" }}
              >
                <i className="bi bi-telephone-fill text-success fs-2"></i>
              </div>
            </div>

            <h4 className="fw-bold text-center mb-4">Get in Touch</h4>
            <div className="mt-4">
              <p className="text-center fs-6">
                Contact us directly through phone, email, or WhatsApp to order
                any service.
              </p>
            </div>
            <div className="d-flex flex-column gap-3 d-flex align-items-center">
              <div className="d-flex text-center">
                <i className="bi bi-telephone-fill text-success me-3 fs-5"></i>
                <span>+254 754 258 937</span>
              </div>

              <div className="d-flex">
                <i className="bi bi-envelope-fill text-success me-3 fs-5"></i>
                <span>abasskuku319@gmail.com</span>
              </div>

              <div className="d-flex">
                <i className="bi bi-whatsapp text-success me-3 fs-5"></i>
                <span>+254 754 258 937</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
