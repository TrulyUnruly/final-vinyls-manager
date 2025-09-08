// Import React Bootstrap components for styling
import { Container } from "react-bootstrap";
// Import our custom components
import Navbar from "../components/Navbar";
import NewAlbumModal from "../components/NewAlbumModal";
// Import React Router components for navigation
import { Outlet } from "react-router-dom";
// Import React hooks for managing component state
import { useState } from "react";

// Layout component that wraps all pages
// This component provides the common structure (navbar) for all pages
function Layout() {
  // State to control whether the new album modal is shown or hidden
  // useState returns an array: [currentValue, functionToUpdateValue]
  const [showNewAlbumModal, setShowNewAlbumModal] = useState(false);

  return (
    // Main app container - navbar will always be visible
    <div className="app-container">
      {/* Navbar component that appears on all pages */}
      <Navbar onNewAlbum={() => setShowNewAlbumModal(true)} />

      {/* Main content area - this is where pages render */}
      <main className="main-content">
        <Container>
          <Outlet />
        </Container>
      </main>

      {/* Modal for creating new albums */}
      {/* This modal can be opened from the navbar */}
      <NewAlbumModal
        show={showNewAlbumModal}
        onHide={() => setShowNewAlbumModal(false)}
      />
    </div>
  );
}

export default Layout;