
import { useState } from 'react'
import { collection, addDoc } from 'firebase/firestore'
import { useNavigate } from 'react-router-dom'
import { db } from '../../firebase/config'
import { useAuth } from "../Context/AuthContext"


const formularioInicial = {
  nombre: '',
  categoria: '',
  descripcion: '',
  imagen: '',
  color: '',
  material: '',
  medidas: '',
  peso: '',
  tipo: '',
  precio: '',
  stock: ''
}

function AltaProducto() {
  const { user }  = useAuth();
if (user?.email !=="admin@gmail.com")
   return <navigate to ="/" replace/>;

  const [producto, setProducto] = useState(formularioInicial)
  const [guardando, setGuardando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target

    setProducto({
      ...producto,
      [name]: value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    setMensaje('')
    setError('')

    const precio = Number(producto.precio)
    const stock = Number(producto.stock)

    if (!Number.isFinite(precio) || precio < 0) {
      setError('Ingresá un precio válido.')
      return
    }

    if (!Number.isInteger(stock) || stock < 0) {
      setError('El stock debe ser un número entero positivo.')
      return
    }

    try {
      setGuardando(true)

      const nuevoProducto = {
        nombre: producto.nombre.trim(),
        categoria: producto.categoria,
        descripcion: producto.descripcion.trim(),
        imagen: producto.imagen.trim(),
        color: producto.color.trim(),
        material: producto.material.trim(),
        medidas: producto.medidas.trim(),
        peso: producto.peso.trim(),
        tipo: producto.tipo.trim(),
        precio,
        stock
      }

      const referencia = await addDoc(
        collection(db, 'producto'),
        nuevoProducto
      )

      console.log('Producto creado:', referencia.id)

      setMensaje('¡Producto agregado correctamente!')
      setProducto(formularioInicial)

    } catch (err) {
      console.error('Error al guardar producto:', err)
      setError('No se pudo guardar el producto. Intentá nuevamente.')

    } finally {
      setGuardando(false)
    }
  }

  return (
    <main className="alta-producto">

      <div className="alta-encabezado">
        <h1>Alta de producto</h1>
        <p>Completá los datos para agregar un producto al catálogo.</p>
      </div>

      <form onSubmit={handleSubmit} className="alta-formulario">

        <h2>Información general</h2>

        <div className="alta-grupo">
          <label>Nombre del producto *</label>
          <input
            type="text"
            name="nombre"
            value={producto.nombre}
            onChange={handleChange}
            placeholder="Ej: RAY-BAN AVIATOR 3025L"
            required
          />
        </div>

        <div className="alta-grupo">
          <label>Categoría *</label>
          <select
            name="categoria"
            value={producto.categoria}
            onChange={handleChange}
            required
          >
            <option value="">Seleccionar categoría</option>
            <option value="Anteojos de Sol">Anteojos de Sol</option>
            <option value="Anteojos Recetados">Anteojos Recetados</option>
            <option value="Deportivos">Deportivos</option>
            <option value="Infantiles">Infantiles</option>
            <option value="Accesorios">Accesorios</option>
            <option value="Lentes de Contacto">Lentes de Contacto</option>
          </select>
        </div>

        <div className="alta-grupo">
          <label>Descripción *</label>
          <textarea
            name="descripcion"
            value={producto.descripcion}
            onChange={handleChange}
            placeholder="Descripción del producto"
            required
          />
        </div>

        <div className="alta-grupo">
          <label>Imagen (clave del archivo local) *</label>
          <input
            type="text"
            name="imagen"
            value={producto.imagen}
            onChange={handleChange}
            placeholder="Ej: 7891318420146"
            required
          />
          <small>
            Debe coincidir con una clave de tu objeto imagenes.
          </small>
        </div>

        <div className="alta-separador"></div>

        <h2>Características</h2>

        <div className="alta-grid">

          <div className="alta-grupo">
            <label>Color</label>
            <input
              name="color"
              value={producto.color}
              onChange={handleChange}
              placeholder="Ej: Dorado"
            />
          </div>

          <div className="alta-grupo">
            <label>Material</label>
            <input
              name="material"
              value={producto.material}
              onChange={handleChange}
              placeholder="Ej: Metal"
            />
          </div>

          <div className="alta-grupo">
            <label>Medidas</label>
            <input
              name="medidas"
              value={producto.medidas}
              onChange={handleChange}
              placeholder="Ej: 58-14-135"
            />
          </div>

          <div className="alta-grupo">
            <label>Peso</label>
            <input
              name="peso"
              value={producto.peso}
              onChange={handleChange}
              placeholder="Ej: 30 gramos"
            />
          </div>

          <div className="alta-grupo">
            <label>Tipo</label>
            <input
              name="tipo"
              value={producto.tipo}
              onChange={handleChange}
              placeholder="Ej: Unisex / Aro Completo"
            />
          </div>

        </div>

        <div className="alta-separador"></div>

        <h2>Precio y disponibilidad</h2>

        <div className="alta-grid">

          <div className="alta-grupo">
            <label>Precio ($) *</label>
            <input
              type="number"
              name="precio"
              value={producto.precio}
              onChange={handleChange}
              min="0"
              step="0.01"
              placeholder="1250000"
              required
            />
          </div>

          <div className="alta-grupo">
            <label>Stock *</label>
            <input
              type="number"
              name="stock"
              value={producto.stock}
              onChange={handleChange}
              min="0"
              step="1"
              placeholder="5"
              required
            />
          </div>

        </div>

        {mensaje && (
          <p className="alta-exito">{mensaje}</p>
        )}

        {error && (
          <p className="alta-error">{error}</p>
        )}

        <div className="alta-acciones">
          <button
            type="button"
            className="alta-cancelar"
            onClick={() => navigate('/productos')}
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="alta-guardar"
            disabled={guardando}
          >
            {guardando ? 'Guardando...' : 'Guardar producto'}
          </button>
        </div>

      </form>
    </main>
  )
}

export default AltaProducto
