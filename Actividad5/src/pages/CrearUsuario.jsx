import Input from "../components/input";
import Button from "../components/Button";
import "../components/style/login.css";
import { useState } from "react";
import { alertError, alertWarning, alertSuccess } from "../components/alerts";

const handleCreate = async (newUser) => {
  const res = await fetch("https://fakestoreapi.com/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newUser),
  });

  if (!res.ok) {
    throw new Error("Error al crear el usuario");
  }

  const data = await res.json();
  console.log("Usuario creado:", data);
  return data;
};

function CrearUsuario({ onClose }) {

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async () => {

    if (username === "") {
      alertError("Error", "El usuario es obligatorio");
      return;
    }

    if (email === "") {
      alertError("Error", "El correo es obligatorio");
      return;
    }

    if (password.length < 4) {
      alertWarning(
        "Contraseña inválida",
        "La contraseña debe tener al menos 4 caracteres"
      );
      return;
    }

    if (password !== confirmPassword) {
      alertError("Error", "Las contraseñas no coinciden");
      return;
    }

    const newUser = {
      username: username,
      email: email,
      password: password,
    };

    try {
      await handleCreate(newUser);

      alertSuccess(
        "Cuenta creada",
        "La cuenta se creó correctamente 🐾"
      );

      setUsername("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");

      if (onClose) onClose();

    } catch (error) {
      console.error(error);
      alertError("Error", "No se pudo crear la cuenta");
    }
  };

  return (
    <div className="login-card">

      <h1 className="login-title">🐾 Crear Cuenta</h1>

      <div className="login-input">
        <Input
          placeholder="Nombre de usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      <div className="login-input">
        <Input
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="login-input">
        <Input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <div className="login-input">
        <Input
          type="password"
          placeholder="Confirmar contraseña"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />
      </div>

      <div className="login-button">
        <Button
          text="Crear cuenta"
          action={handleRegister}
          type="primary"
        />

        <Button
          text="Cancelar"
          action={onClose}
          type="secondary"
        />
      </div>

    </div>
  );
}

export default CrearUsuario;