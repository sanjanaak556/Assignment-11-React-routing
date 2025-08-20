import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Layout from "./components/Layout"
import Home from "./pages/Home"
import About from "./pages/About"
import User from "./pages/User"
import UserDetails from "./pages/Userdetails"
import NotFound from "./pages/NotFound"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/about", element: <About /> },
      { path: "/user", element: <User /> },
      { path: "/user/:id", element: <UserDetails /> },
      { path: "*", element: <NotFound /> }
    ]
  }
])

function App() {
  return <RouterProvider router={router} />
}

export default App

