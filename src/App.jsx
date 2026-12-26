
import { useEffect, useState } from "react";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import DepartmentChart from "./components/DepartmentChart";
import PassFailChart from "./components/PassFailChart";
import SemesterChart from "./components/SemesterChart";
import StudentTable from "./components/StudentTable";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [department, setDepartment] = useState("All");
  const [semester, setSemester] = useState("All");
  const [result, setResult] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);

  async function fetchStudents() {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://localhost:3001/students");

      if (!response.ok) {
        throw new Error("Unable to load student records.");
      }

      const data = await response.json();
      setStudents(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  const departments = [...new Set(students.map((s) => s.department))];

  const filteredStudents = students.filter((student) => {
    const departmentMatch =
      department === "All" || student.department === department;

    const semesterMatch =
      semester === "All" || student.semester === Number(semester);

    const resultMatch =
      result === "All" ||
      (result === "Pass" && student.marks >= 40) ||
      (result === "Fail" && student.marks < 40);

    return departmentMatch && semesterMatch && resultMatch;
  });

  const totalStudents = filteredStudents.length;

  const passedStudents = filteredStudents.filter(
    (student) => student.marks >= 40
  );

  const failedStudents = filteredStudents.filter(
    (student) => student.marks < 40
  );

  const averageMarks =
    totalStudents > 0
      ? (
          filteredStudents.reduce((sum, student) => sum + student.marks, 0) /
          totalStudents
        ).toFixed(1)
      : 0;

  const passRate =
    totalStudents > 0
      ? Math.round((passedStudents.length / totalStudents) * 100)
      : 0;

  const departmentData = departments
    .map((dept) => {
      const departmentStudents = filteredStudents.filter(
        (student) => student.department === dept
      );

      const average =
        departmentStudents.length > 0
          ? departmentStudents.reduce(
              (sum, student) => sum + student.marks,
              0
            ) / departmentStudents.length
          : 0;

      return {
        department: dept,
        average: Number(average.toFixed(1))
      };
    })
    .filter((item) => item.average > 0);

  const passFailData = [
    { name: "Pass", value: passedStudents.length },
    { name: "Fail", value: failedStudents.length }
  ];

  const semesterData = [1, 2, 3, 4]
    .map((sem) => {
      const semesterStudents = filteredStudents.filter(
        (student) => student.semester === sem
      );

      const average =
        semesterStudents.length > 0
          ? semesterStudents.reduce(
              (sum, student) => sum + student.marks,
              0
            ) / semesterStudents.length
          : 0;

      return {
        semester: `Sem ${sem}`,
        average: Number(average.toFixed(1))
      };
    })
    .filter((item) => item.average > 0);

  function selectDepartment(dept) {
    setDepartment(dept);
    setResult("All");
    setSelectedStudent(null);
  }

  function selectSemester(sem) {
    setSemester(Number(sem.replace("Sem ", "")));
    setResult("All");
    setSelectedStudent(null);
  }

  function selectResult(value) {
    setResult(value);
    setSelectedStudent(null);
  }

  function resetFilters() {
    setDepartment("All");
    setSemester("All");
    setResult("All");
    setSelectedStudent(null);
  }

  if (loading) {
    return (
      <div className="status-screen">
        <h2>Loading UniTrack... 🌸</h2>
        <p>Please wait while we load student records.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status-screen">
        <h2>Oops! Something went wrong.</h2>
        <p>{error}</p>
        <button onClick={fetchStudents}>Try Again</button>
      </div>
    );
  }

  if (students.length === 0) {
    return (
      <div className="status-screen">
        <h2>No Student Data Found 📚</h2>
        <p>Please add student records to db.json.</p>
      </div>
    );
  }

  return (
    <div className="app-layout" id="dashboard">
      <Sidebar />

      <main className="main-content">
        <Header />

        <section className="filter-section">
          <div>
            <label>Department</label>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="All">All Departments</option>
              {departments.map((dept) => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>

          <div>
            <label>Semester</label>
            <select
              value={semester}
              onChange={(e) =>
                setSemester(e.target.value === "All" ? "All" : Number(e.target.value))
              }
            >
              <option value="All">All Semesters</option>
              {[1, 2, 3, 4].map((sem) => (
                <option key={sem} value={sem}>Semester {sem}</option>
              ))}
            </select>
          </div>

          <div>
            <label>Result</label>
            <select
              value={result}
              onChange={(e) => setResult(e.target.value)}
            >
              <option value="All">All Results</option>
              <option value="Pass">Pass</option>
              <option value="Fail">Fail</option>
            </select>
          </div>

          <button className="reset-button" onClick={resetFilters}>
            Reset Filters
          </button>
        </section>

        <section className="summary-grid">
          <div className="summary-card pink">
            <span>👩‍🎓</span>
            <p>Total Students</p>
            <h2>{totalStudents}</h2>
          </div>

          <div className="summary-card green">
            <span>✅</span>
            <p>Passed Students</p>
            <h2>{passedStudents.length}</h2>
          </div>

          <div className="summary-card yellow">
            <span>📊</span>
            <p>Average Marks</p>
            <h2>{averageMarks}</h2>
          </div>

          <div className="summary-card purple">
            <span>🌟</span>
            <p>Pass Percentage</p>
            <h2>{passRate}%</h2>
          </div>
        </section>

        <section className="charts-section" id="analytics">
          {totalStudents === 0 ? (
            <div className="empty-message">
              No students match the selected filters.
            </div>
          ) : (
            <>
              <DepartmentChart
                data={departmentData}
                onSelect={selectDepartment}
              />

              <PassFailChart
                data={passFailData}
                onSelect={selectResult}
              />

              <SemesterChart
                data={semesterData}
                onSelect={selectSemester}
              />
            </>
          )}
        </section>

        <StudentTable
          students={filteredStudents}
          onSelect={setSelectedStudent}
        />

        {selectedStudent && (
          <div className="student-details">
            <button
              className="close-button"
              onClick={() => setSelectedStudent(null)}
            >
              ✕
            </button>

            <h3>Student Details 🎓</h3>
            <p><strong>Name:</strong> {selectedStudent.name}</p>
            <p><strong>Roll Number:</strong> {selectedStudent.rollNumber}</p>
            <p><strong>Department:</strong> {selectedStudent.department}</p>
            <p><strong>Semester:</strong> {selectedStudent.semester}</p>
            <p><strong>Marks:</strong> {selectedStudent.marks}</p>
            <p>
              <strong>Result:</strong>{" "}
              {selectedStudent.marks >= 40 ? "Pass" : "Fail"}
            </p>
          </div>
        )}

        <footer className="footer">
          Made with 💚 UniTrack Student Analytics Dashboard
        </footer>
      </main>
    </div>
  );
}

export default App;
