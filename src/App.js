import { useState, useEffect } from "react";
import Dashboard from "./components/Dashboard";
import AddBug from "./components/AddBug";
import BugList from "./components/BugList";
import SearchFilter from "./components/SearchFilter";
import BugChart from "./components/BugChart";

function App() {
  const [bugs, setBugs] = useState(() => {
    const saved = localStorage.getItem("bugs");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: "Login Error",
            priority: "High",
            status: "Open",
          },
          {
            id: 2,
            title: "Navbar Issue",
            priority: "Low",
            status: "Resolved",
          },
          {
            id: 3,
            title: "Payment Failed",
            priority: "Medium",
            status: "In Progress",
          },
        ];
  });

  const [editingBug, setEditingBug] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("None");

  useEffect(() => {
    localStorage.setItem("bugs", JSON.stringify(bugs));
  }, [bugs]);

  const addBug = (bug) => {
    setBugs([...bugs, bug]);
  };
  const deleteBug = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this bug?"
    );

    if (confirmDelete) {
      setBugs(bugs.filter((bug) => bug.id !== id));
    }
  };

  const editBug = (bug) => {
    setEditingBug(bug);
  };

  const updateBug = (updatedBug) => {
    setBugs(bugs.map((bug) => (bug.id === updatedBug.id ? updatedBug : bug)));
    setEditingBug(null);
  };

  const filteredBugs = bugs
    .filter((bug) => {
      const matchesSearch = bug.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter = filter === "All" || bug.status === filter;

      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sort === "High") {
        const order = { High: 3, Medium: 2, Low: 1 };
        return order[b.priority] - order[a.priority];
      }

      if (sort === "Low") {
        const order = { Low: 1, Medium: 2, High: 3 };
        return order[a.priority] - order[b.priority];
      }

      return 0;
    });

  return (
    <div className="container">
      <h1>🐞 Bug Tracking System</h1>

      <Dashboard bugs={bugs} />

      <BugChart bugs={bugs} />

      <AddBug addBug={addBug} editingBug={editingBug} updateBug={updateBug} />

      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        sort={sort}
        setSort={setSort}
      />
      <BugList bugs={filteredBugs} deleteBug={deleteBug} editBug={editBug} />
    </div>
  );
}

export default App;
