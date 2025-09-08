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

// FavoritesPage component - displays only favorite albums
function FavoritesPage() {
  // State to store favorite albums
  const [favoriteAlbums, setFavoriteAlbums] = useState<Album[]>([]);

  // State to track if we're loading the albums
  const [isLoading, setIsLoading] = useState(true);

  // State to store any error messages
  const [error, setError] = useState("");

  // useEffect hook runs when the component mounts (first loads)
  useEffect(() => {
    // Function to fetch favorite albums from the API
    const fetchFavoriteAlbums = async () => {
      try {
        // Make API call to get all albums and filter for favorites
        const response = await fetch(
          "https://68be5748227c48698f868d36.mockapi.io/albums"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch albums");
        }

        const allAlbums = await response.json();
        // Filter to only show favorite albums
        const favorites = allAlbums.filter(
          (album: Album) => album.isFavorite
        );
        setFavoriteAlbums(favorites);
      } catch (err) {
        setError("Failed to load favorite albums");
        console.error("Error fetching favorite albums:", err);
      } finally {
        setIsLoading(false);
      }
    };

    // Call the function to fetch favorite albums
    fetchFavoriteAlbums();
  }, []); // Empty dependency array means this effect runs only once when component mounts

  // Function to handle favorite toggle for albums
  const handleFavoriteToggle = async (
    albumId: number,
    isFavorite: boolean
  ) => {

    try {
      // Make API call to update favorite status
      const response = await fetch(
        `https://68be5748227c48698f868d36.mockapi.io/albums/${albumId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...favoriteAlbums.find((r) => r.id === albumId),
            isFavorite,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update favorite status");
      }

      // If album is unfavorited, remove it from the favorites list
      if (!isFavorite) {
        setFavoriteAlbums((prev) =>
          prev.filter((album) => album.id !== albumId)
        );
      } 
    } catch (err) {
      console.error("Error updating favorite status:", err);
    }
  };

  return (
    // Main content for the favorites page
    <>
      {/* Page header */}
      <Row className="mb-4">
        <Col>
          <h1 className="mb-3">❤️ My Favorite Albums</h1>
          <p className="text-muted">
            Your collection of favorite albums. Click the heart icon to remove
            albums from favorites.
          </p>
        </Col>
      </Row>

      {/* Favorites grid */}
      <Row>
        <Col>
          {/* Show loading spinner while fetching albums */}
          {isLoading && <LoadingSpinner />}

          {/* Show error message if there's an error */}
          {error && <Alert variant="danger">{error}</Alert>}

          {/* Show favorites if loaded successfully */}
          {!isLoading && !error && (
            <>
              {/* Album count */}
              <p className="text-muted mb-4">
                {favoriteAlbums.length === 0
                  ? "No favorite albums yet"
                  : `Showing ${favoriteAlbums.length} favorite album${
                      favoriteAlbums.length !== 1 ? "s" : ""
                    }`}
              </p>

              {/* Favorites grid */}
              {favoriteAlbums.length > 0 ? (
                <Row xs={1} md={2} lg={3} className="g-4">
                  {favoriteAlbums.map((album) => (
                    <Col key={album.id}>
                      <AlbumCard
                        album={album}
                        onFavoriteToggle={handleFavoriteToggle}
                      />
                    </Col>
                  ))}
                </Row>
              ) : (
                <div className="text-center py-5">
                  <div className="mb-3">
                    <span style={{ fontSize: "4rem" }}>❤️</span>
                  </div>
                  <h3 className="text-muted">No Favorite Albums Yet</h3>
                  <p className="text-muted mb-4">
                    Start exploring albums and click the heart icon to add them
                    to your favorites!
                  </p>
                  <a href="/albums" className="btn btn-primary">
                    Browse All Albums
                  </a>
                </div>
              )}
            </>
          )}
        </Col>
      </Row>
    </>
  );
}

export default FavoritesPage;
