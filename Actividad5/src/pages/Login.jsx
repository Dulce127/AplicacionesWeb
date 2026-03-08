import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../security/authContext";

import Input from "../components/input";
import Button from "../components/Button";

import "../components/style/login.css";
import { alertError, alertWarning, alertSuccess } from "../components/alerts";



async function handleLogin(){

  const response = await fetch("https://fakestoreapi.com/auth/login",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body: JSON.stringify({
      username,
      password
    })
  });

  const data = await response.json();

  if(data.token){
    localStorage.setItem("token", data.token);
    navigate("/usuarios");
  }else{
    Swal.fire({
      icon:"error",
      title:"Login incorrecto"
    });
  }

}

function Login() {

  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if(username === ""){
      alertError("Error", "Username is required");
      return;
    }

    if(password === ""){
      alertWarning("Password required", "Debes ingresar una contraseña");
      return;
    }

    if(login(username, password)){

      alertSuccess("Bienvenido 🐾", `Hola ${username}`);

      navigate("/dashboard");

    }else{

      alertError("Error", "Invalid credentials");

    }

  };

  return (
    <div className="login-container">
      <div className="login-card">

        <h1 className="login-title">🐾 Login</h1>

        <div className="login-input">
          <Input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
            }}
          />
        </div>

        <div className="login-input">
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(event) => {
              setPassword(event.target.value);
            }}
          />
        </div>

        <div className="login-button">
          <Button
            text="Login"
            action={handleLogin}
            type="primary"
          />
        </div>

      </div>
    </div>
  );
}

export default Login;