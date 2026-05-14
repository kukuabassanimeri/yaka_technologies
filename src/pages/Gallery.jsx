import "./Gallery.css";

const Gallery = () => {
  const galleryItems = [
    {
      id: 1,
      image: "/yaka_logo.png",
      title: "YAKA Technologies Logo",
      category: "Brand Identity",
    },

    {
      id: 2,
      image: "/yaka_logo.png",
      title: "Scholarship Awareness Poster",
      category: "Graphic Design",
    },

    {
      id: 3,
      image: "/yaka_logo.png",
      title: "Professional Resume Design",
      category: "CV Writing",
    },

    {
      id: 4,
      image: "/me.jpeg",
      title: "Business Website UI",
      category: "Web Design",
    },

    {
      id: 5,
      image: "/me.jpeg",
      title: "NGO Event Flyer",
      category: "Poster Design",
    },

    {
      id: 6,
      image: "/me.jpeg",
      title: "Community Organization Logo",
      category: "Logo Design",
    },

    {
      id: 7,
      image: "/me.jpeg",
      title: "Community Organization Logo",
      category: "Logo Design",
    },

    {
      id: 8,
      image: "/me.jpeg",
      title: "Community Organization Logo",
      category: "Logo Design",
    },
  ];

  return (
    <>
      <section className="container py-5">
        {/* HEADING */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">
            Our <span className="text-success">Gallery</span>
          </h1>

          <p className="mt-3">
            Explore some of our creative work, designs, branding, resumes,
            posters, and digital solutions.
          </p>
        </div>

        {/* GALLERY */}
        <div className="gallery-grid">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="gallery-item position-relative overflow-hidden rounded-4 shadow-sm bg-white"
            >
              {/* IMAGE */}
              <img
                src={item.image}
                alt={item.title}
                className="w-100 img-fluid"
                style={{
                  objectFit: "cover",
                  height: "300px",
                  objectPosition: "top",
                }}
              />

              {/* OVERLAY */}
              <div className="gallery-overlay d-flex flex-column justify-content-end p-4 text-white text-center">
                <h5 className="fw-bold">{item.title}</h5>

                <p className="small mb-0 text-light">{item.category}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Gallery;
