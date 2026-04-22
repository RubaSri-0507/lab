import { useEffect, useState } from "react";
function App() {
  const [page, setPage] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [registerData, setRegisterData] = useState({ username: "", password: "" });
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [studentData, setStudentData] = useState({
    name: "",
    email: "",
    course: "",
  });
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState("");
  const containerStyle = {
    width: "400px",
    margin: "30px auto",
    padding: "20px",
    border: "1px solid #ffffff",
  };
  const inputStyle = {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
    boxSizing: "border-box",
  };
  const buttonStyle = {
    padding: "8px 12px",
    marginRight: "10px",
    marginBottom: "10px",
    color: "#000000",
    backgroundColor: "#6965dc",};
  const fetchStudents = async () => {
    const response = await fetch("http://localhost:3000/students/get");
    const data = await response.json();

    if (data.success) {
      setStudents(data.students);
    }
  };
  useEffect(() => {
    if (isLoggedIn) {
      fetchStudents();
    }
  }, [isLoggedIn]);
  const handleRegister = async () => {
    if (!registerData.username || !registerData.password) {
      alert("Please fill all fields");
      return;
    }
    const response = await fetch("http://localhost:3000/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(registerData),
    });
    const data = await response.json();
    alert(data.message);

    if (data.success) {
      setRegisterData({ username: "", password: "" });
      setPage("login");
    }
  };
  const handleLogin = async () => {
    if (!loginData.username || !loginData.password) {
      alert("Please fill all fields");
      return;
    }
    const response = await fetch("http://localhost:3000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginData),
    });
    const data = await response.json();
    alert(data.message);

    if (data.success) {
      setIsLoggedIn(true);
      setPage("dashboard");
      setLoginData({ username: "", password: "" });
    }
  };
  const handleAddOrUpdateStudent = async () => {
    if (!studentData.name || !studentData.email || !studentData.course) {
      alert("Please fill all fields");
      return;
    }
    const url = editId
      ? `http://localhost:3000/students/update/${editId}`
      : "http://localhost:3000/students/add";
    const method = editId ? "PUT" : "POST";
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(studentData),
    });
    const data = await response.json();
    alert(editId ? "Student updated" : "Student added");
    if (data.success) {
      setStudentData({ name: "", email: "", course: "" });
      setEditId("");
      fetchStudents();
    }
  };
  const handleEdit = (student) => {
    setStudentData({
      name: student.name,
      email: student.email,
      course: student.course,
    });
    setEditId(student._id);
  };
  const handleDelete = async (id) => {
    const response = await fetch(`http://localhost:3000/students/delete/${id}`, {
      method: "DELETE",
    });

    const data = await response.json();
    alert(data.message);

    if (data.success) {
      fetchStudents();
    }
  };
  const handleLogout = () => {
    setIsLoggedIn(false);
    setPage("login");
    setEditId("");
    setStudentData({ name: "", email: "", course: "" });
  };
  return (
    <div style={containerStyle}>
      {!isLoggedIn && page === "login" && (
        <div>
          <h2>Login Page</h2>
          <input
            style={inputStyle}
            type="text"
            placeholder="Username"
            value={loginData.username}
            onChange={(e) =>
              setLoginData({ ...loginData, username: e.target.value })
            }
          />
          <input
            style={inputStyle}
            type="password"
            placeholder="Password"
            value={loginData.password}
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
          />
          <button style={buttonStyle} onClick={handleLogin}>
            Login
          </button>
          <button style={buttonStyle} onClick={() => setPage("register")}>
            Go to Register
          </button>
        </div>
      )}

      {!isLoggedIn && page === "register" && (
        <div>
          <h2>Register Page</h2>
          <input
            style={inputStyle}
            type="text"
            placeholder="Username"
            value={registerData.username}
            onChange={(e) =>
              setRegisterData({ ...registerData, username: e.target.value })
            }
          />
          <input
            style={inputStyle}
            type="password"
            placeholder="Password"
            value={registerData.password}
            onChange={(e) =>
              setRegisterData({ ...registerData, password: e.target.value })
            }
          />
          <button style={buttonStyle} onClick={handleRegister}>
            Register
          </button>
          <button style={buttonStyle} onClick={() => setPage("login")}>
            Back to Login
          </button>
        </div>
      )}

      {isLoggedIn && page === "dashboard" && (
        <div>
          <h2>Dashboard</h2>
          <button style={buttonStyle} onClick={handleLogout}>
            Logout
          </button>

          <h2>{editId ? "Update Student" : "Add Student"}</h2>
          <input
            style={inputStyle}
            type="text"
            placeholder="Name"
            value={studentData.name}
            onChange={(e) =>
              setStudentData({ ...studentData, name: e.target.value })
            }
          />
          <input
            style={inputStyle}
            type="email"
            placeholder="Email"
            value={studentData.email}
            onChange={(e) =>
              setStudentData({ ...studentData, email: e.target.value })
            }
          />
          <input
            style={inputStyle}
            type="text"
            placeholder="Course"
            value={studentData.course}
            onChange={(e) =>
              setStudentData({ ...studentData, course: e.target.value })
            }
          />
          <div>
            <button style={buttonStyle} onClick={handleAddOrUpdateStudent}>
              {editId ? "Update Student" : "Add Student"}
            </button>
            <button
              style={buttonStyle}
              onClick={() => {
                setEditId("");
                setStudentData({ name: "", email: "", course: "" });
              }}
            >
              Clear
            </button>
          </div>

          <h2>Student List</h2>
          {students.map((student) => (
            <div
              key={student._id}
              style={{ border: "1px solid #ddd", padding: "10px", marginBottom: "10px" }}
            >
              <div>ID: {student._id}</div>
              <div>Name: {student.name}</div>
              <div>Email: {student.email}</div>
              <div>Course: {student.course}</div>
              <button style={buttonStyle} onClick={() => handleEdit(student)}>
                Edit
              </button>
              <button style={buttonStyle} onClick={() => handleDelete(student._id)}>
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default App;