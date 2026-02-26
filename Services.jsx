
import React, { useContext } from "react";
import { ServiceContext } from "../context/ServiceContext";
import { CartContext } from "../context/CartContext";

const Services = () => {  <h1>Services Page Working</h1>
  const { services } = useContext(ServiceContext);
  const { addToCart } = useContext(CartContext);

  return (
    <div>
      <h2>Available Services</h2>
      {services.map(service => (
        <div key={service.id}>
          <h4>{service.name}</h4>
          <p>₹{service.price}</p>
          <button onClick={() => addToCart(service)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
};

export default Services;