const Header = () => {
  return (
    <>
<header className="d-flex flex-column justify-content-center" id="header">
<nav className="navbar nav-menu" id="navbar">
<ul>
<li>
<a aria-label="Scroll to Home" className="nav-link scrollto active" href="#hero"><i className="bx bx-home"></i> <span>Home</span>
</a>
</li>
<li>
<a aria-label="Scroll to About" className="nav-link scrollto" href="#about"><i className="bx bx-user"></i> <span>About</span>
</a>
</li>
<li>
<a aria-label="Scroll to Resume" className="nav-link scrollto" href="#resume"><i className="bx bx-file-blank"></i> <span>Resume</span>
</a>
</li>
<li>
<a aria-label="Scroll to Skills" className="nav-link scrollto" href="#skills"><i className="bx bx-server"></i> <span>Skills</span>
</a>
</li>
<li>
<a aria-label="Scroll to Portfolio" className="nav-link scrollto" href="#portfolio"><i className="bx bx-book-content"></i> <span>Portfolio</span>
</a>
</li>
<li>
<a aria-label="Scroll to Contact Information" className="nav-link scrollto" href="#contact"><i className="bx bx-envelope"></i> <span>Contact</span>
</a>
</li>
</ul>
</nav>

</header>
    </>
  );
};

export default Header;
