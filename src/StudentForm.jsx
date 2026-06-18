import { useState, useEffect, useCallback } from "react";
import { FaPlus, FaSave, FaTimes } from "react-icons/fa";
import { MAJORS } from "./data/majors";

export default function StudentForm({
  onAddStudent,
  onUpdateStudent,
  editingStudent,
  onCancelEdit,
}) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [major, setMajor] = useState(MAJORS[0]);


  useEffect(() => {
    if (editingStudent) {
      setName(editingStudent.name);
      setAge(String(editingStudent.age));
      setMajor(editingStudent.major);
    } else {
      setName("");
      setAge("");
      setMajor(MAJORS[0]);
    }
  }, [editingStudent]);

  const resetForm = useCallback(() => {
    setName("");
    setAge("");
    setMajor(MAJORS[0]);
  }, []);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      if (!name.trim() || !age) return;

      if (editingStudent) {
        onUpdateStudent({
          ...editingStudent,
          name: name.trim(),
          age: Number(age),
          major,
        });
      } else {
        onAddStudent({
          name: name.trim(),
          age: Number(age),
          major,
        });
      }
      resetForm();
    },
    [name, age, major, editingStudent, onAddStudent, onUpdateStudent, resetForm],
  );

  const handleCancel = useCallback(() => {
    resetForm();
    onCancelEdit();
  }, [resetForm, onCancelEdit]);

  return (
    <form className="row g-2 align-items-end mb-4" onSubmit={handleSubmit}>
      <div className="col-12 col-md-3">
        <label className="form-label">Student Name</label>
        <input
          type="text"
          className="form-control"
          placeholder="e.g. Nguyen Van A"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="col-6 col-md-2">
        <label className="form-label">Age</label>
        <input
          type="number"
          min="15"
          max="60"
          className="form-control"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
      </div>

      <div className="col-6 col-md-3">
        <label className="form-label">Major</label>
        <select
          className="form-select"
          value={major}
          onChange={(e) => setMajor(e.target.value)}
        >
          {MAJORS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div className="col-12 col-md-4 d-flex gap-2">
        <button
          type="submit"
          className={`btn ${editingStudent ? "btn-success" : "btn-primary"} flex-grow-1`}
        >
          {editingStudent ? (
            <>
              <FaSave className="me-1" /> Save Changes
            </>
          ) : (
            <>
              <FaPlus className="me-1" /> Add Student
            </>
          )}
        </button>

        {editingStudent && (
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={handleCancel}
          >
            <FaTimes className="me-1" /> Cancel
          </button>
        )}
      </div>
    </form>
  );
}
