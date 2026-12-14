import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Home from './components/Home/Home'
import Blog from './components/Blog/Blog'
import WhoAreWe from './components/WhoAreWe/WhoAreWe'
import BlogDetails from './components/BlogDetails/BlogDetails'
import NotFound from './components/NotFound/NotFound'
import "bootstrap/dist/css/bootstrap.min.css"
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout.jsx'

let router =createBrowserRouter([
  {path: "/", element:<Layout />, children:[
    {
      index: true,
      element: <Home />
    },
    {
      path: "/Home",
      element: <Home />
    },
    {
      path: "/blog",
      element: <Blog />
    },
    {
      path: "/blog/:id",
      element: <BlogDetails />
    },
    {
      path: "/who-are-we",
      element: <WhoAreWe />
    },
    {
      path: "*",
      element: <NotFound />
    }
  ]
}
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
