import {
    collection,
    doc,
    getDoc,
    getDocs,
    query,
    where,
} from "firebase/firestore";
import { db } from "../firebase/config";




const productsRef = collection(db, "products");



export const getProducts = async () => {
    try {
        const Snapshot = await getDocs(productsRef);

        const productsFormat= snapshot.docs.map((doc) => {
            return { id: doc.id, ...doc.data() };
        });
        return productsFormat;
    } catch (error) {
        console.error("Error al obtener los productos:", error);
        throw error;
    }

};




export const getProductById = async (id) => {
    try {
        const productRef = doc(productsRef, id);

        const snapshop = await getDoc(productRef);

        if (!snapshop.exists()) {
            const product = {id: snapshot.id, ...snapshot.data()};
            return product;
        } else {
            return null;
        }
    } catch (error) {
        console.error("Error al obtener el producto por ID:", error);
        throw error;
    }
};



export const getByCategory = async (category) => {
    try {
        let queryRef;


        if (category) {
            queryRef = query(productsRef, where("category", "==", category));
        } else {
            queryRef = productsRef;
        }

        const snapshot = await getDocs(queryRef);

        const productsFormat = snapshot.docs.map((doc) => {
            return { id: doc.id, ...doc.data() };
        });
        return productsFormat;
    } catch (error) {
        console.error("Error al obtener los productos por categoría:", error);
        throw error;
    }       
};



export const createProduct = async (productData) => {
    try {
        const docRef = await addDoc(productsRef, productData);
       
        return docRef.id;
    }
    catch (error) {
        console.error("Error al crear el producto:", error);
        throw error;
    }
}
