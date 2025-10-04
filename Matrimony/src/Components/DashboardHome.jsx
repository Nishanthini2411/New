export default function DashboardHome() {
  // Mock stats
  const stats = [
    { title: "Total Users", value: 1500 },
    { title: "Active Today", value: 320 },
    { title: "New Registrations", value: 45 },
    { title: "Pending Approvals", value: 8 },
  ];

  return (
    <div className="row g-3">
      {stats.map((stat, idx) => (
        <div key={idx} className="col-md-3">
          <div className="card text-center p-3 shadow-sm">
            <h5>{stat.title}</h5>
            <h3 className="text-danger">{stat.value}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}
