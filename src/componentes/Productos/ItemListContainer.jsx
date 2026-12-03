
import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../../firebase/config'
import Item from './Item.jsx'

// Importamos las imágenes locales
const imagenes = {
  7891318420146: '/imagenes/7891318420146.jpg',
  deportivos: '/imagenes/7891318420146.jpg',
  barcelona: '/imagenes/7891318420146.jpg',
  OK910224: '/imagenes/OK910224.jpg',
  OK910205: '/imagenes/OK910205.jpg',
  BIOFINITYTORXR :  '/imagenes/BIOFINITYTORXR.jpg',
  ACUOASYSTORIC :'/imagenes/ACUOASYSTORIC.jpg',
  125210 :'/imagenes/125210.jpg',
  WK213002 :'/imagenes/WK213002.jpg'
}



function ItemListContainer() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const [categoriaSeleccionada, setCategoriaSeleccionada] =
    useState('Todos')

  const categorias = [
    'Todos',
    'Anteojos de Sol',
    'Armazones de Receta',
    'Lentes de Contacto'
  ]

  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const productosDb = collection(db, 'producto')
        const respuesta = await getDocs(productosDb)
            console.log("Cantidad de docs:", respuesta.size);
  console.log('Producto:', respuesta.nombre)
  console.log('Clave Firebase:', respuesta.imagen)
  console.log('Ruta encontrada:', imagenes[respuesta.imagen])
        const productosFirebase = respuesta.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
          imagen: imagenes[doc.data().imagen]
        }))

        setProductos(productosFirebase)
      console.log("Cantidad de docs:", respuesta.size);

      } catch (err) {
        setError('No se pudieron cargar los productos')
        console.error(err)

      } finally {
        setCargando(false)
      }
    }

    obtenerProductos()
  }, [])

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
