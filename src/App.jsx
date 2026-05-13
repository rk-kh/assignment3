

import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';




import Navbar from "./components/Navbar";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";


function App() {
  return (
    <>
     {/* Background video */}
      <video autoPlay loop muted  className="background-video" >
        <source src="src/assets/bg vdeo.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>


      
      <Navbar />

      <AboutMe
        name="Rashid KH"
        image="src/assets/profile pic.jpeg"
      />

      <Skills />
      <Projects />
      <Footer />
    
    </>
  );
}

export default App;