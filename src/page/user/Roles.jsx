export default function Roles() {
  const roles = [
    { id: 1, name: "Admin", users: 3, status: "Active" },
    { id: 2, name: "Staff", users: 12, status: "Active" },
    { id: 3, name: "Cashier", users: 5, status: "Active" },
    { id: 4, name: "Security", users: 4, status: "Inactive" },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Role Management</h1>
          <p>Create and manage user roles</p>
        </div>
        <button className="btn-primary">+ Add Role</button>
      </div>

      <div className="role-summary">
        <div className="card"><p>Total Roles</p><h2>4</h2></div>
        <div className="card"><p>Active Roles</p><h2>3</h2></div>
        <div className="card"><p>Inactive Roles</p><h2>1</h2></div>
      </div>

      <div className="card">
        <h2>Role List</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Role Name</th>
              <th>Users</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.id}>
                <td>#{role.id}</td>
                <td>{role.name}</td>
                <td>{role.users}</td>
                <td>
                  <span className={role.status === "Active" ? "status active" : "status inactive"}>
                    {role.status}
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