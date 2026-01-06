import { useState, useEffect } from "react";
import { Navbar, Nav, Container, Dropdown } from "react-bootstrap";
import { HashLink } from "react-router-hash-link";
import { Link } from "react-router-dom";
import logo from "../../assets/logo/logo.png";
import "./nav.css";
import { Fonts } from "react-bootstrap-icons";

export const NavBarProduct = () => {
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const onUpdateActiveLink = (value) => {
    setActiveLink(value);
  };

  return (
    <>
      <Navbar expand="md" className="bg-[#121212]">
        <Container fluid>
          <Navbar.Brand href="/" style={{ paddingLeft: 20 }}>
            <img className="max-w-lg" src={logo} alt="Logo" />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav">
            <span className="navbar-toggler-icon"></span>
          </Navbar.Toggle>
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link
                as={Link}
                to="/"
                className={
                  activeLink === "home" ? "active navbar-link" : "navbar-link"
                }
              >
                Home
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/about"
                className={
                  activeLink === "about" ? "active navbar-link" : "navbar-link"
                }
              >
                About Us
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/contact"
                className={
                  activeLink === "contact"
                    ? "active navbar-link"
                    : "navbar-link"
                }
              >
                Contact Us
              </Nav.Link>
              {/* Login Dropdown */}
              <Dropdown className="-mt-2 text-lg">
                <Dropdown.Toggle
                  variant="link"
                  className="navbar-link text-white"
                  id="login-dropdown"
                >
                  Login
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <Dropdown.Item
                    href="https://app.3gcontent.com/admin"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    MHSB
                  </Dropdown.Item>
                  <Dropdown.Item
                    href="https://app.examin8.com/login?next=%2Fhome"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    CBSE
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </Nav>
            <span className="navbar-text" style={{ paddingRight: 20 }}>
              <HashLink to="#connect">
                <button className="vvd">
                  <span>Let’s Join</span>
                </button>
              </HashLink>
            </span>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      {/* Running Banner Below Navbar */}
      <div className="running-banner bg-primary text-white">
        <div className="banner-content">
          <p>
            Welcome to our website! Stay tuned for updates and offers. | Call us
            at +1 123-456-7890 | Email us at info@example.com
          </p>
        </div>
      </div>
    </>
  );
};
