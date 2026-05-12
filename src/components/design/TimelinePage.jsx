import { useEffect, useState } from "react";
import API from "../../api/api";
import "../../assets/style.css";
export default function TimelinePage({ title, endpoint }) {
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
          <p>Activity timeline</p>
        </div>
        <button className="primary-btn">+ Add New</button>
      </div>

      <div className="timeline">
        {data.length === 0 ? (
          <div className="empty-card">No records found</div>
        ) : (
          data.map((item, index) => (
            <div className="timeline-item" key={item.id || index}>
              <span></span>
              <div>
                <h3>{item.title || item.vehicle_no || item.staff_name || `${title} ${index + 1}`}</h3>
                <p>{item.status || item.description || item.created_at || "Timeline record"}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}