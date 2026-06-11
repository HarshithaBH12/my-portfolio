import logo from "../assets/logo.png";
function Navbar() {
  return (
    <nav className="navbar">

      <img src={logo} alt="Logo" className="logo-img" />

      <ul className="nav-links">
        <li><a href="#about">About</a></li>
<li><a href="#skills">Skills</a></li>
<li><a href="#projects">Projects</a></li>
<li><a href="#experience">Experience</a></li>
<li><a href="#contact">Contact</a></li>
      </ul>

    </nav>
  );
}

export default Navbar;