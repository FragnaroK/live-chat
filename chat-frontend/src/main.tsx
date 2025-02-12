import 'normalize.css'
import '@App/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@App'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faPaperPlane, faUser } from '@fortawesome/free-regular-svg-icons'
import { SettingsProvider } from '@Context/SettingsProvider'
import { UserProvider } from '@Context/UserProvider'

library.add(faPaperPlane, faUser);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <UserProvider>
      <SettingsProvider>
        <App />
      </SettingsProvider>
    </UserProvider>
  </StrictMode>,
)
