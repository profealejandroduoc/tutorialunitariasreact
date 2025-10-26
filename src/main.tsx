import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import AppUnitarias from './AppUnitarias'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppUnitarias />
  </StrictMode>,
)
