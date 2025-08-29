import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../layout/rootLayout";
import { HomePage } from "../layout/homeLayout";
import CatalogPage from "../layout/catalogLayout";


export const router = createBrowserRouter([
    {
        path: "/",
        element: <RootLayout />,
        children: [
            {
                path: "/",
                element: <HomePage />
            },
            {
                path: "/catalog",
                element: <CatalogPage />
            }
        ]
    }
])