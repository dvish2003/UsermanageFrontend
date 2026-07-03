"use client";
import React from "react";
import { useState } from "react";

const UserPage = () => {
  const [users, setUsers] = useState([
    {
      id: 1,
      username: "John Doe",
      email: "user@gmail.com",
      age: 25,
    },
    {
      id: 2,
      username: "Jane Doe",
      email: "jane@gmail.com",
      age: 30,
    },
    {
      id: 3,
      username: "Bob Smith",
      email: "bob@gmail.com",
      age: 35,
    },
    {
      id: 4,
      username: "Alice Johnson",
      email: "alice@gmail.com",
      age: 28,
    },
    {
      id: 5,
      username: "John Doe",
      email: "user@gmail.com",
      age: 25,
    },
    {
      id: 6,
      username: "Jane Doe",
      email: "jane@gmail.com",
      age: 30,
    },
    {
      id: 7,
      username: "Bob Smith",
      email: "bob@gmail.com",
      age: 35,
    },
    {
      id: 8,
      username: "Alice Johnson",
      email: "alice@gmail.com",
      age: 28,
    },
  ]);
  return (
    <section className="flex flex-col items-center justify-start m-10 pt-24 mx-8 h-auto gap-4">
      <div>
        <h1 className="text-5xl font-bold">User Management page</h1>
      </div>

      <div>
        <form action="" className="flex flex-col gap-3">
          <label htmlFor="username" className="font-extrabold">
            Username:
          </label>
          <input
            type="text"
            id="username"
            className="border border-gray-300 rounded-md p-2"
          />
          <label htmlFor="email" className="font-extrabold">
            Email:
          </label>
          <input
            type="email"
            id="email"
            className="border border-gray-300 rounded-md p-2"
          />
          <label htmlFor="age" className="font-extrabold">
            Age:
          </label>
          <input
            type="number"
            id="age"
            className="border border-gray-300 rounded-md p-2"
          />
          <div className="flex gap-4 mt-4">
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded-md"
            >
              Add User
            </button>
            <button
              type="submit"
              className="bg-green-500 text-white px-4 py-2 rounded-md"
            >
              Update User
            </button>
            <button
              type="submit"
              className="bg-red-500 text-white px-4 py-2 rounded-md"
            >
              Delete User
            </button>
          </div>
        </form>
      </div>

      <div className="grid 2xl:grid-cols-10 xl:grid-cols-6 lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2  h-full">
        {users.map((user) => (
          <div className="bg-transparent border border-black text-black p-4" key={user.id}>
            <h1>name : {user.username}</h1>
            <h1>email : {user.email}</h1>
            <h1>age : {user.age}</h1>
          </div>
        ))}
      </div>
    </section>
  );
};

export default UserPage;
