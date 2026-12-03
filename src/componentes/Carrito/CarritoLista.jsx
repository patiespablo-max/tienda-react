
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
      <section className="carrito-vacio">
        <h1>Tu carrito está vacío</h1>
        <p>Todavía no agregaste productos.</p>
        <Link to="/productos" className="boton">
          Ver productos
        </Link>
      </section>
    )
  }

  return (
    <main className="carrito-contenedor">

      <div className="carrito-encabezado">
        <h1>Mi carrito</h1>
        <span>{totalItems} productos</span>
      </div>

      <div className="carrito-layout">

        {/* LISTA DE PRODUCTOS */}
        <section className="carrito-productos">

          {cart.map((item) => (
            <article key={item.id} className="carrito-item">

              <div className="carrito-imagen">
                <img src={item.imagen} alt={item.nombre} />
              </div>

              <div className="carrito-producto-info">
                <h3>{item.nombre}</h3>

                <p className="carrito-precio-unitario">
                  {formatearPrecio(item.precio)} c/u
                </p>

                <button
                  className="carrito-eliminar"
                  onClick={() => removeFromCart(item.id)}
                >
                  Eliminar
                </button>
              </div>

              <div className="carrito-producto-compra">

                <div className="carrito-cantidad">
                  <button
                    onClick={() => agregarEliminarElemento(item.id)}
                    disabled={item.cantidad <= 1}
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

                <div className="carrito-subtotal">
                  <span>Subtotal</span>
                  <strong>
                    {formatearPrecio(item.precio * item.cantidad)}
                  </strong>
                </div>

                <button
                  className="carrito-quitar"
                  onClick={() => removeFromCart(item.id)}
                  aria-label={`Quitar ${item.nombre}`}
                  title="Quitar producto"
                >
                  ✕
                </button>

              </div>

            </article>
          ))}

          <button
            className="carrito-vaciar"
            onClick={clearCart}
          >
            Vaciar carrito
          </button>

        </section>

        {/* RESUMEN DE COMPRA */}
        <aside className="carrito-resumen">

          <h2>Resumen de compra</h2>

          <div className="resumen-linea">
            <span>Productos</span>
            <span>{totalItems}</span>
          </div>

          <div className="resumen-linea resumen-total">
            <strong>Total</strong>
            <strong>{formatearPrecio(totalPrecio)}</strong>
          </div>

          <button
            className="carrito-finalizar"
            onClick={finalizarCompra}
          >
            FINALIZAR COMPRA
          </button>

          <Link to="/productos" className="carrito-seguir">
            Seguir comprando
          </Link>

        </aside>

      </div>
    </main>
  )
}

export default Carrito
