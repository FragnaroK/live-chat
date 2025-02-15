import 'normalize.css'
import '@App/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@App'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faPaperPlane, faUser } from '@fortawesome/free-regular-svg-icons'
import { SettingsProvider } from '@Context/SettingsProvider'
import { UserProvider } from '@Context/UserProvider'
import { ErrorBoundary } from 'react-error-boundary'
import { ErrorDialog } from './components/fallbacks/ErrorDialog';

library.add(faPaperPlane, faUser);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary fallbackRender={ErrorDialog}>
      <UserProvider>
        <SettingsProvider>
          <App />
        </SettingsProvider>
      </UserProvider>
    </ErrorBoundary>
  </StrictMode>,
)
