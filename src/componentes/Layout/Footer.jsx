import { getFirestore,collection,getDocs } from "firebase/firestore";
import {db } from '../../firebase/config';
import React,{useState,useEffect}from "react";

const Equipo = () => {
    const[equipo,setEquipos] = useState([]);
useEffect(() => {
    const equipoDb = collection(db, "equipo");
    getDocs(equipoDb)
        .then((resp) => {
            console.log("Cantidad de docs:", resp.size);
            resp.docs.forEach(d => console.log(d.id, d.data()));
            setEquipos(resp.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
        })
        .catch((err) => console.error("Error Firestore:", err));
}, []);
        
  return (
    <footer className = "footer">
        <div className="fotter-empresa">
            <h3>PabloTech</h3>
            <p>Tienda de Electronica Online desde 2020 </p>
            <p>Santiago Del Estero 217 , capital Federal</p>
            <p>contacto@pablotech.com - (011)5555-4514 </p>

        </div>
        <div className="footer-equipo">
            <h3>Nuestro Equipo</h3>
            <div className="equipo-tarjetas">
                     {equipo.map((prod) => (
                    <article key={prod.id} className="tarjeta-persona">
                        <h4>{prod.nombre}</h4>
                        <p>{prod.rol}</p>
                    </article>
                ))}
            </div>
        </div>
    </footer>
  )
}

export default Equipo
