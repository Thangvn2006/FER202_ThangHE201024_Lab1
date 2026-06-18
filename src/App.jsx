import { useCallback } from "react";
import { FaMoon, FaSun, FaGraduationCap } from "react-icons/fa";
import useLocalStorage from "./hooks/useLocalStorage";
import { ThemeContext } from "./contexts/ThemeContext";
import StudentManagement from "./components/StudentManagement";

function App() {
  const [darkMode, setDarkMode] = useLocalStorage("darkMode", false);

  const toggleTheme = useCallback(() => {
    setDarkMode((prev) => !prev);
  }, [setDarkMode]);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      <div
        data-bs-theme={darkMode ? "dark" : "light"}
        className={`min-vh-100 ${darkMode ? "bg-dark text-light" : "bg-light"}`}
      >
        <nav
          className={`navbar navbar-expand ${
            darkMode
              ? "navbar-dark bg-dark border-bottom border-secondary"
              : "navbar-light bg-white border-bottom"
          }`}
        >
          <div className="container">
            <span className="navbar-brand d-flex align-items-center gap-2">
              <FaGraduationCap /> Student Management
            </span>
            <button
              className="btn btn-outline-secondary ms-auto"
              onClick={toggleTheme}
            >
              {darkMode ? (
                <>
                  <FaSun className="me-1" /> Light Mode
                </>
              ) : (
                <>
                  <FaMoon className="me-1" /> Dark Mode
                </>
              )}
            </button>
          </div>
        </nav>

        <div className="container py-4">
          <StudentManagement />
        </div>
      </div>
    </ThemeContext.Provider>
  );
}

export default App;
