import { useEffect, useState } from "react";
import API from "../../api/api";
import "../../assets/style.css";

export default function GridPage({ title, endpoint }) {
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
          <p>Grid view for {title}</p>
        </div>
        <button className="primary-btn">+ Add New</button>
      </div>

      <div className="slot-grid">
        {data.length === 0 ? (
          <div className="empty-card">No records found</div>
        ) : (
          data.map((item, index) => (
            <div className={`slot-card ${item.status || ""}`} key={item.id || index}>
              <h3>{item.slot_number || item.card_number || item.name || `${title} ${index + 1}`}</h3>
              <p>{item.status || item.type || item.description || "Active"}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}