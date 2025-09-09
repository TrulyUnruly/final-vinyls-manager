// Import React Bootstrap components for styling
import { Alert, Button, Form, Modal } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
// Import React hooks for managing component state
import { useState } from "react";

// Define the props interface for TypeScript
interface NewAlbumModalProps {
  show: boolean; // Whether the modal is visible
  onHide: () => void; // Function to close the modal
}

// NewAlbumModal component for creating new albums
function NewAlbumModal({ show, onHide }: NewAlbumModalProps) {

  // Navigation hook to redirect after actions
const navigate = useNavigate();

  // State to store the form data
  // We use an object to store all the album fields
  const [formData, setFormData] = useState({
    album: "",
    artist: "",
    year: "",
    description: "",
    imgUrl: "",
    });

  // State to track if we're currently saving the album (for loading state)
  const [isLoading, setIsLoading] = useState(false);

  // State to store any error messages
  const [error, setError] = useState("");

  // Function to handle form input changes
  // This updates the formData state when user types in any field
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev, // Keep all existing values
      [name]: value, // Update only the changed field
    }));
  };

  // Function to handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent the default form submission behavior

    // Reset error state
    setError("");
    setIsLoading(true);

    try {
      // Make API call to create new album
      const response = await fetch(
        "https://68bf84b89c70953d96efbb84.mockapi.io/albums",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...formData,
            year: parseInt(formData.year),
            isFavorite: false,
            createdAt: new Date().toISOString(),
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create album");
      }

      const newAlbum = await response.json();

      // Reset form and close modal on success
      setFormData({
        album: "",
        artist: "",
        year: "",
        description: "",
        imgUrl: "",
      });
      onHide();
    // Navigate to the single album page using the new album's ID
      navigate(`/albums/${newAlbum.id}`);
      
    } catch (err) {
      setError("Failed to create album. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    // Modal component that can be shown/hidden
    <Modal show={show} onHide={onHide} size="lg">

  {/* Form for creating new album */}
        <Form onSubmit={handleSubmit}>

      {/* Modal header with title and close button */}
      <Modal.Header closeButton>
        <Modal.Title>Add New Album</Modal.Title>
      </Modal.Header>

      {/* Modal body contains the form */}
      <Modal.Body>
        {/* Show error message if there's an error */}
        {error && <Alert variant="danger">{error}</Alert>}

          {/* Album title field */}
          <Form.Group className="mb-3">
            <Form.Label>Album Title</Form.Label>
            <Form.Control
              type="text"
              name="album"
              value={formData.album}
              onChange={handleInputChange}
              required
              placeholder="Enter album title"
            />
          </Form.Group>

          {/* Album artist field */}
          <Form.Group className="mb-3">
            <Form.Label>Album Artist</Form.Label>
            <Form.Control
              type="text"
              name="artist"
              value={formData.artist}
              onChange={handleInputChange}
              required
              placeholder="Enter album artist"
            />
          </Form.Group>

            {/* Album year field */}
            <Form.Group className="mb-3">
            <Form.Label>Album Year</Form.Label>
            <Form.Control
                type="number"
                name="year"
                value={formData.year}
                onChange={handleInputChange}
                required
                placeholder="Enter album year"
            />
            </Form.Group>


          {/* Album description field */}
          <Form.Group className="mb-3">
            <Form.Label>Album Description</Form.Label>
            <Form.Control
              as="textarea"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={3}
              placeholder="Brief description of the album"
            />
          </Form.Group>

          {/* Album image URL field */}
          <Form.Group className="mb-3">
            <Form.Label>Image URL</Form.Label>
            <Form.Control
              type="url"
              name="imgUrl"
              value={formData.imgUrl}
              onChange={handleInputChange}
              placeholder="https://example.com/album-image.jpg"
            />
            <Form.Text className="text-muted">
              Optional: Add a URL to an image of your album
            </Form.Text>
          </Form.Group>
        </Modal.Body>

    <Modal.Footer>
         {/* Cancel button - closes the modal */}
        <Button variant="secondary" onClick={onHide}>
          Cancel
        </Button>

        {/* Save button - submits the form */}
        <Button 
        variant="primary" 
        type="submit"
        disabled={isLoading}>
          {isLoading ? "Saving..." : "Save Album"}
        </Button>
    </Modal.Footer>
        </Form>
</Modal>
  );
}

export default NewAlbumModal;