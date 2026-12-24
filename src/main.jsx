import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { InitialData, initialDataFromWindow } from './components/ui'
import { inject } from '@vercel/analytics'
import './fonts.css'
import './styles.css'

// Cookieless page counts (Vercel Web Analytics). Does nothing outside production.
inject()

const root = document.getElementById('root')
const app = (
  <React.StrictMode>
    <InitialData.Provider value={initialDataFromWindow()}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </InitialData.Provider>
  </React.StrictMode>
)

// Prerendered pages arrive with markup inside #root and are hydrated.
// The app shell (unknown listing URLs, local dev) arrives empty and is rendered.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
