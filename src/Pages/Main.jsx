import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers } from "../services/api";
import { AuthContext } from "../context/AuthContext";
import "../styles/Main.css";

function Mains() {
  const navigate = useNavigate();

  const { isLoggedIn, logout } = useContext(AuthContext);

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");


  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/");
    }
  }, [isLoggedIn, navigate]);


  useEffect(() => {
    if (!isLoggedIn) return;

    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getUsers();
        setUsers(response.data);
      } catch (err) {
        setError("Unable to fetch users");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [isLoggedIn]);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="main-container">
        <h2 className="loading">Loading...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="main-container">
        <h2 className="error">{error}</h2>
      </div>
    );
  }

  return (
    <div className="main-container">
      <div className="header">
        <h1>User List</h1>

        <button
          className="logout-btn"
          onClick={() => {
            logout();
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>

      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      {filteredUsers.length === 0 ? (
        <h2 className="no-user">User Not Found</h2>
      ) : (
        <div className="user-list">
          {filteredUsers.map((user) => (
            <div className="user-card" key={user.id}>
              <h3>{user.name}</h3>

              <p>
                <strong>Email:</strong> {user.email}
              </p>

              <p>
                <strong>Phone:</strong> {user.phone}
              </p>

              <button onClick={() => navigate(`/detail/${user.id}`)}>
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Mains;