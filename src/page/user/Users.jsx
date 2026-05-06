export default function Users() {
  const users = [
    { id: 1, name: "Admin User", email: "admin@gmail.com", role: "Admin", status: "Active" },
    { id: 2, name: "Staff User", email: "staff@gmail.com", role: "Staff", status: "Active" },
    { id: 3, name: "Cashier User", email: "cashier@gmail.com", role: "Cashier", status: "Inactive" },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>User Management</h1>
          <p>Manage users, roles and account status</p>
        </div>
        <button className="btn-primary">+ Add User</button>
      </div>

      <div className="user-summary">
        <div className="card"><p>Total Users</p><h2>120</h2></div>
        <div className="card"><p>Active Users</p><h2>96</h2></div>
        <div className="card"><p>Inactive Users</p><h2>24</h2></div>
      </div>

      <div className="card">
        <h2>User List</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>#{u.id}</td>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <span className={u.status === "Active" ? "status active" : "status inactive"}>
                    {u.status}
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