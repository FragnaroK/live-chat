import 'normalize.css'
import './index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faPaperPlane, faUser } from '@fortawesome/free-regular-svg-icons'

library.add(faPaperPlane, faUser)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
