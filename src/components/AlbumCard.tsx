// Import React Bootstrap components for styling
import {Button, Card } from "react-bootstrap";
// Import icons from react-icons
import {FaHeart, FaRegHeart } from "react-icons/fa";

// Import React Router components for navigation
import { Link } from "react-router-dom";
// Import React hooks for managing component state
import { useState } from "react";

// Define the Album interface for TypeScript
// This describes the structure of a album object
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

// Define the props interface for TypeScript
interface AlbumCardProps {
  album: Album; // The album data to display
  onFavoriteToggle?: (albumId: number, isFavorite: boolean) => void; // Optional callback for favorite toggle
  showViewMore?: boolean; // Whether to show the "View More" button
}

// AlbumCard component that displays a single album
function AlbumCard({
  album,
  onFavoriteToggle,
  showViewMore = true,
}: AlbumCardProps) {
  // State to track if we're currently updating the favorite status (for loading state)
  const [isUpdatingFavorite, setIsUpdatingFavorite] = useState(false);

  // Function to handle favorite button click
  const handleFavoriteClick = async () => {
    // If no callback provided, don't do anything
    if (!onFavoriteToggle) return;

    setIsUpdatingFavorite(true);

    try {
      // Call the parent component's function to update favorite status
      await onFavoriteToggle(album.id, !album.isFavorite);
    } catch (error) {
      console.error("Failed to update favorite status:", error);
    } finally {
      setIsUpdatingFavorite(false);
    }
  };

  return (
    // Card component that displays the album information
    <Card className="h-100 shadow-sm">
      {/* Album image */}
      {album.imgUrl && (
        <Card.Img
          variant="top"
          src={album.imgUrl}
          alt={album.album}
          style={{ height: "400px", objectFit: "cover" }}
        />
      )}

      {/* Card header with title and favorite button */}
      <Card.Header className="d-flex justify-content-between align-items-start">
        <Card.Title className="mb-0 fs-6">{album.album}</Card.Title>

        {/* Heart icon button for favorite functionality */}
        <Button
          variant="link"
          size="sm"
          onClick={handleFavoriteClick}
          disabled={isUpdatingFavorite}
          className="p-0 text-decoration-none"
        >
          {/* Show filled heart if favorite, empty heart if not */}
          {album.isFavorite ? (
            <FaHeart className="text-danger" />
          ) : (
            <FaRegHeart className="text-muted" />
          )}
        </Button>
      </Card.Header>

      {/* Card body with album details */}
      <Card.Body className="d-flex flex-column">
        {/* Album description */}
        <Card.Text className="flex-grow-1">
          {album.description || "No description available."}
        </Card.Text>

        

        {/* Action buttons */}
        <div className="d-flex gap-2">
          {/* View More button - links to the single album page */}
          {showViewMore && (
            <Link
              to={`/albums/${album.id}`}
              className="btn btn-outline-primary btn-sm flex-grow-1"
            >
              View More
            </Link>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}

export default AlbumCard;