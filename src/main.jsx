import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { RouterProvider, createBrowserRouter } from 'react-router'
import routes from './routes/index.jsx'
const router = createBrowserRouter(routes)
hydrateRoot(
  document.getElementById('root'),
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
)

