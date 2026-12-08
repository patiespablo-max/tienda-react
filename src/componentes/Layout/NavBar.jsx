import { Link } from 'react-router-dom'
import Carrito from '../Carrito/Carrito'
import { useAuth } from '../Context/AuthContext'

const ADMIN_EMAIL = "admin@gmail.com"

function NavBar() {
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    try {
      await logout()
    } catch (err) {
      console.error("Error al cerrar sesión:", err)
    }
  }

  return (
    <nav className="navbar" aria-label="Navegación principal">
      <ul className="navbar-lista">
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/productos">Productos</Link></li>
        <li><Carrito /></li>

        {user?.email === ADMIN_EMAIL && (
          <li><Link to="/admin/productos/nuevo">Alta de producto</Link></li>
        )}

        {user ? (
          <>
            <li><span style={{ color: "white" }}>{user.email}</span></li>
            <li><button onClick={handleLogout}>Cerrar sesión</button></li>
          </>
        ) : (
          <li><Link to="/login">Iniciar sesión</Link></li>
        )}
      </ul>
    </nav>
  )
}

export default NavBar