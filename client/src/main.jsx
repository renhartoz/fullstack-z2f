import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App.jsx'
import Home from './pages/Home'
import Product from './pages/Product'
import Login from './pages/Login'
import Register from './pages/Register'

import {
    RouterProvider,
    createBrowserRouter,
} from "react-router-dom";

export const routes = [
    {
        path: "/",
        element: <App />,
        children: [
          {path: "", element: <Home/>},
          {path: "product", element: <Product/>},
          {path: "about", element: <Product/>}
        ]
    },
    {
        path: "/login",
        element: <Login />,
    },
    {
        path: "/register",
        element: <Register />,
    },
];

const router = createBrowserRouter(routes);

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>
);
