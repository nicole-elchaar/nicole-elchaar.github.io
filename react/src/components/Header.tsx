import { useLocation, useNavigate } from 'react-router-dom';
const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    const targetId = hash.replace('#', '');
    const scrollToEl = () => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    };
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(scrollToEl, 100);
    } else {
      scrollToEl();
    }
  };

  return (
    <>
<header className="d-flex flex-column justify-content-center" id="header">
<nav className="navbar nav-menu" id="navbar">
<ul>
<li>
<a aria-label="Scroll to Home" className="nav-link scrollto active" href="#hero" onClick={(e) => handleAnchorClick(e, "#hero")}><i className="bx bx-home"></i> <span>Home</span>
</a>
</li>
<li>
<a aria-label="Scroll to About" className="nav-link scrollto" href="#about" onClick={(e) => handleAnchorClick(e, "#about")}><i className="bx bx-user"></i> <span>About</span>
</a>
</li>
<li>
<a aria-label="Scroll to Resume" className="nav-link scrollto" href="#resume" onClick={(e) => handleAnchorClick(e, "#resume")}><i className="bx bx-file-blank"></i> <span>Resume</span>
</a>
</li>
<li>
<a aria-label="Scroll to Skills" className="nav-link scrollto" href="#skills" onClick={(e) => handleAnchorClick(e, "#skills")}><i className="bx bx-server"></i> <span>Skills</span>
</a>
</li>
<li>
<a aria-label="Scroll to Portfolio" className="nav-link scrollto" href="#portfolio" onClick={(e) => handleAnchorClick(e, "#portfolio")}><i className="bx bx-book-content"></i> <span>Portfolio</span>
</a>
</li>
<li>
<a aria-label="Scroll to Contact Information" className="nav-link scrollto" href="#contact" onClick={(e) => handleAnchorClick(e, "#contact")}><i className="bx bx-envelope"></i> <span>Contact</span>
</a>
</li>
</ul>
</nav>

</header>
    </>
  );
};

export default Header;
