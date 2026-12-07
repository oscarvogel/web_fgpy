import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import Home from './pages/Home.tsx'
import ServicePage from './pages/ServicePage.tsx'
import NotFound from './pages/NotFound.tsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Home /> },
      { path: 'servicios/:slug', element: <ServicePage /> },
    ],
  },
])

const root = createRoot(document.getElementById('root')!)

root.render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)

// Si el HTML viene prerenderizado, recién ahora se muestra: así no se ve el
// estado final antes de que arranquen las animaciones.
requestAnimationFrame(() => {
  requestAnimationFrame(() => document.documentElement.classList.remove('js-loading'))
})
