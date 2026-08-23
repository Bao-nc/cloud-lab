import { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);

  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Lấy danh sách sinh viên
  const getStudents = () => {
    fetch("/api/students")
      .then((response) => response.json())
      .then((data) => {
        console.log("Dữ liệu sinh viên:", data);
        setStudents(data);
      })
      .catch((error) => {
        console.error("Lỗi:", error);
      });
  };

  useEffect(() => {
    getStudents();
  }, []);

  // Xử lý nhập form
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newStudent = {
      studentId: studentId,
      name: name,
      email: email,
    };

    try {
      const response = await fetch("/api/students", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newStudent),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Không thể thêm sinh viên");
        return;
      }

      alert("Thêm sinh viên thành công!");

      // Xóa nội dung form
      setStudentId("");
      setName("");
      setEmail("");

      // Cập nhật lại danh sách
      getStudents();
    } catch (error) {
      console.error("Lỗi:", error);
      alert("Không thể kết nối đến Backend");
    }
  };

  return (
    <div style={{ maxWidth: "900px", margin: "0 auto", padding: "30px" }}>
      <h1>Quản lý sinh viên</h1>

      {/* CÂU 48 */}
      <h2>Thêm sinh viên</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>MSSV: </label>
          <input
            type="text"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            placeholder="Nhập MSSV"
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Họ tên: </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nhập họ tên"
            required
          />
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Email: </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Nhập email"
            required
          />
        </div>

        <button type="submit">Thêm sinh viên</button>
      </form>

      <hr />

      {/* CÂU 47 */}
      <h2>Danh sách sinh viên</h2>

      {students.length === 0 ? (
        <p>Chưa có sinh viên</p>
      ) : (
        <table border="1" cellPadding="10">
          <thead>
            <tr>
              <th>MSSV</th>
              <th>Họ tên</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {students.map((student) => (
              <tr key={student._id}>
                <td>{student.studentId}</td>
                <td>{student.name}</td>
                <td>{student.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;