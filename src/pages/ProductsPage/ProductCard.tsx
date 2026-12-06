type propsType = {
  img: string;
  title: string;
  new: boolean;
  price: number;
  choice: boolean;
};

const ProductCard = (props: propsType) => {
  return (
    <div className="productCard">
      <img src={props.img} alt="" />
      {props.choice ? <div>Conscious choice</div> : ""}
      <div>{props.title}</div>
      <div>₩{props.price}</div>
      {props.new ? <div>신상품</div> : ""}
    </div>
  );
};

export default ProductCard;
