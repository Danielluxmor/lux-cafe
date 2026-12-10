import { Search } from "lucide-react";

export default function SearchBar({
  searchTerm = "",
  onSearchChange = () => {},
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
    </div>
  );
}