"use client";

import { useEffect, useState } from "react";
import { getUsers } from "../../../../service/userService";

export default function AllUsers({ onSelectUser }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data);
  };

  return (
    <div className="grid md:grid-cols-3 gap-4 p-4 w-full">
      {users.map((user) => (
        <div
          key={user.id}
          onClick={() => onSelectUser(user)}
          className="border p-4 cursor-pointer hover:bg-gray-100"
        >
          <h1>Name: {user.username}</h1>
          <h1>Email: {user.email}</h1>
          <h1>Age: {user.age}</h1>
        </div>
      ))}
    </div>
  );
}