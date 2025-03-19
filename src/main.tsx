import 'normalize.css'
import '@Style/global/variables.css'
import '@Style/global/index.css'
import { fireApp } from './config/firebase.config'
import { Const } from '@Lib/constants'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ErrorBoundary } from 'react-error-boundary'
import { Providers } from '@App/providers/Providers';
import { ErrorDialog } from '@App/components/modals/ErrorDialog';
import App from '@App'

Const.logger.d("Firebase initialized", fireApp.name);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary fallbackRender={ErrorDialog}>
      <Providers>
        <App />
      </Providers>
    </ErrorBoundary>
  </StrictMode>,
)
