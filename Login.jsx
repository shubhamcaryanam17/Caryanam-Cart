import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div>
      <h2>Select Role</h2>
      <button onClick={() => { login("CUSTOMER"); navigate("/"); }}>
        Login as Customer
      </button>
      <button onClick={() => { login("SERVICE_STATION"); navigate("/station"); }}>
        Login as Service Station
      </button>
    </div>
  );
};

export default Login;