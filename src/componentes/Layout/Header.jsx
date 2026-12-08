import { Link } from 'react-router-dom'
import NavBar from './NavBar'
function Header() {
  return (
    <header className="header">
      <div className="promo-bar">3 cuotas sin interés · Envío gratis desde $80.000</div>
      <div className="header-main">
        <Link to="/" className="logo">⚡ PabloTecno</Link>
        <NavBar />
      </div>
    </header>
  )
}

export default Header
