import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
import Rating from './Rating';
import { useContext } from 'react';
import { Store } from '../store';
import { useNavigate } from 'react-router-dom';

 
function Product(props) {
  const { product } = props;
  const navigate = useNavigate();
const { state, dispatch: ctxDispatch } = useContext(Store);

const addToCartHandler = () => {
  const existItem = state.cart.cartItems.find((x) => x._id === product._id);
  const quantity = existItem ? existItem.quantity + 1 : 1;

  ctxDispatch({ type: 'CART_ADD_ITEM', payload: { ...product, quantity } });
  navigate('/cart');
};

  return (
    <Card>
      <Link to={`/product/${product.slug}`}>
        <img src={product.image} className="card-img-top" alt={product.name} />
      </Link>
      <Card.Body>
        <Link to={`/product/${product.slug}`}>
          <Card.Title>{product.name}</Card.Title>
        </Link>
        <Rating rating={product.rating} numReviews={product.numReviews} />
        <Card.Text>${product.price}</Card.Text>
        <Button onClick={addToCartHandler}>+ سبد خرید</Button>
      </Card.Body>
    </Card>
  );
}
export default Product;