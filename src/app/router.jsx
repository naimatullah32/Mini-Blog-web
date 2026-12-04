import { createBrowserRouter } from "react-router-dom";

import Layout from "../components/layout/Layout";
import HomePage from "../pages/HomePage";
import AboutPage from "../pages/AboutPage";
import PostDetails from "../features/posts/pages/postDetails";
import CreatePostPage from "../features/posts/pages/CreatePostPage";
import EditPostPage from "../features/posts/pages/EditPostPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,

    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
      {
        path: "posts/:id",
        element: <PostDetails />,
      },
      {
        path: "posts/new",
        element: <CreatePostPage/>
      },
      {
        path: "posts/:id/edit",
        element:<EditPostPage/>
      }
    ],
  },
]);

export default router;