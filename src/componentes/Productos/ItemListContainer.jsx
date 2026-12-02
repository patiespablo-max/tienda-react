
import { useEffect, useState } from 'react'
import Item from './Item.jsx'

function ItemListContainer() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  // Estado de la categoría seleccionada
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todos')

  // Categorías disponibles
  const categorias = [
    'Todos',
    'Anteojos de sol',
    'Anteojos recetados',
    'Deportivos',
    'Infantiles',
    'Accesorios'
  ]

  useEffect(() => {
    fetch('data/productos.json')
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('No se pudieron cargar los productos')
        }
        return respuesta.json()
      })
      .then((datos) => setProductos(datos))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [])

  if (cargando) return <p className="aviso">Cargando productos...</p>
  if (error) return <p className="aviso aviso-error">{error}</p>

  // Filtramos los productos según la categoría seleccionada
  const productosFiltrados =
    categoriaSeleccionada === 'Todos'
      ? productos
      : productos.filter(
          (producto) => producto.categoria === categoriaSeleccionada
        )

  return (
    <div>
      {/* Barra de navegación por categorías */}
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

      {/* Listado de productos filtrados */}
      {productosFiltrados.length > 0 ? (
        <div className="item-lista">
          {productosFiltrados.map((producto) => (
            <Item key={producto.id} {...producto} />
          ))}
        </div>
      ) : (
        <p className="aviso">
          No hay productos en esta categoría.
        </p>
      )}
    </div>
  )
}

export default ItemListContainer
