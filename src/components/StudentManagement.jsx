import {
  useReducer,
  useState,
  useMemo,
  useCallback,
  useEffect,
  useContext,
} from "react";
import { studentReducer, STUDENT_ACTIONS } from "../reducers/studentReducer";
import { initialStudents } from "../data/initialStudents";
import { ALL_MAJORS_OPTION } from "../data/majors";
import { generateStudentId } from "../utils/generateId";
import { ThemeContext } from "../contexts/ThemeContext";
import StudentForm from "../StudentForm";
import SearchFilter from "../data/SearchFilter";
import StudentTable from "../StudentTable";

const STORAGE_KEY = "students";

function loadStudentsFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialStudents;
  } catch (error) {
    console.warn("Không đọc được dữ liệu học sinh từ localStorage:", error);
    return initialStudents;
  }
}

export default function StudentManagement() {
  const { darkMode } = useContext(ThemeContext);

  const [students, dispatch] = useReducer(
    studentReducer,
    initialStudents,
    loadStudentsFromStorage,
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  }, [students]);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMajor, setSelectedMajor] = useState(ALL_MAJORS_OPTION);
  const [editingStudent, setEditingStudent] = useState(null);

  const handleAddStudent = useCallback(
    (studentData) => {
      const newStudent = {
        id: generateStudentId(students),
        ...studentData,
      };
      dispatch({ type: STUDENT_ACTIONS.ADD_STUDENT, payload: newStudent });
    },
    [students],
  );

  const handleUpdateStudent = useCallback((updatedStudent) => {
    dispatch({ type: STUDENT_ACTIONS.UPDATE_STUDENT, payload: updatedStudent });
    setEditingStudent(null);
  }, []);

  const handleDeleteStudent = useCallback((id) => {
    dispatch({ type: STUDENT_ACTIONS.DELETE_STUDENT, payload: id });
    setEditingStudent((current) => (current?.id === id ? null : current));
  }, []);

  const handleEditStudent = useCallback((student) => {
    setEditingStudent(student);
  }, []);

  const handleCancelEdit = useCallback(() => {
    setEditingStudent(null);
  }, []);

  const filteredStudents = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();
    return students.filter((student) => {
      const matchesSearch = student.name.toLowerCase().includes(keyword);
      const matchesMajor =
        selectedMajor === ALL_MAJORS_OPTION || student.major === selectedMajor;
      return matchesSearch && matchesMajor;
    });
  }, [students, searchTerm, selectedMajor]);

  return (
    <div className={`card shadow-sm ${darkMode ? "bg-dark text-light border-secondary" : ""}`}>
      <div className="card-body">
        <StudentForm
          onAddStudent={handleAddStudent}
          onUpdateStudent={handleUpdateStudent}
          editingStudent={editingStudent}
          onCancelEdit={handleCancelEdit}
        />

        <SearchFilter
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedMajor={selectedMajor}
          onMajorChange={setSelectedMajor}
        />

        <div className="d-flex justify-content-between align-items-center mb-2">
          <h5 className="m-0">Student List</h5>
          <span className="badge bg-primary">
            Total: {filteredStudents.length}
          </span>
        </div>

        <StudentTable
          students={filteredStudents}
          onEdit={handleEditStudent}
          onDelete={handleDeleteStudent}
        />
      </div>
    </div>
  );
}
