import 'normalize.css'
import '@App/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@App'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faPaperPlane, faUser } from '@fortawesome/free-regular-svg-icons'
import { ErrorBoundary } from 'react-error-boundary'
import { ErrorDialog } from '@Component/fallback/ErrorDialog';
import { Providers } from '@Context/Providers';
import { faEnvelope, faExternalLink } from '@fortawesome/free-solid-svg-icons'

library.add(faPaperPlane, faUser, faExternalLink, faEnvelope);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary fallbackRender={ErrorDialog}>
      <Providers>
        <App />
      </Providers>
    </ErrorBoundary>
  </StrictMode>,
)
