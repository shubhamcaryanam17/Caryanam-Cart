import React, { createContext, useState } from "react";

export const ServiceContext = createContext();

export const ServiceProvider = ({ children }) => {
  const [services, setServices] = useState([
    { id: 1, name: "Car Wash", price: 500 },
    { id: 2, name: "Oil Change", price: 1200 },
  ]);

  const addService = (service) => {
    setServices([...services, service]);
  };

  const deleteService = (id) => {
    setServices(services.filter(s => s.id !== id));
  };

  return (
    <ServiceContext.Provider value={{ services, addService, deleteService }}>
      {children}
    </ServiceContext.Provider>
  );
};