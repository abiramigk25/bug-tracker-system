function Dashboard({ bugs }) {
  const total = bugs.length;
  const open = bugs.filter((b) => b.status === "Open").length;
  const progress = bugs.filter((b) => b.status === "In Progress").length;
  const resolved = bugs.filter((b) => b.status === "Resolved").length;

  return (
    <div className="dashboard">
      <div className="card total">
        <h3>Total Bugs</h3>
        <h2>{total}</h2>
      </div>

      <div className="card open">
        <h3>Open</h3>
        <h2>{open}</h2>
      </div>

      <div className="card progress">
        <h3>In Progress</h3>
        <h2>{progress}</h2>
      </div>

      <div className="card resolved">
        <h3>Resolved</h3>
        <h2>{resolved}</h2>
      </div>
    </div>
  );
}

export default Dashboard;
