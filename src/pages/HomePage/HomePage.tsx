import { useEffect, useState } from "react";
import ProductCard from "../ProductsPage/ProductCard";
import { Col, Container, Row } from "react-bootstrap";
import { useNavigate } from "react-router";

type Product = {
  id: string;
  img: string;
  title: string;
  new: boolean;
  price: number;
  choice: boolean;
};

const HomePage = ({ authenticate }: { authenticate: boolean }) => {
  const [productList, setProductList] = useState<Product[]>([]);
  const navigate = useNavigate();
  const getProducts = async () => {
    let url = "http://localhost:5000/products";
    let response = await fetch(url);
    let data = await response.json();

    console.log(data);
    setProductList(data);
  };
  const goToDetail = (id: string) => {
    console.log(authenticate);

    if (authenticate) {
      navigate(`/product/${id}`);
    } else {
      navigate(`/login`);
    }
  };

  useEffect(() => {
    console.log(authenticate);
    getProducts();
  }, []);

  return (
    <>
      <Container>
        <Row>
          {productList.map((list) => (
            <Col key={list.id} lg="3" onClick={() => goToDetail(list.id)}>
              <ProductCard
                img={list.img}
                new={list.new}
                price={list.price}
                title={list.title}
                choice={list.choice}
              />
            </Col>
          ))}
        </Row>
      </Container>
    </>
  );
};

export default HomePage;
