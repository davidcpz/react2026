import { Outlet } from "react-router-dom";
import { Header } from "../components/Header/Header";
import { Footer } from "../components/Footer/Footer";

export const PublicLayout = () => {
  return (
    <>
      <Header />
      <main>
        {/* Outlet es donde se dibuja la ruta hija */}
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
