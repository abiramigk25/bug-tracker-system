function SearchFilter({ search, setSearch, filter, setFilter, sort, setSort }) {
  return (
    <div className="search-filter">
      <input
        type="text"
        placeholder="Search bugs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option>All</option>
        <option>Open</option>
        <option>In Progress</option>
        <option>Resolved</option>
      </select>

      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option>None</option>
        <option>High</option>
        <option>Low</option>
      </select>
    </div>
  );
}

export default SearchFilter;
