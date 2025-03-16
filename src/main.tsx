import 'normalize.css'
import '@Style/global/variables.css'
import '@Style/global/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ErrorBoundary } from 'react-error-boundary'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faPaperPlane, faUser } from '@fortawesome/free-regular-svg-icons'
import { faEnvelope, faExternalLink } from '@fortawesome/free-solid-svg-icons'
import { Providers } from '@App/providers/Providers';
import { ErrorDialog } from '@App/components/modals/ErrorDialog';
import App from '@App'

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
