
import React, { useState,useEffect } from "react";
import "./App.css";

const courses = [
  {
    id: 1,
    title: "Complete Web Development Bootcamp",
    instructor: "John Smith",
    category: "Development",
    price: 25000,
    rating: 4.9,
    students: 1200,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800"
  },
  {
    id: 2,
    title: "UI/UX Design Masterclass",
    instructor: "Sarah Johnson",
    category: "Design",
    price: 18000,
    rating: 4.8,
    students: 950,
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=800"
  },
  {
    id: 3,
    title: "Python Programming For Beginners",
    instructor: "Michael Brown",
    category: "Development",
    price: 20000,
    rating: 4.7,
    students: 800,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
  },
  {
    id: 4,
    title: "Digital Marketing Strategy",
    instructor: "Emily Davis",
    category: "Marketing",
    price: 15000,
    rating: 4.8,
    students: 700,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800"
  },
  {
    id: 5,
    title: "Graphic Design With Photoshop",
    instructor: "David Wilson",
    category: "Design",
    price: 22000,
    rating: 4.6,
    students: 650,
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800"
  },
  {
    id: 6,
    title: "Business And Entrepreneurship",
    instructor: "Grace Taylor",
    category: "Business",
    price: 30000,
    rating: 4.9,
    students: 1100,
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800"
  }
];

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white py-3">
      <div className="container">
        <a href="#" className="navbar-brand fw-bold fs-3">
          Learn<span>Hub.</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#learnNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="learnNav">
          <ul className="navbar-nav mx-auto gap-lg-3">
            <li className="nav-item">
              <a href="#" className="nav-link">Home</a>
            </li>
            <li className="nav-item">
              <a href="#courses" className="nav-link">Courses</a>
            </li>
            <li className="nav-item">
              <a href="#categories" className="nav-link">Categories</a>
            </li>
            <li className="nav-item">
              <a href="#about" className="nav-link">About</a>
            </li>
          </ul>

          <a href="#courses" className="btn btn-primary rounded-pill px-4">
            Explore Courses
          </a>
        </div>
      </div>
    </nav>
  );
};

