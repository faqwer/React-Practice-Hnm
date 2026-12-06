import { useNavigate } from "react-router";

type propsType = {
  id: string;
  img: string;
  title: string;
  new: boolean;
  price: number;
  choice: boolean;
};

const ProductCard = (props: propsType) => {
  const navigate = useNavigate();
  const goToDetail = () => {
    navigate(`/product/${props.id}`);
  };

  return (
    <div className="productCard" onClick={() => goToDetail()}>
      <img src={props.img} alt="" />
      {props.choice ? <div>Conscious choice</div> : ""}
      <div>{props.title}</div>
      <div>₩{props.price}</div>
      {props.new ? <div>신상품</div> : ""}
    </div>
  );
};

export default ProductCard;
