import {
    collection,
    addDoc,
    getDocs,
    doc,
    updateDoc,
    deleteDoc,
    serverTimestamp
} from "firebase/firestore";

import {db} from "../firebase";
import { ascending } from "firebase/firestore/pipelines";
const productosRef = collection(db,"productos");

export const crearProducto= async (producto) => {
    const nuevoProducto = {
        ...producto,
        activo: true,
        creadoEn:serverTimestamp(),
        actualizadoEn:serverTimestamp()
    };
    const respuesta =  await addDoc(productosRef, nuevoProducto);
    return respuesta.id;
};

export const listarProductos = async ()=> {
    const respuesta =  await getDocs(productosRef);
    return respuesta.doc.maps((documento) => ({
        id:documento.id,
        ...documento.data()

    }))
};


export const actualizarProducto = async (id,datos)=> {
    const referencia =  doc(db,"productos",id);
    await updateDoc(referencia,{
        ...datos,
        actualizadoEn:serverTimestamp()
  });
};

export const borrarProducto = async(id)=> {
    const referencia = doc(db,"productos",id);
    await deleteDoc(referencia);

    };

    