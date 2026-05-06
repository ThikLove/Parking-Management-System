export default function UserRoles() {
  const userRoles = [
    { id: 1, user: "Admin User", role: "Admin", assignedDate: "2026-05-01", status: "Active" },
    { id: 2, user: "Staff User", role: "Staff", assignedDate: "2026-05-02", status: "Active" },
    { id: 3, user: "Cashier User", role: "Cashier", assignedDate: "2026-05-03", status: "Active" },
    { id: 4, user: "Security User", role: "Security", assignedDate: "2026-05-04", status: "Inactive" },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>User Role Management</h1>
          <p>Assign roles to system users</p>
        </div>
        <button className="btn-primary">+ Assign Role</button>
      </div>

      <div className="role-summary">
        <div className="card"><p>Total Assignments</p><h2>24</h2></div>
        <div className="card"><p>Active</p><h2>20</h2></div>
        <div className="card"><p>Inactive</p><h2>4</h2></div>
      </div>

      <div className="card">
        <h2>User Role List</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>User</th>
              <th>Role</th>
              <th>Assigned Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {userRoles.map((item) => (
              <tr key={item.id}>
                <td>#{item.id}</td>
                <td>{item.user}</td>
                <td>{item.role}</td>
                <td>{item.assignedDate}</td>
                <td>
                  <span className={item.status === "Active" ? "status active" : "status inactive"}>
                    {item.status}
                  </span>
                </td>
                <td>
                  <button className="btn-small">Edit</button>
                  <button className="btn-danger">Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}