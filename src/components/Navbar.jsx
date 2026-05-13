
function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg bg-light fixed-top ">
      <div className="container">
        <a className="navbar-brand" href="#">Portfolio</a>
        {/* this button is for toggle form for resposive on mobile */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" >
          <ul className="navbar-nav m-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active nav-hover" aria-current="page" href="#">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link nav-hover" href="#projects">Projects</a>
            </li>
            <li className="nav-item dropdown nav-hover">
              <a
                className="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                View more
              </a>
              <ul className="dropdown-menu">
                <li><a className="dropdown-item nav-hover" href="#skills">Skills</a></li>
                <li><a className="dropdown-item nav-hover" href="#contact">Contact</a></li>
                <li><a className="dropdown-item nav-hover" href="#">Something else </a></li>
              </ul>
            </li>
            
          </ul>
          <form className="d-flex  " role="search">
            <input
              className="searchh  me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button className="bt" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;