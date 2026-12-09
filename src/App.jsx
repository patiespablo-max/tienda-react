import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './componentes/Layout/Layout.jsx'
import Home from './componentes/Paginas/Home.jsx'
import Productos from './componentes/Paginas/Productos.jsx'
import ProductoDetalle from './componentes/Paginas/ProductoDetalle.jsx'
import CarritoLista from './componentes/Carrito/CarritoLista.jsx'
import NotFound from './componentes/Paginas/NotFound.jsx'
import ItemDetailContainer from './componentes/Productos/ItemDetailContainer.jsx'
import { CartProvider } from './componentes/Context/CarritoContext.jsx'
import AltaProducto  from './componentes/Productos/FormularioProducto.jsx'
import Login from './componentes/Paginas/Login.jsx'                    
import Register from './componentes/Paginas/FormularioRegistro.jsx';
import Perfil from './componentes/Paginas/Perfil.jsx'                  
import ProtectedRoute from './componentes/ProtectedRoute.jsx'    
function App() {
  return (
   <CartProvider>
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        {/* Rutas públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos mensaje="Productos Destacados" />} />
        <Route path="/destacados" element={<Productos mensaje="Todos los Productos" />} />
        <Route path="/producto/:id" element={<ItemDetailContainer />} />
        <Route path="/productos/:id" element={<ProductoDetalle />} />
        <Route path="/carrito" element={<CarritoLista />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Register />} />

        {/* Rutas protegidas: solo con usuario logueado */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin/productos/nuevo" element={<AltaProducto />} />
          <Route path="/admin/productos/editar/:id" element={<AltaProducto />} />   {/* 👈 nueva */}
          <Route path="/perfil" element={<Perfil />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
</CartProvider>
  )
}

export default App