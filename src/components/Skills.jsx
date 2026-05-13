
function Skills() {
  const skills = [ "HTML5", "CSS3","Bootstrap",  "JavaScript", "React.js", "Vite", "Git & GitHub","UI/UX Basics" ];

  return (
    <section id="skills" className="skills-section ">
      <div className="container text-center">
        <h2 className="mb-4">Technical Skills</h2>

        <div className="row">
          {skills.map((skill, index) => (
            <div key={index} className="col-md-3 col-sm-6 mb-4">
              <div className="skill-card">
                {skill}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
