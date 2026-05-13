function AboutMe({ name, image }) {
  return (
    <section id="about" className="about-section">
      <div className="container mt-4 ">
        <img src={image} alt="profile" className="profile-img" />
        <h2 className="mt-3">{name}</h2>
        <p className="about-text ms-0">
          I am a passionate Frontend Developer with strong interest <br/>in building
          modern, responsive, and user-friendly web applications. <br/>I enjoy working
          with React.js, creating reusable components, and improving UI/UX.
        </p>

        <div className="experience-box text-center">
          <h4>Experience</h4>
          <p>
            🎓 Computer Science Student <br />
            💻 Frontend Developer (React Practice Projects) <br />
            🔧 Hands-on experience with real UI components and layouts
          </p>
        </div>
      </div>
    </section>
  );
}

export default AboutMe;
