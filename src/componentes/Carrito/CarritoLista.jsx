
import { Link } from 'react-router-dom'
import { useCart } from '../Context/CarritoContext.jsx'
import { formatearPrecio } from '../../utils/formatearPrecio.js'

function Carrito() {
  const {
    cart,
    addToCart,
    agregarEliminarElemento,
    removeFromCart,
    clearCart,
    totalItems,
    totalPrecio
  } = useCart()

  const finalizarCompra = () => {
    alert('¡Gracias por tu compra!')
    clearCart()
  }

  if (cart.length === 0) {
    return (
      <section className="aviso">
        <h1>Tu carrito está vacío</h1>
        <p>Todavía no agregaste productos.</p>
        <Link to="/productos" className="boton">
          Ver productos
        </Link>
      </section>
    )
  }

  return (
    <section>
      <h1 className="titulo-pagina">
        Carrito ({totalItems})
      </h1>

      <ul className="carrito-lista">
        {cart.map((item) => (
          <li key={item.id} className="carrito-item">

            <img src={item.imagen} alt={item.nombre} />

            <div className="carrito-item-info">
              <h3>{item.nombre}</h3>

              <p>{formatearPrecio(item.precio)} c/u</p>

              <div className="cantidad-controles">
                <button
                  onClick={() => agregarEliminarElemento(item.id)}
                  aria-label="Restar una unidad"
                >
                  −
                </button>

                <span>{item.cantidad}</span>

                <button
                  onClick={() => addToCart(item, 1)}
                  disabled={item.cantidad >= item.stock}
                  aria-label="Agregar una unidad"
                >
                  +
                </button>
              </div>
            </div>

            <strong>
              {formatearPrecio(item.precio * item.cantidad)}
            </strong>

            <button
              className="carrito-quitar"
              onClick={() => removeFromCart(item.id)}
              aria-label={`Quitar ${item.nombre}`}
            >
              ✕
            </button>

          </li>
        ))}
      </ul>

      <div className="carrito-resumen">
        <p>
          Total: <strong>{formatearPrecio(totalPrecio)}</strong>
        </p>

        <div className="carrito-acciones">
          <button
            className="boton boton-secundario"
            onClick={clearCart}
          >
            Vaciar carrito
          </button>

          <button
            className="boton"
            onClick={finalizarCompra}
          >
            Finalizar compra
          </button>
        </div>
      </div>
    </section>
  )
}

export default Carrito
