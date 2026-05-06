export default function Dashboard() {
  return (
    <div className="dashboard-page">
      {/* HEADER */}
      <div className="page-header">
        <div>
          <h1>Operational Overview</h1>
          <p>Real-time parking management dashboard</p>
        </div>

        <div className="page-actions">
          <button className="btn-light">Last 24 Hours</button>
          <button className="btn-primary">Export Report</button>
        </div>
      </div>

      {/* TOP CARDS */}
      <div className="dashboard-cards">
        <div className="big-card">
          <p>Active Occupancy</p>
          <h2>1,284</h2>
          <span>/ 1,500 slots</span>
        </div>

        <div className="stat-card">
          <p>Today Revenue</p>
          <h2>$14,290</h2>
          <span>Cash & card payments</span>
        </div>

        <div className="status-card">
          <p>System Status</p>
          <h2>3 Alerts</h2>
          <span>Need review</span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="dashboard-grid">
        {/* CHART */}
        <div className="chart-card">
          <h3>Parking Usage Trend</h3>

          <div className="bars">
            <div className="bar" style={{ height: "60px" }}></div>
            <div className="bar" style={{ height: "120px" }}></div>
            <div className="bar active" style={{ height: "180px" }}></div>
            <div className="bar" style={{ height: "100px" }}></div>
            <div className="bar purple" style={{ height: "200px" }}></div>
            <div className="bar" style={{ height: "140px" }}></div>
            <div className="bar active" style={{ height: "170px" }}></div>
          </div>
        </div>

        {/* ACTIVITY */}
        <div className="feed-card">
          <h3>Latest Activity</h3>

          <div className="feed-item">
            <strong>Vehicle Entered</strong>
            <p>Car plate 2AB-3345 entered Gate A</p>
            <small>2 mins ago</small>
          </div>

          <div className="feed-item">
            <strong>Payment Completed</strong>
            <p>Ticket #T-1021 paid</p>
            <small>15 mins ago</small>
          </div>

          <div className="feed-item">
            <strong>Slot Reserved</strong>
            <p>Slot B-12 reserved</p>
            <small>30 mins ago</small>
          </div>
        </div>
      </div>
    </div>
  );
}