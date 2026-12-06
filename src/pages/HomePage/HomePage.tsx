import { useEffect, useState } from "react";
import ProductCard from "../ProductsPage/ProductCard";
import { Col, Container, Row } from "react-bootstrap";

type Product = {
  id: string;
  img: string;
  title: string;
  new: boolean;
  price: number;
  choice: boolean;
};

const HomePage = () => {
  const [productList, setProductList] = useState<Product[]>([]);
  const getProducts = async () => {
    let url = "http://localhost:5000/products";
    let response = await fetch(url);
    let data = await response.json();

    console.log(data);
    setProductList(data);
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <>
      <Container>
        <Row>
          {productList.map((list) => (
            <Col key={list.id} lg="3">
              <ProductCard
                id={list.id}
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
