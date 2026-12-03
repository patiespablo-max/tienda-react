
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../Context/CarritoContext'
// import './ItemDetail.css'

function ItemDetail({ producto }) {
  const [cantidad, setCantidad] = useState(1)
  const [imagenSeleccionada, setImagenSeleccionada] = useState(0)
  const [agregado, setAgregado] = useState(false)

  const { addToCart } = useCart()

  // Si hay varias imágenes, las mostramos.
  // Si hay una sola, utilizamos producto.imagen.
  const galeria = producto.imagenes?.length
    ? producto.imagenes
    : [producto.imagen]

  const restar = () => {
    if (cantidad > 1) setCantidad(cantidad - 1)
  }

  const sumar = () => {
    if (cantidad < producto.stock) setCantidad(cantidad + 1)
  }

  const handleAgregar = () => {
    addToCart(producto, cantidad)
    setAgregado(true)
  }

  const precioFormateado = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0
  }).format(producto.precio)

  return (
    <article className="detalle-producto">

      {/* GALERÍA DE IMÁGENES */}
      <section className="detalle-galeria">

        {galeria.length > 1 && (
          <div className="detalle-miniaturas">
            {galeria.map((imagen, index) => (
              <button
                key={index}
                className={`miniatura ${imagenSeleccionada === index ? 'activa' : ''}`}
                onClick={() => setImagenSeleccionada(index)}
              >
                <img src={imagen} alt={`${producto.nombre} vista ${index + 1}`} />
              </button>
            ))}
          </div>
        )}

        <div className="detalle-imagen-principal">
          {galeria[imagenSeleccionada] && (
            <img
              src={galeria[imagenSeleccionada]}
              alt={producto.nombre}
            />
          )}
        </div>

      </section>

      {/* INFORMACIÓN DEL PRODUCTO */}
      <section className="detalle-informacion">

        <p className="detalle-marca">
          {producto.marca || 'ÓPTICA'}
        </p>

        <h1>{producto.nombre}</h1>

        {producto.codigo && (
          <p className="detalle-codigo">
            SKU: {producto.codigo}
          </p>
        )}

        <p className="detalle-precio">
          {precioFormateado}
        </p>

        <div className="detalle-separador"></div>

        <div className="detalle-descripcion">
          <h3>Características del producto</h3>
          <p>{producto.descripcion}</p>

          {producto.color && <p>Color: {producto.color}</p>}
          {producto.material && <p>Material: {producto.material}</p>}
          {producto.tipo && <p>Tipo: {producto.tipo}</p>}
          {producto.medidas && <p>Medidas: {producto.medidas}</p>}
          {producto.color && <p>Color: {producto.color}</p>}
          {producto.peso && <p>Peso: {producto.peso}</p>}

        </div>

        <div className="detalle-stock">
          {producto.stock > 0
            ? `Solo quedan ${producto.stock} unidades`
            : 'Producto sin stock'}
        </div>

        {/* SELECTOR DE CANTIDAD */}
        <div className="detalle-cantidad">
          <button onClick={restar} disabled={cantidad <= 1}>
            −
          </button>

          <span>{cantidad}</span>

          <button
            onClick={sumar}
            disabled={cantidad >= producto.stock}
          >
            +
          </button>
        </div>

        {/* BOTÓN CARRITO */}
        <button
          className="detalle-boton-carrito"
          onClick={handleAgregar}
          disabled={!producto.stock || producto.stock < 1}
        >
          AÑADIR AL CARRITO
        </button>

        {agregado && (
          <p className="detalle-confirmacion">
            ¡Producto agregado!
            {' '}
            <Link to="/carrito">Ir al carrito</Link>
          </p>
        )}

      </section>

    </article>
  )
}

export default ItemDetail
