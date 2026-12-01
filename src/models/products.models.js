import { collection, getDocs, doc, getDoc, addDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { db } from '../data/data.js';

export const obtenerProductos = async () => {
    try {
        const querySnapshot = await getDocs(collection(db, "products"));
        return querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
    } catch (error) {
        console.error(`Error obteniendo la colección PRODUCTS:`, error);
        throw error;
    }
};

export const obtenerPorId = async (idDocumento) => {
    try {
        const docRef = doc(db, "products", String(idDocumento));
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return { ...docSnap.data(), id: docSnap.id };
        } else {
            return null;
        }
    } catch (error) {
        console.error(`Error obteniendo el documento con ID ${idDocumento}:`, error);
        throw error;
    }
};

export const buscarPorConsulta = async (valor) => {
    try {
        const querySnapshot = await getDocs(collection(db, "products"));
        const categoriaBuscada = String(valor).trim().toLowerCase();

        return querySnapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() }))
            .filter(producto => {
                const categoria = producto.categoria ?? producto.category;
                return String(categoria ?? "").trim().toLowerCase() === categoriaBuscada;
            });
    } catch (error) {
        console.error(`Error realizando la consulta en products:`, error);
        throw error;
    }
};

export const crearProducto = async (nuevoProducto) => {
    try {
        const docRef = await addDoc(collection(db, "products"), nuevoProducto);
        return { id: docRef.id, ...nuevoProducto };
    } catch (error) {
        console.error(`Error creando el producto en products:`, error);
        throw error;
    }
};

export const eliminarProducto = async (idDocumento) => {
    try {
        const docRef = doc(db, "products", idDocumento);
        await deleteDoc(docRef);
        return idDocumento;
    } catch (error) {
        console.error(`Error eliminando el documento con ID ${idDocumento}:`, error);
        throw error;
    }
};