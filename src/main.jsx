import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { AuthProvider } from './componentes/Context/AuthContext.jsx'
import './componentes/Styles/Styles.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import './componentes/Styles/Styles.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
createRoot(document.getElementById('root')).render(
 <StrictMode>
      <AuthProvider>
        <App />
      </AuthProvider>
  </StrictMode>,
)
