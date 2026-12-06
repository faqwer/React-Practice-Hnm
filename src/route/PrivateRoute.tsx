import ProductsDetail from "../pages/ProductsPage/ProductsDetail";
import { Navigate } from "react-router";

const PrivateRoute = ({ authenticate }: { authenticate: boolean }) => {
  return authenticate ? <ProductsDetail /> : <Navigate to="/login" />;
};

export default PrivateRoute;
