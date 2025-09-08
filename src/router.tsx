import AllAlbumsPage from "./pages/AllAlbumsPage";
import HomePage from "./pages/HomePage";
import Layout from "./components/Layout";
import { createBrowserRouter } from "react-router-dom";
import ContactPage from "./pages/ContactPage";
import FavoritesPage from "./pages/FavoritesPage";
import SingleAlbumPage from "./pages/SingleAlbumPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        // Home page route - this is the default page (index: true)
        index: true,
        element: <HomePage />,
      },
      {
        // All albums page - shows a list of all albums in the collection
        path: "albums",
        element: <AllAlbumsPage />,
      },
      {
        // All albums page - shows a list of all favorited albums in the collection
        path: "favorites",
        element: <FavoritesPage />,
      },
      {
        // Single album page - shows details of one specific album
        // The :id part is a URL parameter that will contain the album ID
        path: "albums/:id",
        element: <SingleAlbumPage />,
      },
      {
        // Contact page - shows contact information
        path: "contact",
        element: <ContactPage />,
      },
    ],
  },
]);