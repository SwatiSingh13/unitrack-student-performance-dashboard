
function StudentTable({ students, onSelect }) {
  return (
    <div className="table-card" id="students">
      <div className="table-heading">
        <h3>Student Performance Records 📝</h3>
        <span>{students.length} students</span>
      </div>

      {students.length === 0 ? (
        <p className="no-data">No student records found.</p>
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Roll Number</th>
                <th>Department</th>
                <th>Semester</th>
                <th>Marks</th>
                <th>Result</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student) => (
                <tr
                  key={student.id}
                  onClick={() => onSelect(student)}
                  className="student-row"
                >
                  <td>{student.name}</td>
                  <td>{student.rollNumber}</td>
                  <td>{student.department}</td>
                  <td>{student.semester}</td>
                  <td>{student.marks}</td>
                  <td>
                    <span
                      className={
                        student.marks >= 40 ? "pass-badge" : "fail-badge"
                      }
                    >
                      {student.marks >= 40 ? "Pass" : "Fail"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default StudentTable;
