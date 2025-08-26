// ProductsList.jsx
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNewProducts } from "../redux/store/slice/ProductSlice";
import ProductCard from "./ProductCard";

export default function ProductsList() {
  const dispatch = useDispatch();
  const { newProducts, inProgress, error } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    dispatch(fetchNewProducts());
  }, [dispatch]);

  return (
    <div className="container"
      style={{
        //backgroundColor: props.bgcolor,
        display: "flex",
        gap:'10px',
        margin: "10px",
        padding: "10px",
        width: "100%",
        height: "40%",
        flex: "1",
        flexWrap: "wrap",
        boxShadow:"5px"
      }}>

     {!inProgress && !error && 
  newProducts.map((p) => (
    <ProductCard key={p.id} product={p} />
  ))
}
    </div>
  );
}
