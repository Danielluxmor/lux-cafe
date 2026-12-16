import { Search } from "lucide-react";

export default function SearchBar({
  searchTerm = "",
  onSearchChange = () => {},
  actions = null,
}) {
  return (
    <div className="search-bar">
      <Search size={20} className="search-icon" />

      <input
        type="text"
        placeholder="Search Lux Cafe..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      {/* Optional slot on the right side (e.g. filter button) */}
      {actions}
    </div>
  );
}