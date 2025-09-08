// Import React Bootstrap components for styling
import {
  Navbar as BootstrapNavbar,
  Button,
  Container,
  Nav,
} from "react-bootstrap";
// Import React Router components for navigation
import { Link, useLocation } from "react-router-dom";

// Import icons from react-icons
import { FaPlus } from "react-icons/fa";

// Define the props interface for TypeScript
// This tells TypeScript what props this component expects
interface NavbarProps {
  onNewAlbum: () => void; // Function that will be called when "New Album" is clicked
}

// Navbar component that appears on all pages
function Navbar({ onNewAlbum: onNewAlbum }: NavbarProps) {
  // useLocation hook gets the current URL path
  // We use this to highlight the active navigation link
  const location = useLocation();

  return (
    // BootstrapNavbar provides the navigation bar styling and behavior
    <BootstrapNavbar bg="dark" variant="dark" expand="lg" className="mb-3">
      <Container fluid>
        {/* Brand/logo that links to home page */}
        <BootstrapNavbar.Brand as={Link} to="/">
          🎶 Album Manager
        </BootstrapNavbar.Brand>

        {/* Hamburger menu button for mobile devices */}
        <BootstrapNavbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Navigation links that collapse on mobile */}
        <BootstrapNavbar.Collapse id="basic-navbar-nav">
          {/* Left side navigation links */}
          <Nav className="me-auto">
            {/* Home link - active when we're on the home page */}
            <Nav.Link as={Link} to="/" active={location.pathname === "/"}>
              Home
            </Nav.Link>

            {/* All Albums link - active when we're on the albums page */}
            <Nav.Link
              as={Link}
              to="/albums"
              active={location.pathname === "/albums"}
            >
              All Albums
            </Nav.Link>

            {/* Favorites link - active when we're on the favorites page */}
            <Nav.Link
              as={Link}
              to="/favorites"
              active={location.pathname === "/favorites"}
            >
              ❤️ Favorites
            </Nav.Link>

            {/* Contact link - active when we're on the contact page */}
            <Nav.Link
              as={Link}
              to="/contact"
              active={location.pathname === "/contact"}
            >
              Contact
            </Nav.Link>
          </Nav>

          {/* Right side - New Album button */}
          <Button
            variant="success"
            onClick={onNewAlbum}
            className="d-flex align-items-center gap-2"
          >
            <FaPlus /> {/* Plus icon */}
            New Album
          </Button>
        </BootstrapNavbar.Collapse>
      </Container>
    </BootstrapNavbar>
  );
}

export default Navbar;