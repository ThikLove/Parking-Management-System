export default function Permissions() {
  const permissions = [
    { id: 1, name: "Create User", module: "User", status: "Active" },
    { id: 2, name: "Edit User", module: "User", status: "Active" },
    { id: 3, name: "Delete User", module: "User", status: "Inactive" },
    { id: 4, name: "View Parking", module: "Parking", status: "Active" },
    { id: 5, name: "Manage Payment", module: "Payment", status: "Inactive" },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Permission Management</h1>
          <p>Control system access permissions by module</p>
        </div>
        <button className="btn-primary">+ Add Permission</button>
      </div>

      <div className="permission-summary">
        <div className="card"><p>Total Permissions</p><h2>32</h2></div>
        <div className="card"><p>Active</p><h2>25</h2></div>
        <div className="card"><p>Inactive</p><h2>7</h2></div>
      </div>

      <div className="card">
        <h2>Permission List</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Permission</th>
              <th>Module</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((p) => (
              <tr key={p.id}>
                <td>#{p.id}</td>
                <td>{p.name}</td>
                <td>{p.module}</td>
                <td>
                  <span className={p.status === "Active" ? "status active" : "status inactive"}>
                    {p.status}
                  </span>
                </td>
                <td>
                  <button className="btn-small">Edit</button>
                  <button className="btn-danger">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}