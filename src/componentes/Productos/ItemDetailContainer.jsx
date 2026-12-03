
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import ItemDetail from './ItemDetail.jsx'
// import { imagenes } from '../../data/imagenes'

// // Importamos las imágenes locales
// const imagenes = {
//   7891318420146: '/imagenes/7891318420146.jpg',
//   deportivos: '/imagenes/7891318420146.jpg',
//   // infantiles: '/imagenes/infantiles.jpg',
//   barcelona: '/imagenes/7891318420146.jpg',
//   OK910224: '/imagenes/OK910224.jpg',
// }


 const imagenes = {
  OK910224: [
    '/imagenes/OK910224.jpg',
    '/imagenes/OK910224-lateral.jpg',
    '/imagenes/OK910224-detalle.jpg'
  ],

  7891318420146: [
    '/imagenes/7891318420146.jpg',
    '/imagenes/7891318420146-lateral.jpg',
    '/imagenes/7891318420146-detalle.jpg'

  ],

  OK910205: [
      '/imagenes/OK910205.jpg',
      '/imagenes/OK910205-lateral.jpg',
      '/imagenes/OK910205-detalle.jpg'

    ],

  BIOFINITYTORXR: [
      '/imagenes/BIOFINITYTORXR.jpg',
      '/imagenes/BIOFINITYTORXR-detalle.jpg',
    ],

      ACUOASYSTORIC: [
      '/imagenes/ACUOASYSTORIC.jpg',
    ],

      125210: [
      '/imagenes/125210.jpg',
      '/imagenes/125210-detalle.jpg',
      '/imagenes/125210-lateral.jpg',

    ],

        WK213002: [
      '/imagenes/WK213002.jpg',
      '/imagenes/WK213002-detalle.jpg',
      '/imagenes/WK213002-lateral.jpg',

    ],
}

function ItemDetailContainer() {
  const { id } = useParams()

  const [producto, setProducto] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const obtenerProducto = async () => {
      try {
        setCargando(true)
        setError(null)

        // Referencia al documento específico
        const productoDb = doc(db, 'producto', id)

        // Obtener documento de Firebase
        const respuesta = await getDoc(productoDb)

        if (respuesta.exists()) {
          const datos = respuesta.data()
 console.log('Producto:', datos.nombre)
  console.log('Clave Firebase:', datos.imagen)
  console.log('Ruta encontrada:', imagenes[datos.imagen])

setProducto({
  ...datos,
  id: respuesta.id,
  imagen: imagenes[datos.imagen]?.[0] ?? imagenes[datos.imagen],
  imagenes: imagenes[datos.imagen]
    ? Array.isArray(imagenes[datos.imagen])
      ? imagenes[datos.imagen]
      : [imagenes[datos.imagen]]
    : []
})
        } else {
          setProducto(null)
        }

      } catch (err) {
        setError('No se pudo cargar el producto')
        console.error(err)

      } finally {
        setCargando(false)
      }
    }

    obtenerProducto()
  }, [id])

  if (cargando) return <p className="aviso">Cargando producto...</p>
  if (error) return <p className="aviso">{error}</p>
  if (!producto) return <p className="aviso">No encontramos ese producto.</p>

  return <ItemDetail producto={producto} />
}

export default ItemDetailContainer
