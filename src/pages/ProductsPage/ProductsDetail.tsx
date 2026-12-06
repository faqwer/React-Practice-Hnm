import { useEffect, useRef, useState } from "react";
import { Button, Col, Container, Row } from "react-bootstrap";
import { useParams } from "react-router";

type Product = {
  id: string;
  img: string;
  title: string;
  new: boolean;
  price: number;
  choice: boolean;
  size: string[];
};

const ProductsDetail = () => {
  const { id } = useParams();
  const selectRef = useRef<HTMLSelectElement>(null);
  const [product, setProduct] = useState<Product>();
  const getProduct = async () => {
    let url = `http://localhost:5000/products/${id}`;
    let response = await fetch(url);
    let data = await response.json();
    console.log(data);

    setProduct(data);
  };
  const addToCart = () => {
    const selectSize = selectRef.current ? selectRef.current.value : "free";

    console.log(`장바구니 담기, product id:${id}, size: ${selectSize}`);
  };

  useEffect(() => {
    getProduct();
  }, []);

  return (
    <Container className="product-detail">
      <Row>
        <Col>
          <img src={product?.img} alt="" />
        </Col>
        <Col className="detail">
          <div className="title">{product?.title}</div>
          <div>₩{product?.price}</div>
          {product?.choice ? <div>Conscious choice</div> : ""}
          {product?.size != null ? (
            <select defaultValue="none" ref={selectRef}>
              <option value="none" disabled hidden>
                사이즈 선택
              </option>
              {product?.size.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          ) : (
            <div>Free</div>
          )}
          <Button variant="danger" type="button" onClick={addToCart}>
            추가
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductsDetail;
