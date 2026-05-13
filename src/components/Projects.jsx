function Projects() {
  const showAlert = () => {
    alert("Project coming soon! Hosla rakhaaaa shukriaaa" );
  };

  return (
    <section id="projects" className="projects-section ">
      <div className="container text-center">
        <h2 className="mb-5">Projects</h2>

        <div className="row">
          <div className="col-md-4 mb-4">
            <div className="card project-card">
              <img src="src/assets/portfolio.jpg" className="card-img-top"  />
              <div className="card-body">
                <h5 className="card-title">Portfolio Website</h5>
                <p className="card-text">Professional portfolio built for personal use<br/>BY USING</p>
                <div className="card-list">
                  <ul>
                    <li>HTML</li>
                    <li>CSS</li>
                    <li>JAVA SCRIPT</li>
                  </ul>
                </div>
                <button className="btn btn-outline-primary" onClick={() => window.open("https://rk-kh.netlify.app/", "_blank")} > View project </button>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card project-card">
              <img src="src/assets/cal.jpg" className="card-img-top imgg" />
              <div className="card-body">
                <h5 className="card-title">Calculator</h5>
                <p className="card-text">Built claculator using JS</p>
                <button className="btn btn-outline-primary" onClick={() => window.open(  "https://cal-js-css.netlify.app/","_blank")}> View  project
                
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-4 mb-4">
            <div className="card project-card">
              <img src="src/assets/p3.jpg" className="card-img-top" />
              <div className="card-body">
                <h5 className="card-title">Client WEB</h5>
                <p className="card-text">Develope a web fro client</p>
                <button className="btn btn-outline-primary" onClick={showAlert}>
                  View Project
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Projects;