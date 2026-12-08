/*
 * CPRG 306 - CoreSupply Online Store
 * Team: Xzander Perez, Adeeb Farzi, Lin Shi
 * Date: December 7, 2026
 * This file starts the React application in the browser.
 * It uses the root element from the Vite HTML page as input.
 * It imports the global stylesheet and main App component.
 * It renders the application inside React StrictMode.
 * It displays the store interface inside the root element.
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Mount the store interface on the root HTML element.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
