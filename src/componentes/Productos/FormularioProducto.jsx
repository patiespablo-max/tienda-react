import { useState, useEffect } from 'react'
import { collection, addDoc, doc, getDoc, updateDoc } from 'firebase/firestore'
import { useNavigate, useParams, Navigate } from 'react-router-dom'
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

// Pasa cualquier valor a texto sin espacios (evita que .trim() falle si un campo viene vacío o como número)
const limpiar = (valor) => String(valor ?? '').trim()

function AltaProducto() {
  const { user } = useAuth()
  const { id } = useParams()
  const esEdicion = Boolean(id)
  const navigate = useNavigate()
  console.log('1. id:', id, '| esEdicion:', esEdicion)  
  const [producto, setProducto] = useState(formularioInicial)
  const [guardando, setGuardando] = useState(false)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')

  // 2. Si viene con id, buscar el producto y llenar el formulario
  useEffect(() => {
        console.log('2. useEffect ejecutado')                     

    if (!esEdicion) return

    const cargarProducto = async () => {
      try {
        const snap = await getDoc(doc(db, 'producto', id))
                console.log('3. existe:', snap.exists(), snap.data()) // 👈

        if (snap.exists()) {
          const data = snap.data()
          setProducto({
            ...formularioInicial,
            ...data,
            precio: limpiar(data.precio),
            stock: limpiar(data.stock)
          })
        } else {
          setError('El producto no existe.')
        }
      } catch (err) {
        console.error('Error al cargar producto:', err)
        setError('No se pudo cargar el producto.')
      }
    }

    cargarProducto()
  }, [id, esEdicion])

  // 3. Chequeo de admin, DESPUÉS de todos los hooks
  if (user?.email !== "admin@gmail.com") return <Navigate to="/" replace />

  const handleChange = (e) => {
    const { name, value } = e.target
    setProducto({ ...producto, [name]: value })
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

      const datosProducto = {
        nombre: limpiar(producto.nombre),
        categoria: producto.categoria,
        descripcion: limpiar(producto.descripcion),
        imagen: limpiar(producto.imagen),
        color: limpiar(producto.color),
        material: limpiar(producto.material),
        medidas: limpiar(producto.medidas),
        peso: limpiar(producto.peso),
        tipo: limpiar(producto.tipo),
        precio,
        stock
      }

      if (esEdicion) {
        // UPDATE
        await updateDoc(doc(db, 'producto', id), datosProducto)
        navigate(-1)
      } else {
        // CREATE
        const referencia = await addDoc(collection(db, 'producto'), datosProducto)
        console.log('Producto creado:', referencia.id)
        setMensaje('¡Producto agregado correctamente!')
        setProducto(formularioInicial)
      }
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
        <h1>{esEdicion ? 'Editar producto' : 'Alta de producto'}</h1>          <p>Completá los datos para agregar un producto al catálogo.</p>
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
              onClick={() => navigate(-1)}            >
                Cancelar
            </button>

            <button
              type="submit"
              className="alta-guardar"
              disabled={guardando}
            >
{guardando ? 'Guardando...' : esEdicion ? 'Guardar cambios' : 'Guardar producto'}            </button>
          </div>

        </form>
      </main>
    )
  } 

  export default AltaProducto
