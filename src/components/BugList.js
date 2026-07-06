import BugCard from "./BugCard";

function BugList({ bugs, deleteBug, editBug }) {
  return (
    <div className="bug-list">
      {bugs.map((bug) => (
        <BugCard
          key={bug.id}
          bug={bug}
          deleteBug={deleteBug}
          editBug={editBug}
        />
      ))}
    </div>
  );
}

export default BugList;
