

import { useState, useEffect } from "react";
import { Navbar, Nav, Container, Dropdown } from "react-bootstrap";
import { Link } from "react-router-dom";
import logo from "../assets/logo/logo.png";

export const NavBar = () => {
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (name) =>
    `!text-white !no-underline px-3 py-2 text-lg font-medium transition ${activeLink === name ? "underline underline-offset-4" : ""
    }`;

  return (
    <>
      <Navbar
        expand="md"
        className={`bg-black py-3 ${scrolled ? "shadow-lg" : ""}`}
      >
        <Container className="flex items-center">
          <Navbar.Brand
            as={Link}
            to="/"
            className="flex items-center !mr-0 shrink-0"
          >
            <img
              src={logo}
              alt="Logo"
              className="h-14 md:h-16 w-auto object-contain"
            />
          </Navbar.Brand>

          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            className="border border-white/30"
          >
            <span className="navbar-toggler-icon"></span>
          </Navbar.Toggle>

          <Navbar.Collapse id="basic-navbar-nav">
            <div className="w-full md:flex md:items-center md:justify-end">
              <Nav className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mt-3 md:mt-0">
                <Nav.Link
                  as={Link}
                  to="/"
                  onClick={() => setActiveLink("home")}
                  className={linkClass("home")}
                >
                  Home
                </Nav.Link>

                <Nav.Link
                  as={Link}
                  to="/about"
                  onClick={() => setActiveLink("about")}
                  className={linkClass("about")}
                >
                  About Us
                </Nav.Link>

                <Nav.Link
                  as={Link}
                  to="/contact"
                  onClick={() => setActiveLink("contact")}
                  className={linkClass("contact")}
                >
                  Contact Us
                </Nav.Link>

                <Nav.Link
                  as={Link}
                  to="/productsPage"
                  onClick={() => setActiveLink("products")}
                  className={linkClass("products")}
                >
                  Products
                </Nav.Link>

                <Dropdown align="end">
                  <Dropdown.Toggle
                    variant="link"
                    id="login-dropdown"
                    className="!text-white !no-underline px-3 py-2 text-lg font-medium border-0 shadow-none"
                  >
                    Login
                  </Dropdown.Toggle>

                  <Dropdown.Menu>
                    <Dropdown.Item
                      href="https://app.coachingcrafters.com/admin"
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

                <a
                  href="https://github.com/chandraguptsharma1/coachingCenter_apk/releases/download/coaching/coachingCenter.apk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-6 py-2.5 text-white no-underline font-semibold tracking-wide shadow-md transition-all duration-300 hover:from-blue-600 hover:to-indigo-700 hover:shadow-xl hover:-translate-y-0.5"
                >
                  <span>⬇</span>
                  <span>Download App</span>
                </a>
              </Nav>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Running Banner Below Navbar */}
      {/* <div className="running-banner bg-primary text-white py-2">
        <div className="banner-content text-center">
          <p className="mb-0">Special offer on renewal from 5th Std to 12th Std.</p>
        </div>
      </div> */}
    </>
  );
};