import {useState} from "react";
import { useEffect } from "react";

function App() {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [dateofbirth, setDateOfBirth] = useState("");
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/list")
      .then(res => res.json())
      .then(data => {
        setUsers(Object.values(data));
      })
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const userData = { id, name, age, dateofbirth };
    let url = "http://127.0.0.1:8000/add";
    let method = "POST";
    if (editId !== null) {
      url = `http://127.0.0.1:8000/update/${editId}`;
      method = "PUT";
    }
    fetch(url, {
      method: method,
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(userData),
    })
      .then(res => res.json())
      .then(data => {
        setUsers(Object.values(data));
        setId("");
        setName("");
        setAge("");
        setDateOfBirth("");
        setEditId(null);
      })
  };

  const handleEdit = (user) => {
    setId(user.id);
    setName(user.name);
    setAge(user.age);
    setDateOfBirth(user.dateofbirth);
    setEditId(user.id);
  };

  const handleDelete = (uid) => {
    fetch(`http://127.0.0.1:8000/delete/${uid}`, {
      method: "DELETE",
    })
      .then(res => res.json())
      .then(data => {
        setUsers(Object.values(data));
      })
  };

  return (
    <div className="container">
      <h2 className="title">User Registration Form</h2>
      <form onSubmit={handleSubmit}>

        <label>Enter ID: </label>
        <input
          placeholder="Enter your ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        /> <br/>

        <label>Enter Name: </label>
        <input
          placeholder="Enter your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        /> <br/>

        <label>Enter Age: </label>
        <input
          placeholder="Enter your Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        /> <br/>

        <label>Enter Date Of Birth: </label>
        <input
          placeholder="Enter your Date Of Birth"
          value={dateofbirth}
          onChange={(e) => setDateOfBirth(e.target.value)}
        /> <br/>

        <button type="submit">
          {editId ? "Update User" : "Submit"}
        </button>
      </form>

<h3 className="title">User Records</h3>

<table className="records-table">
  <thead>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Age</th>
      <th>DOB</th>
      <th>Actions</th>
    </tr>
  </thead>

  <tbody>
    {users.map((user) => (
      <tr key={user.id}>
        <td>{user.id}</td>
        <td>{user.name}</td>
        <td>{user.age}</td>
        <td>{user.dateofbirth}</td>

        <td className="actions">
          <button className="edit-btn"
            onClick={() => handleEdit(user)}
          >
            ✏️
          </button>

          <button className="delete-btn"
            onClick={() => handleDelete(user.id)}
          >
            🗑️
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>

    </div>
  );
}

export default App;