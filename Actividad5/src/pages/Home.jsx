
import "../components/style/home.css";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1 className="home-title">🐾 Patita Feliz</h1>
      <h2 className="home-subtitle">¡Bienvenido a Patita Feliz!</h2>

      <div className="home-buttons">
        <Button
          text="Iniciar sesión"
          action={() => {
            navigate("/login");
          }}
          type="primary"
        />
      </div>
    </div>
  );
}

export default Home;