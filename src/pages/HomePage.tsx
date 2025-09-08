// Import React Bootstrap components for styling
import { Card, Col, Row } from "react-bootstrap";
// Import React hooks for managing component state
import { useEffect, useState } from "react";

// Import React Router components for navigation
import { Link } from "react-router-dom";
import LoadingSpinner from "../components/LoadingSpinner";
// Import our custom components
import AlbumCard from "../components/AlbumCard";

// Define the Album interface for TypeScript
export interface Album {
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

// HomePage component - the main landing page
function HomePage() {
  // State to store the featured albums
  const [featuredAlbums, setFeaturedAlbums] = useState<Album[]>([]);

  // State to track if we're loading the albums
  const [isLoading, setIsLoading] = useState(true);

  // State to store any error messages
  const [error, setError] = useState("");

  // useEffect hook runs when the component mounts (first loads)
  useEffect(() => {
    // Function to fetch albums from the API
    const fetchFeaturedAlbums = async () => {
      try {
        // Make API call to get all albums
        const response = await fetch("https://68be5748227c48698f868d36.mockapi.io/albums");

        if (!response.ok) {
          throw new Error("Failed to fetch albums");
        }

        const allAlbums = await response.json();
        // Take only the first 3 albums to feature on the home page
        const featured = allAlbums;
        setFeaturedAlbums(featured);
      } catch (err) {
        setError("Failed to load featured albums.");
        console.error("Error fetching albums:", err);
      } finally {
        setIsLoading(false);
      }
    };

    // Call the function to fetch albums
    fetchFeaturedAlbums();
  }, []); // Empty dependency array means this effect runs only once when component mounts

  // Function to handle favorite toggle for featured albums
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
            ...featuredAlbums.find((album) => album.id === albumId),
            isFavorite,
            // FIX: Added a comma here to fix the syntax error
            updatedAt: new Date().toISOString(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update favorite status");
      }

      // Update the local state to reflect the change
      setFeaturedAlbums((prev) =>
        prev.map((album) =>
          album.id === albumId ? { ...album, isFavorite } : album
        )
      );
    } catch (err) {
      console.error("Error updating favorite status:", err);
    }
  };

  return (
    // Main content for the home page
    <>
      {/* Hero section with welcome message */}
      <Row className="mb-5">
        <Col>
          <Card className="text-center bg-primary text-white">
            <Card.Body className="py-5">
                <h1 className="display-4 mb-3">🎶 Welcome to The Vinyl Album Manager</h1>
              <p className="lead mb-4">
                Catalog every album you own in one place. Add new albums, indicate your Favorites
                and rediscover hidden gems in your collection. Start managing your vinyl record
                collection, all in one intuitive application.
              </p>
              <Link to="/albums" className="btn btn-light btn-lg">
                Explore All Albums
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Featured albums section */}
      <Row className="mb-4">
        <Col>
          <h2 className="mb-4">Featured Albums</h2>

          {/* Show loading spinner while fetching albums */}
          {isLoading && <LoadingSpinner />}

          {/* Show error message if there's an error */}
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

           {/* Show featured albums if loaded successfully */}
          {!isLoading && !error && (
            <Row xs={1} md={3} className="g-4">
              {featuredAlbums.map((album) => (
                <Col key={album.id}>
                  <AlbumCard
                    album={album}
                    onFavoriteToggle={handleFavoriteToggle}
                  />
                </Col>
              ))}
            </Row>
          )}

          {/* Show message if no albums are available */}
          {!isLoading && !error && featuredAlbums.length === 0 && (
            <div className="text-center py-5">
              <p className="text-muted">No albums available yet.</p>
              <Link to="/albums" className="btn btn-primary">
                View All Albums
              </Link>
            </div>
          )}
        </Col>
      </Row>

      {/* Features section */}
      <Row className="mb-5">
        <Col>
          <h2 className="mb-4">Why Choose Album Manager?</h2>
          <Row xs={1} md={3} className="g-4">
            <Col>
              <Card className="h-100 text-center">
                <Card.Body>
                  <h3 className="h5">📝 Easy Album Management</h3>
                  <p className="text-muted">
                    Add, edit, and delete albums with just a few clicks.
                    Keep your collection organized effortlessly.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card className="h-100 text-center">
                <Card.Body>
                  <h3 className="h5">❤️ Favorite Albums</h3>
                  <p className="text-muted">
                    Mark your favorite albums with a heart icon. Quickly find
                    and access your most-loved albums.
                  </p>
                </Card.Body>
              </Card>
            </Col>
            <Col>
              <Card className="h-100 text-center">
                <Card.Body>
                  <h3 className="h5">📱 Responsive Design</h3>
                  <p className="text-muted">
                    Access your albums on any device. Our app works perfectly
                    on desktop, tablet, and mobile.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </>
  );
}

export default HomePage;