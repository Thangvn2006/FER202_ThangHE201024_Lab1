// components/SearchFilter.jsx
// Search box (lọc theo tên, cập nhật ngay khi gõ) + dropdown lọc theo chuyên ngành

import { FaSearch } from "react-icons/fa";
import { MAJORS, ALL_MAJORS_OPTION } from "../data/majors";

export default function SearchFilter({
  searchTerm,
  onSearchChange,
  selectedMajor,
  onMajorChange,
}) {
  return (
    <div className="row g-2 mb-3">
      <div className="col-12 col-md-7">
        <div className="input-group">
          <span className="input-group-text">
            <FaSearch />
          </span>
          <input
            type="text"
            className="form-control"
            placeholder="Search by student name..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      <div className="col-12 col-md-5">
        <select
          className="form-select"
          value={selectedMajor}
          onChange={(e) => onMajorChange(e.target.value)}
        >
          <option value={ALL_MAJORS_OPTION}>{ALL_MAJORS_OPTION}</option>
          {MAJORS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
