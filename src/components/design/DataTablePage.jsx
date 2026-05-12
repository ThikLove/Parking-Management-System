import { useEffect, useState } from "react";
import API from "../../api/api";
import "../../assets/style.css";

export default function DataTablePage({ title, endpoint }) {
  const [data, setData] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    status: "",
  });

  const fetchData = async () => {
    try {
      const res = await API.get(endpoint);
      setData(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.log("Fetch error:", err.response?.data || err.message);
    }
  };

  useEffect(() => {
    fetchData();
  }, [endpoint]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post(endpoint, formData);

      setFormData({
        name: "",
        status: "",
      });

      setShowModal(false);
      fetchData();
    } catch (err) {
      console.log("Save error:", err.response?.data || err.message);
      alert(err.response?.data?.error || "Cannot save data");
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>{title}</h1>
          <p>Manage {title}</p>
        </div>

        <button className="primary-btn" onClick={() => setShowModal(true)}>
          + Add
        </button>
      </div>

      <div className="table-card">
        <table className="modern-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Status</th>
              <th>Created At</th>
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan="4">No data found</td>
              </tr>
            ) : (
              data.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.name}</td>
                  <td>{item.status}</td>
                  <td>{item.created_at}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Add {title}</h2>

            <form onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Name"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <input
                type="text"
                name="status"
                placeholder="Status"
                value={formData.status}
                onChange={handleChange}
                required
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-light"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-btn">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}