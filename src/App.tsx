import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage/HomePage";
import LoginPage from "./pages/LoginPage/LoginPage";
import ProductsDetail from "./pages/ProductsPage/ProductsDetail";
import Navber from "./components/Navber";

function App() {
  return (
    <>
      <Navber />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/product/:id" element={<ProductsDetail />} />
      </Routes>
    </>
  );
}

export default App;
