
import { useEffect, useState } from 'react'
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import Item from './Item.jsx'
import { Link } from 'react-router-dom'
import { useAuth } from '../Context/AuthContext'

// Importamos las imágenes locales
const imagenes = {
  7891318420146: '/imagenes/7891318420146.jpg',
  deportivos: '/imagenes/7891318420146.jpg',
  barcelona: '/imagenes/7891318420146.jpg',
  OK910224: '/imagenes/OK910224.jpg',
  OK910205: '/imagenes/OK910205.jpg',
  BIOFINITYTORXR: '/imagenes/BIOFINITYTORXR.jpg',
  ACUOASYSTORIC: '/imagenes/ACUOASYSTORIC.jpg',
  125210: '/imagenes/125210.jpg',
  WK213002: '/imagenes/WK213002.jpg'
}


const ADMIN_EMAIL = 'admin@gmail.com'
function ItemListContainer() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const [categoriaSeleccionada, setCategoriaSeleccionada] =
    useState('Todos')
  const { user } = useAuth()
  const esAdmin = user?.email === ADMIN_EMAIL
  const categorias = [
    'Todos',
    'Anteojos de Sol',
    'Armazones de Receta',
    'Lentes de Contacto'
  ]

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const respuesta = await getDocs(collection(db, 'producto'))
        const productosFirebase = respuesta.docs.map((d) => ({
          ...d.data(),
          id: d.id,
          imagen: imagenes[d.data().imagen]
        }))
        setProductos(productosFirebase)
      } catch (err) {
        setError('No se pudieron cargar los productos')
        console.error(err)
      } finally {
        setCargando(false)
      }
    }
    obtenerProductos()
  }, [])


  const eliminar = async (id, nombre) => {
    if (!window.confirm(`¿Seguro que querés eliminar "${nombre}"?`)) return
    try {
      await deleteDoc(doc(db, 'producto', id))
      setProductos((prev) => prev.filter((p) => p.id !== id))
    } catch (err) {
      console.error('Error al eliminar:', err)
      alert('No se pudo eliminar el producto.')
    }
  }

  if (cargando) return <p className="aviso">Cargando productos...</p>

  if (error) return <p className="aviso aviso-error">{error}</p>

  const productosFiltrados =
    categoriaSeleccionada === 'Todos'
      ? productos
      : productos.filter(
        (producto) => producto.categoria === categoriaSeleccionada
      )

  return (
    <div>
      <nav className="categorias">
        {categorias.map((categoria) => (
          <button
            key={categoria}
            className={
              categoriaSeleccionada === categoria
                ? 'categoria-btn activo'
                : 'categoria-btn'
            }
            onClick={() => setCategoriaSeleccionada(categoria)}
          >
            {categoria}
          </button>
        ))}
      </nav>

      {productosFiltrados.length > 0 ? (
        <div className="item-lista">
          {productosFiltrados.map((producto) => (
            <div key={producto.id} className="item-con-acciones">          {/* 👈 envoltorio */}
              <Item {...producto} />

              {esAdmin && (
                <div className="item-acciones-admin">
                  <Link
                    to={`/admin/productos/editar/${producto.id}`}
                    className="btn btn-sm btn-outline-primary"
                    title="Editar"
                  >
                    <i className="bi bi-pencil"></i>
                  </Link>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => eliminar(producto.id, producto.nombre)}
                    title="Eliminar"
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="aviso">No hay productos en esta categoría.</p>
      )}
    </div>
  )
}

export default ItemListContainer