const Hero = ({ search, setSearch }) => {
  return (
    <section className="learn-hero">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <span className="hero-label">LEARN SOMETHING NEW TODAY</span>

            <h1>
              Unlock Your Potential With <span>Online Learning.</span>
            </h1>

            <p>
              Discover expert-led courses, develop new skills and
              take your career to the next level.
            </p>

            <div className="hero-search">
              <i className="bi bi-search"></i>
              <input
                type="text"
                placeholder="Search for courses..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <a href="#courses" className="btn btn-primary">
                Search
              </a>
            </div>

            <div className="hero-stats d-flex gap-4 mt-4">
              <div>
                <h4>10K+</h4>
                <small>Students</small>
              </div>
              <div>
                <h4>200+</h4>
                <small>Courses</small>
              </div>
              <div>
                <h4>50+</h4>
                <small>Instructors</small>
              </div>
            </div>
          </div>

          <div className="col-lg-6 mt-5 mt-lg-0">
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000"
              alt="Students learning together"
              className="hero-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

const Categories = ({setSearch}) => {
  const categories = [
    { name: "Development", icon: "bi-code-slash" },
    { name: "Design", icon: "bi-palette" },
    { name: "Marketing", icon: "bi-megaphone" },
    { name: "Business", icon: "bi-briefcase" }
  ];

  return (
    <section className="categories-section" id="categories">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label">EXPLORE SUBJECTS</span>
          <h2>Browse Categories</h2>
          <p className="text-secondary">
            Find the right course for your interests.
          </p>
        </div>

        <div className="row g-3">
          {categories.map((category, index) => (
            <div className="col-md-3 col-6" key={index}>
              <div className="category-card"  onClick={() => setSearch(category.name)}
  style={{ cursor: "pointer" }}>
                <i className={`bi ${category.icon}`}></i>
                <h6>{category.name}</h6>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CourseCard = ({ course, setSelectedCourse }) => {
  return (
    <div className="col-lg-4 col-md-6">
      <div className="course-card">
        <img src={course.image} alt={course.title} />

        <div className="p-3">
          <span className="course-category">{course.category}</span>

          <h5 className="fw-bold mt-3">{course.title}</h5>

          <p className="text-secondary small">
            By {course.instructor}
          </p>

          <div className="d-flex justify-content-between small mb-3">
            <span className="text-warning">
              <i className="bi bi-star-fill"></i> {course.rating}
            </span>

            <span className="text-secondary">
              <i className="bi bi-people"></i> {course.students} students
            </span>
          </div>

          <hr />

          <div className="d-flex justify-content-between align-items-center">
            <h5 className="fw-bold mb-0">
              ₦{course.price.toLocaleString()}
            </h5>

            <button
              className="btn btn-primary rounded-pill"
              onClick={() => setSelectedCourse(course)}
            >
              View Course
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};


// const CourseModal = ({ course, setSelectedCourse }) => {
//   const [enrolled, setEnrolled] = useState(false);


//  const [showForm, setShowForm] = useState(false);

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");

//   useEffect(() => {
//     if (enrolled) {
//       const timer = setTimeout(() => {
//         setShowForm(true);
//       }, 3000);

//       return () => clearTimeout(timer);
//     }
//   }, [enrolled]);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     const message = `Hello, I want to enroll in LearnHub.

// Name: ${name}
// Email: ${email}
// Phone: ${phone}
// Course: ${course.title}
// Price: ₦${course.price.toLocaleString()}`;

//     const whatsappURL = `https://wa.me/234XXXXXXXXXX?text=${encodeURIComponent(message)}`;

//     window.open(whatsappURL, "_blank");
//   };







//   return (
//     <div
//       className="course-overlay"
//       onClick={() => setSelectedCourse(null)}
//     >
//       <div className="course-modal" onClick={(e) => e.stopPropagation()}>
//         <div className="d-flex justify-content-between mb-3">
//           <h4 className="fw-bold">Course Details</h4>
//           <button
//             className="btn-close"
//             onClick={() => setSelectedCourse(null)}
//           ></button>
//         </div>

//         <img src={course.image} alt={course.title} />

//         <h4 className="fw-bold mt-3">{course.title}</h4>
//         <p className="text-secondary">Instructor: {course.instructor}</p>

//         <p>
//           Learn practical skills and build your knowledge with this
//           instructor-led course.
//         </p>

//         <h5 className="fw-bold">
//           ₦{course.price.toLocaleString()}
//         </h5>

//         <button
//           className="btn btn-primary w-100 mt-3"
//           onClick={() => setEnrolled(true)}
//         >
//           {enrolled ? "Enrolled Successfully" : "Enroll Now"}
//         </button>

//         {enrolled && (
//           <div className="alert alert-success mt-3 mb-0">
//             Your enrollment request was successful!
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };










const CourseModal = ({ course, setSelectedCourse }) => {
  const [enrolled, setEnrolled] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => {
    if (!enrolled) return;

    const timer = setTimeout(() => {
      setShowForm(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, [enrolled]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `Hello, I want to enroll in LearnHub.

Name: ${name}
Email: ${email}
Phone: ${phone}
Course: ${course.title}
Price: ₦${course.price.toLocaleString()}`;

    const whatsappURL = `https://wa.me/2348121232584?text=${encodeURIComponent(message)}`;

    window.location.href = whatsappURL;
  };

  return (
    <div
      className="course-overlay"
      onClick={() => setSelectedCourse(null)}
    >
      <div className="course-modal" onClick={(e) => e.stopPropagation()}>
        <div className="d-flex justify-content-between mb-3">
          <h4 className="fw-bold">
            {showForm ? "Complete Enrollment" : "Course Details"}
          </h4>

          <button
            className="btn-close"
            onClick={() => setSelectedCourse(null)}
          ></button>
        </div>

        {!enrolled && (
          <>
            <img src={course.image} alt={course.title} />

            <h4 className="fw-bold mt-3">{course.title}</h4>

            <p className="text-secondary">
              Instructor: {course.instructor}
            </p>

            <p>
              Learn practical skills and build your knowledge with this
              instructor-led course.
            </p>

            <h5 className="fw-bold">
              ₦{course.price.toLocaleString()}
            </h5>

            <button
              className="btn btn-primary w-100 mt-3"
              onClick={() => setEnrolled(true)}
            >
              Enroll Now
            </button>
          </>
        )}

        {enrolled && !showForm && (
          <div className="alert alert-success mb-0">
            <h5>Enrollment Started!</h5>
            Your enrollment form will appear in a few seconds.
          </div>
        )}

        {showForm && (
          <form onSubmit={handleSubmit}>
            <p className="text-secondary">
              Complete your details to enroll in {course.title}.
            </p>

            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Phone Number</label>
              <input
                type="tel"
                className="form-control"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Continue to WhatsApp
            </button>
          </form>
        )}
      </div>
    </div>
  );
};














const Footer = () => {
  return (
    <footer className="learn-footer" id="about">
      <div className="container">
        <div className="row g-4">
          <div className="col-md-5">
            <h3>Learn<span>Hub.</span></h3>
            <p>
              Making quality education accessible to everyone,
              everywhere.
            </p>
          </div>

          <div className="col-md-3">
            <h5>Quick Links</h5>
            <p><a href="#">Home</a></p>
            <p><a href="#courses">Courses</a></p>
            <p><a href="#categories">Categories</a></p>
          </div>

          <div className="col-md-4">
            <h5>Contact</h5>
            <p>hello@learnhub.com</p>
            <p>+234 800 000 0000</p>
          </div>
        </div>

        <hr />

        <p className="text-center mb-0">
          © 2026 LearnHub. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

const App = () => {
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase()) ||
    course.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <Hero search={search} setSearch={setSearch} />

      <Categories setSearch={setSearch}/>

      <section className="courses-section" id="courses">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label">LEARN FROM EXPERTS</span>
            <h2>Popular Courses</h2>
            <p className="text-secondary">
              Explore our most popular learning programs.
            </p>
          </div>

          <div className="row g-4">
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  setSelectedCourse={setSelectedCourse}
                />
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <h5>No courses found.</h5>
                <p className="text-secondary">
                  Try searching for another course.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="learning-banner">
        <div className="container text-center">
          <h2>Invest In Your Future Today.</h2>
          <p>Start learning new skills and achieve your goals.</p>
          <a href="#courses" className="btn btn-light rounded-pill px-4 py-3">
            Start Learning
          </a>
        </div>
      </section>

      <Footer />

      {selectedCourse && (
        <CourseModal
          course={selectedCourse}
          setSelectedCourse={setSelectedCourse}
        />
      )}
    </>
  );
};

export default App;
