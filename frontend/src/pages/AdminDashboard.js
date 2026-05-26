import React, { useEffect, useState } from "react";

function AdminDashboard() {
  const token = localStorage.getItem("token");

  const [users, setUsers] = useState([]);
  const [editUserId, setEditUserId] = useState(null);

  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    role: "",
  });

  const getUsers = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/users",
        {
          headers: {
            Authorization: token,
          },
        }
      );

      const data = await response.json();

      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  // Start Edit
  const handleEdit = (user) => {
    setEditUserId(user._id);

    setEditForm({
      name: user.name,
      email: user.email,
      role: user.role,
    });
  };

  // Update User
  const updateUser = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/users/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: token,
          },
          body: JSON.stringify(editForm),
        }
      );

      const data = await response.json();

      alert(data.message);

      setEditUserId(null);

      getUsers();
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>Admin Dashboard</h2>

      <button
        style={{
          padding: "10px",
          background: "red",
          color: "white",
          border: "none",
          marginBottom: "20px",
          cursor: "pointer",
        }}
        onClick={logout}
      >
        Logout
      </button>

      <table
        border="1"
        cellPadding="10"
        width="100%"
        style={{
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Created</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user._id}>
              {/* Name */}
              <td>
                {editUserId === user._id ? (
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        name: e.target.value,
                      })
                    }
                  />
                ) : (
                  user.name
                )}
              </td>

              {/* Email */}
              <td>
                {editUserId === user._id ? (
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        email: e.target.value,
                      })
                    }
                  />
                ) : (
                  user.email
                )}
              </td>

              {/* Role */}
              <td>
                {editUserId === user._id ? (
                  <select
                    value={editForm.role}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        role: e.target.value,
                      })
                    }
                  >
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                  </select>
                ) : (
                  user.role
                )}
              </td>

              {/* Created */}
              <td>
                {new Date(
                  user.createdAt
                ).toLocaleString()}
              </td>

              {/* Actions */}
              <td>
                {editUserId === user._id ? (
                  <>
                    <button
                      onClick={() =>
                        updateUser(user._id)
                      }
                      style={{
                        background: "green",
                        color: "white",
                        border: "none",
                        padding: "5px 10px",
                        marginRight: "10px",
                        cursor: "pointer",
                      }}
                    >
                      Save
                    </button>

                    <button
                      onClick={() =>
                        setEditUserId(null)
                      }
                      style={{
                        background: "gray",
                        color: "white",
                        border: "none",
                        padding: "5px 10px",
                        cursor: "pointer",
                      }}
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() =>
                      handleEdit(user)
                    }
                    style={{
                      background: "blue",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;