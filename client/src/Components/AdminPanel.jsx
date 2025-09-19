import api from '../api/client';
import React, { useEffect, useState } from 'react';

const AdminPanel = () => {
  const [users, setUsers] = useState([]);
  const [editModalShow, setEditModalShow] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [editName, setEditName] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await api.get("/users");
        setUsers(response.data.users || []);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);

  const handleOpenEditModal = (user) => {
    setCurrentUser(user);
    setEditName(user.name);
    setEditModalShow(true);
  };

  const handleEditUser = (e) => {
    e.preventDefault();
    // Add code here for submitting the edited user if needed

    setEditModalShow(false);
    setCurrentUser(null);
  };

  const handleDelete = (userId) => {
    // Add code here for deleting the user if needed
  };

  return (
    <div className="min-h-screen bg-[#222831] flex flex-col items-center p-8">
      <h1 className="text-white text-[2rem] font-bold mb-6 text-center">Admin Panel</h1>
      <div className="bg-[#333842] rounded-lg shadow-2xl shadow-slate-700 p-6 w-full max-w-3xl">
        <h2 className="text-[#00ADB5] text-[1.5rem] font-semibold mb-4">All Users</h2>
        <table className="w-full text-white">
          <thead>
            <tr className="border-b border-[#444854]">
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id} className="border-b border-[#444854] hover:bg-[#333842]">
                <td className="p-4">{user.userName}</td>
                <td className="p-4">{user.email}</td>
                <td className="p-4 flex space-x-2">
                  <button
                    onClick={() => handleOpenEditModal(user)}
                    className="bg-[#00ADB5] text-white px-3 py-1 rounded hover:bg-[#027b81]"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editModalShow && (
        <div className="fixed inset-0 text-center bg-[#222831] text-white flex items-center justify-center z-10">
          <div className="bg-[#222831] px-[24px] rounded-[5px] shadow-2xl shadow-slate-700">
            <form onSubmit={handleEditUser}>
              <label htmlFor="name" className="text-[1.5rem]">Name:</label>
              <br />
              <input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                type="text"
                id="name"
                className="p-[10px] text-black rounded-md mt-2 mb-4 w-full"
                placeholder="Enter new name"
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  className="bg-white text-gray-800 text-[1.25rem] font-bold px-[20px] py-[10px] rounded-2xl hover:bg-[#027b81] my-[24px] mx-[10px]"
                  onClick={() => setEditModalShow(false)}
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="bg-[#00ADB5] text-[1.25rem] font-bold px-[20px] py-[10px] rounded-2xl hover:bg-[#027b81] my-[24px]"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
