import ItemListContainer from '../Productos/ItemListContainer.jsx'
import ProductosNacionales from '../Productos/productosList.jsx'


function Productos() {
    return (
        <section>
            <h1 className="titulo-pagina">Productos</h1>
            { <ItemListContainer />}
                  {/* <ProductosNacionales /> */}

        </section>
    )
}
export default Productos

