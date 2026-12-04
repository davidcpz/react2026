import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Header } from "./components/Header/Header";
import { Footer } from "./components/Footer/Footer";
import { ItemListContainer } from "./components/ItemListContainer/ItemListContainer";
import { ItemDetailContainer } from "./components/ItemDetailContainer/ItemDetailContainer";
import { CartProvider } from "./context/CartContext";
import { ProductFormContainer } from "./components/adminComponents/ProductForm/ProductFormContainer";
import { ProductSuccess } from "./components/adminComponents/ProductSuccess";
import { CartView } from "./components/Cart/CartView";

function App() {
  return (
    <>
      <CartProvider>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<ItemListContainer />} />
            <Route path="/cart" element={<CartView />} />
            <Route path="/product/:id" element={<ItemDetailContainer />} />

            {/* Admin (por ahora sin login) */}
            <Route path="/admin/products/new" element={<ProductFormContainer />} />
            <Route path="/admin/products/success/:id" element={<ProductSuccess />} />
          </Routes>
        </main>
        <Footer />
      </CartProvider>
    </>
  );
}

export default App;
