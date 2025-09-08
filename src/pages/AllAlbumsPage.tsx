// Import React Bootstrap components for styling
import { Alert, Col, Row } from "react-bootstrap";
// Import React hooks for managing component state
import { useEffect, useState } from "react";

import LoadingSpinner from "../components/LoadingSpinner";
// Import our custom components
import AlbumCard from "../components/AlbumCard";

// Define the Album interface for TypeScript
interface Album {
  id: number;
  album: string;
  artist: string;
  year: number;
  description: string;
  imgUrl: string;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}

// AllAlbumsPage component - displays all albums in collection
function AllAlbumsPage() {
  // State to store all albums
  const [albums, setAlbums] = useState<Album[]>([]);

  // State to track if we're loading the albums
  const [isLoading, setIsLoading] = useState(true);

  // State to store any error messages
  const [error, setError] = useState("");

  // useEffect hook runs when the component mounts (first loads)
  useEffect(() => {
    // Function to fetch all albums from the API
    const fetchAlbums = async () => {
      try {
        // Make API call to get all albums
        const response = await fetch(
          "https://68be5748227c48698f868d36.mockapi.io/albums"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch albums");
        }

        const albumsData = await response.json();
        setAlbums(albumsData);
      } catch (err) {
        setError("Failed to load albums");
        console.error("Error fetching albums:", err);
      } finally {
        setIsLoading(false);
      }
    };

    // Call the function to fetch albums
    fetchAlbums();
  }, []); // Empty dependency array means this effect runs only once when component mounts

  // Function to handle favorite toggle for albums
  const handleFavoriteToggle = async (
    albumId: number,
    isFavorite: boolean
  ) => {
    try {
      const albumToUpdate = albums.find((a) => a.id === albumId);
      if (!albumToUpdate) {
        console.error("Album not found!");
        return;
      }

      // Make API call to update favorite status
      const response = await fetch(
        `https://68be5748227c48698f868d36.mockapi.io/albums/${albumId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...albumToUpdate,
            isFavorite: isFavorite,
            updatedAt: new Date().toISOString(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update favorite status");
      }

      // Update the local state to reflect the change
      setAlbums((prev) =>
        prev.map((album) =>
          album.id === albumId ? { ...album, isFavorite: isFavorite } : album
        )
      );
    } catch (err) {
      console.error("Error updating favorite status:", err);
    }
  };

  return (
    // Main content for the all albums page
    <>
      {/* Page header */}
      <Row className="mb-4">
        <Col>
          <h1 className="mb-3">All Albums</h1>
          <p className="text-muted">
            Browse through the collection of albums and click the heart
            icon to mark your favorites!
          </p>
        </Col>
      </Row>

      {/* Albums grid */}
      <Row>
        <Col>
          {/* Show loading spinner while fetching albums */}
          {isLoading && <LoadingSpinner />}

          {/* Show error message if there's an error */}
          {error && <Alert variant="danger">{error}</Alert>}

          {/* Show albums if loaded successfully */}
          {!isLoading && !error && (
            <>
              {/* Album count */}
              <p className="text-muted mb-4">
                Showing {albums.length} album{albums.length !== 1 ? "s" : ""}
              </p>

              {/* Albums grid */}
              <Row xs={1} md={2} lg={3} className="g-4">
                {albums.map((album) => (
                  <Col key={album.id}>
                    <AlbumCard
                      album={album}
                      onFavoriteToggle={handleFavoriteToggle}
                    />
                  </Col>
                ))}
              </Row>

              {/* Show message if no albums are available */}
              {albums.length === 0 && (
                <div className="text-center py-5">
                  <p className="text-muted">No albums available yet.</p>
                  <p className="text-muted">
                    Use the "New Album" button in the navbar to create your
                    first album entry!
                  </p>
                </div>
              )}
            </>
          )}
        </Col>
      </Row>
    </>
  );
}

export default AllAlbumsPage;