
import { FaEdit, FaTrash } from "react-icons/fa";

export default function StudentTable({ students, onEdit, onDelete }) {
  if (students.length === 0) {
    return (
      <p className="text-center text-muted py-4 mb-0">
        Không tìm thấy học sinh nào phù hợp.
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Major</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <code>{student.id}</code>
              </td>
              <td>{student.name}</td>
              <td>{student.age}</td>
              <td>
                <span className="badge text-bg-light border">
                  {student.major}
                </span>
              </td>
              <td className="text-end">
                <button
                  className="btn btn-sm btn-outline-primary me-2"
                  onClick={() => onEdit(student)}
                >
                  <FaEdit className="me-1" /> Edit
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => onDelete(student.id)}
                >
                  <FaTrash className="me-1" /> Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
