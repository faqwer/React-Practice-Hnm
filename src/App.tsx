import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { Route, Routes } from "react-router";
import HomePage from "./pages/HomePage/HomePage";
import LoginPage from "./pages/LoginPage/LoginPage";
import ProductsDetail from "./pages/ProductsPage/ProductsDetail";
import Navber from "./components/Navber";
import { useEffect, useState } from "react";

function App() {
  const [authenticate, setAthenticate] = useState(false);

  return (
    <>
      <Navber authenticate={authenticate} setAthenticate={setAthenticate} />
      <Routes>
        <Route path="/" element={<HomePage authenticate={authenticate} />} />
        <Route path="/login" element={<LoginPage setAthenticate={setAthenticate} />} />
        <Route path="/product/:id" element={<ProductsDetail />} />
      </Routes>
    </>
  );
}

export default App;
