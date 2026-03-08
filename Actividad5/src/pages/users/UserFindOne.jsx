import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../../components/style/userCard.css";
import Button from "../../components/Button";
import { useNavigate } from "react-router-dom";

function UserFIndOne(){
    const { id } = useParams();
    const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const res = await fetch(`https://fakestoreapi.com/users/${id}`);
      const data = await res.json();
      setUser(data);
    };

    fetchUser();
  }, [id]);

  if (!user) return <p>Cargando...</p>;

return (
  <div className="login-container">

    <div className="login-card">

      <h2 className="login-title">Detalle de Usuario</h2>

      <div className="user-info">
        <p>
          <span className="label">Usuario:</span> {user.username}
        </p>

        <p>
          <span className="label">Email:</span> {user.email}
        </p>

        <p>
          <span className="label">Nombre:</span> {user.name.firstname} {user.name.lastname}
        </p>

        <p>
          <span className="label">Dirección:</span> {user.address.city}, {user.address.street}
        </p>
      </div>

      <div className="login-button">
          <Button
            text="← Volver"
            type="secondary"
            action={() => navigate("/dashboard")}
          />
        </div>

    </div>

  </div>
);
}

export default UserFIndOne;