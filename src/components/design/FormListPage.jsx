import { useEffect, useState } from "react";
import API from "../../api/api";
import "../../assets/style.css";

export default function FormListPage({ title, endpoint }) {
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
          <p>Create and manage {title}</p>
        </div>
      </div>

      <div className="form-layout">
        <div className="form-card">
          <h3>Add New {title}</h3>
          <input placeholder="Name / Title" />
          <input placeholder="Description" />
          <button className="primary-btn">Save</button>
        </div>

        <div className="list-card">
          <h3>{title} List</h3>

          {data.length === 0 ? (
            <p>No records found</p>
          ) : (
            data.map((item, index) => (
              <div className="list-item" key={item.id || index}>
                <strong>{item.name || item.title || `${title} ${index + 1}`}</strong>
                <span>{item.status || item.description || "Active"}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}