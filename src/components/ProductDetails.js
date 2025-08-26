import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../redux/store/slice/cartSlice";
import { fetchProductById } from "../redux/store/slice/ProductSlice";

export default function ProductDetails(props) {
  const {id} = useParams();
  const navigate = useNavigate();
  
  
  const dispatch = useDispatch();

  const { selectedProduct, inProgress, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchProductById(id));
  }, [dispatch, id]);

  if (inProgress) return <p>Loading product...</p>;
  if (error) return <p>{error}</p>;
  if (!selectedProduct) return <p>Product not found.</p>;

  return (
    <div className="container" style={{width: "100%",
        height: "800px"}}>
          
      <h2>{selectedProduct.title}</h2>
      <div><img src={selectedProduct.image} style={{height:'250px' ,width:'150px',marginBottom:'20px'}} alt="..."/></div>
      <p><strong>Price:</strong> ${selectedProduct.price}</p>
      <p>{selectedProduct.description}</p>
      <button
  onClick={() => {
    dispatch(addToCart(selectedProduct)); // add product to cart
    navigate("/Cart"); // go to cart page
  }}>
        Add to Cart
      </button>
    </div>
  );
}
