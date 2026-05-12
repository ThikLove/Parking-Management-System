import { useEffect, useState } from "react";
import API from "../../api/api";
import "../../assets/style.css";

export default function CardPage({ title, endpoint }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get(endpoint)
      .then((res) => setData(Array.isArray(res.data) ? res.data : []))
      .catch((err) => console.log(err));
  }, [endpoint]);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>{title}</h1>
          <p>Overview of {title}</p>
        </div>
        <button className="primary-btn">+ Add New</button>
      </div>

      <div className="card-grid">
        {data.length === 0 ? (
          <div className="empty-card">No records found</div>
        ) : (
          data.map((item, index) => (
            <div className="info-card" key={item.id || index}>
              <h3>{item.name || item.title || item.role_name || `${title} ${index + 1}`}</h3>
              <p>{item.description || item.location || item.status || "No description"}</p>
              <div className="card-actions">
                <button className="edit-btn">Edit</button>
                <button className="delete-btn">Delete</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}