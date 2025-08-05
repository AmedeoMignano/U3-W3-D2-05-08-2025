// creo la mia navbar
import { Navbar, Container, Nav } from "react-bootstrap";
import { Link, useLocation } from "react-router-dom";

function MyNav() {
  const location = useLocation();
  return (
    <Navbar expand="lg" className="bg-black text">
      <Container fluid>
        <Link className="navbar-brand text-white" to="/">
          Space Articles
        </Link>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Link
              className={
                "nav-link text-white" +
                (location.pathname === "/" ? " text-info" : "")
              }
              to="/"
            >
              Home
            </Link>
            <Link
              className={
                "nav-link text-white" +
                (location.pathname === "articles" ? " active" : "")
              }
              to="/articles"
            >
              Articles
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
export default MyNav;
