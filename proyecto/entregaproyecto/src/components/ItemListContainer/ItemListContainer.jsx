import { useState, useEffect } from "react";
import { ItemList } from "../ItemList/ItemList";
import { getProducts } from "../../services/productsServices";

export const ItemListContainer = () => {
  const [products, setProducts] = useState([]);
  const [errors, setErrors] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ahora traemos los productos desde Firebase
    getProducts()
      .then((data) => setProducts(data))
      .catch((error) => setErrors(error.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p>Cargando productos...</p>;
  }

  if (errors) {
    return <p>Error: {errors}</p>;
  }

  return (
    <section>
      <h1>Productos</h1>
      <ItemList products={products} />
    </section>
  );
};
