import { useEffect, useState, useContext } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import "../styles/Detail.css";

function Detail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { isLoggedIn } = useContext(AuthContext);

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    if (!isLoggedIn) {
      navigate("/");
    }
  }, [isLoggedIn, navigate]);


  useEffect(() => {
    if (!isLoggedIn) return;

    const fetchUser = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(
          `https://jsonplaceholder.typicode.com/users/${id}`
        );

        setUser(response.data);
      } catch (err) {
        setError("Failed to fetch user.");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [id, isLoggedIn]);

  if (loading) {
    return (
      <div className="detail-container">
        <h2 className="loading">Loading...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="detail-container">
        <div className="detail-card">
          <h2 className="error">{error}</h2>

          <button
            className="back-btn"
            onClick={() => navigate("/main")}
          >
            Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <div className="detail-card">
        <h2>User Details</h2>

        <hr />

        <p>
          <strong>Name:</strong> {user.name}
        </p>

        <p>
          <strong>Email:</strong> {user.email}
        </p>

        <p>
          <strong>Phone:</strong> {user.phone}
        </p>

        <p>
          <strong>Website:</strong>{" "}
          <a
            href={`https://${user.website}`}
            target="_blank"
            rel="noreferrer"
          >
            {user.website}
          </a>
        </p>

        <p>
          <strong>Company:</strong> {user.company.name}
        </p>

        <button
          className="back-btn"
          onClick={() => navigate("/main")}
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default Detail;