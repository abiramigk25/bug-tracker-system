function BugCard({ bug, deleteBug, editBug }) {
  return (
    <div className="bug-card">
      <h3>{bug.title}</h3>

      <p>
        <strong>Priority:</strong>{" "}
        <span className={`priority ${bug.priority.toLowerCase()}`}>
          {bug.priority}
        </span>
      </p>

      <p>
        <strong>Status:</strong>{" "}
        <span
          className={`status ${bug.status.toLowerCase().replace(/\s/g, "-")}`}
        >
          {bug.status}
        </span>
      </p>

      <p>
        <strong>Date:</strong> {bug.date || "N/A"}
      </p>

      <button className="edit-btn" onClick={() => editBug(bug)}>
        Edit
      </button>

      <button className="delete-btn" onClick={() => deleteBug(bug.id)}>
        Delete
      </button>
    </div>
  );
}

export default BugCard;
