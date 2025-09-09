// Import React Bootstrap components for styling
import {
  Alert,
  Button,
  Col,
  Form,
  Modal,
  Row,
} from "react-bootstrap";
// Import icons from react-icons
import {
  FaArrowLeft,
  FaEdit,
  FaHeart,
  FaRegHeart,
  FaTrash,
} from "react-icons/fa";
// Import React hooks for managing component state
import { useEffect, useState } from "react";
// Import React Router components for navigation
import { useNavigate, useParams } from "react-router-dom";

// Import our custom components
import LoadingSpinner from "../components/LoadingSpinner";

// Define the Album interface for TypeScript
interface Album {
  isFavorite: any;
  id: number;
  album: string;
  artist: string;
  year: number;
  description: string;
  imgUrl: string; 
  favorite: boolean;
  createdAt: string;
  updatedAt: string;
}

// SingleAlbumePage component - displays a single album with edit/delete options
function SingleAlbumPage() {
  // Get the Album ID from the URL parameters
  const { id } = useParams<{ id: string }>();

  // Navigation hook to redirect after actions
  const navigate = useNavigate();

  // State to store the album data
  const [album, setAlbum] = useState<Album | null>(null);

  // State to track if we're loading the album
  const [isLoading, setIsLoading] = useState(true);

  // State to store any error messages
  const [error, setError] = useState("");

  // State to control the edit modal
  const [showEditModal, setShowEditModal] = useState(false);

  // State to control the delete confirmation modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // State to track if we're currently saving changes
  const [isSaving, setIsSaving] = useState(false);

  // State to track if we're currently deleting
  const [isDeleting, setIsDeleting] = useState(false);

  // State to store the edit form data
  const [editFormData, setEditFormData] = useState({
    album: "",
    artist: "",
    year: "",
    description: "",
    imgUrl: "",
  });

  // useEffect hook runs when the component mounts or when the ID changes
  useEffect(() => {
    // Function to fetch a single album from the API
    const fetchAlbum = async () => {
      if (!id) return;

      try {
        // Make API call to get the specific album
        const response = await fetch(
          `https://68bf84b89c70953d96efbb84.mockapi.io/albums/${id}`
        );

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("Album not found");
          }
          throw new Error("Failed to fetch album");
        }

        const albumData = await response.json();
        setAlbum(albumData);

        // Also set the edit form data
        setEditFormData({
          album: albumData.album,
          artist: albumData.artist,
          year: albumData.year,
          description: albumData.description,
          imgUrl: albumData.imgUrl || "",
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load album");
        console.error("Error fetching album:", err);
      } finally {
        setIsLoading(false);
      }
    };

    // Call the function to fetch album
    fetchAlbum();
  }, [id]); // Dependency array includes id, so this runs when id changes

  // Function to handle favorite toggle
  const handleFavoriteToggle = async () => {
    if (!album) return;

    try {
      // Make API call to update favorite status
      const response = await fetch(
        `https://68bf84b89c70953d96efbb84.mockapi.io/albums/${album.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...album,
            isFavorite: !album.isFavorite,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update favorite status");
      }

      // Update the local state to reflect the change
      setAlbum((prev) =>
        prev ? { ...prev, isFavorite: !prev.isFavorite } : null
      );
    } catch (err) {
      console.error("Error updating favorite status:", err);
    }
  };

  // Function to handle edit form input changes
  const handleEditInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Function to handle edit form submission
  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!album) return;

    setIsSaving(true);

    try {
      // Make API call to update the album
      const response = await fetch(
        `https://68bf84b89c70953d96efbb84.mockapi.io/albums/${album.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...editFormData,
            album: editFormData.album,
            artist: editFormData.artist,
            year: parseInt(editFormData.year),
            description: editFormData.description,
            imgUrl: album.imgUrl,
            isFavorite: album.isFavorite,
            createdAt: album.createdAt,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update album");
      }

      const updatedAlbum = await response.json();
      setAlbum(updatedAlbum);
      setShowEditModal(false);
    } catch (err) {
      console.error("Error updating album:", err);
    } finally {
      setIsSaving(false);
    }
  };

  // Function to handle album deletion
  const handleDelete = async () => {
    if (!album) return;

    setIsDeleting(true);

    try {
      // Make API call to delete the album
      const response = await fetch(
        `https://68bf84b89c70953d96efbb84.mockapi.io/albums/${album.id}`,
        {
          method: "DELETE",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete album");
      }

      // Redirect to albums page after successful deletion
      navigate("/albums");
    } catch (err) {
      console.error("Error deleting album:", err);
    } finally {
      setIsDeleting(false);
      setShowDeleteModal(false);
    }
  };

  return (
    // Main content for the single album page
    <>
      {/* Back button */}
      <Row className="mb-3">
        <Col>
          <Button
            variant="outline-secondary"
            onClick={() => navigate("/albums")}
            className="d-flex align-items-center gap-2"
          >
            <FaArrowLeft />
            Back to Albums
          </Button>
        </Col>
      </Row>

      {/* Show loading spinner while fetching album */}
      {isLoading && <LoadingSpinner />}

      {/* Show error message if there's an error */}
      {error && <Alert variant="danger">{error}</Alert>}

      {/* Show album details if loaded successfully */}
      {!isLoading && !error && album && (
        <Row>
          <Col lg={4} className="mb-4 position-relative">
            <img
              src={album.imgUrl}
              alt={album.album}
              className="img-fluid rounded"
              style={{
                width: "100%",
                maxHeight: "600px",
                objectFit: "cover",
              }}
            />
            <div className="d-flex gap-2 mt-3 justify-content-center">
              <Button
                variant="outline-danger"
                size="sm"
                onClick={handleFavoriteToggle}
                className="d-flex align-items-center gap-1"
              >
                {album.isFavorite ? <FaHeart /> : <FaRegHeart />}
                {album.isFavorite ? "Favorited" : "Favorite"}
              </Button>
              <Button
                variant="outline-primary"
                size="sm"
                onClick={() => setShowEditModal(true)}
                className="d-flex align-items-center gap-1"
              >
                <FaEdit />
                Edit
              </Button>
              <Button
                variant="outline-danger"
                size="sm"
                onClick={() => setShowDeleteModal(true)}
                className="d-flex align-items-center gap-1"
              >
                <FaTrash />
                Delete
              </Button>
            </div>
          </Col>
          <Col lg={8}>
            <div>
              <h1 className="mb-2">{album.album}</h1>
              <h4 className="text-muted mb-0">{album.artist}</h4>
              <p className="text-muted mb-0">{album.year}</p>
              <p>{album.description}</p>
            </div>
          </Col>
        </Row>
      )}

      {/* Edit Album Modal */}
      <Modal
        show={showEditModal}
        onHide={() => setShowEditModal(false)}
        size="lg"
      >
        <Modal.Header closeButton>
          <Modal.Title>Edit Album</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleEditSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Album Title *</Form.Label>
              <Form.Control
                type="text"
                name="album"
                value={editFormData.album}
                onChange={handleEditInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Album Artist *</Form.Label>
              <Form.Control
                type="text"
                name="artist"
                value={editFormData.artist}
                onChange={handleEditInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Album Year *</Form.Label>
              <Form.Control
                type="number"
                name="year"
                value={editFormData.year}
                onChange={handleEditInputChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                name="description"
                value={editFormData.description}
                onChange={handleEditInputChange}
                rows={3}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                type="url"
                name="imgUrl"
                value={editFormData.imgUrl}
                onChange={handleEditInputChange}
                placeholder="https://example.com/album-image.jpg"
              />
              <Form.Text className="text-muted">
                Optional: Add a URL to an image of your album entry.
              </Form.Text>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleEditSubmit}
            disabled={isSaving}
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Delete Album</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>
            Are you sure you want to delete "{album?.album}"? This action
            cannot be undone.
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
            Cancel
          </Button>
          <Button variant="danger" onClick={handleDelete} disabled={isDeleting}>
            {isDeleting ? "Deleting..." : "Delete Album"}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default SingleAlbumPage;