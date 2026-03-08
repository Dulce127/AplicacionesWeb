import { useAuth } from "../security/authContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Modal from "../components/Modal";
import CrearUsuario from "./CrearUsuario";
import "../components/style/userLyst.css";
import Button from "../components/Button";
import { alertError, alertWarning, alertSuccess } from "../components/alerts";


export default function UserList() {
  const { logout } = useAuth();
  const [users, setUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();
  

  const fetchUsers = async () => {
    const res = await fetch("https://fakestoreapi.com/users");
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

const handleDelete = async (id) => {

  try {

    alertWarning("Eliminando usuario", "El usuario será eliminado");

    const res = await fetch(`https://fakestoreapi.com/users/${id}`, {
      method: "DELETE"
    });

    if (!res.ok) {
      throw new Error("Error al eliminar");
    }

    await res.json();

    alertSuccess("Usuario eliminado", "El usuario fue eliminado correctamente 🐾");

    fetchUsers(); 

  } catch (error) {

    console.error(error);

    alertError("Error", "No se pudo eliminar el usuario");

  }
};

  return (
    <div className="users-container">
      <div className="users-header">
        <h2>Usuarios</h2>
        <Button text="Crear Usuario" action={() => setIsModalOpen(true)} type="primary" />
        <Button text="Cerrar Sesión" action={logout} type="secondary" />
      </div>

      <div className="users-table-wrapper">
        <table className="users-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nombre</th>
              <th>Email</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>

                    <Button text="Ver" action={() => navigate(`/users/${user.id}`)} type="primary" />
                    <Button text="Borrar" action={() => handleDelete(user.id)} type="danger" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <CrearUsuario onClose={() => setIsModalOpen(false)} />
    </Modal>
    </div>
  );
}