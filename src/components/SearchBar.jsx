export default function SearchBar({
  searchTerm = "",
  onSearchChange = () => {},
}) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search for food..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <span>🔍</span>
    </div>
  );
}