"use client";

import { useState } from "react";
import {
  addUser,
  updateUser,
  deleteUser,
} from "../../../service/userService";

import AllUsers from "./allUsers/page";

export default function UserPage() {
  const [form, setForm] = useState({
    id: null,
    username: "",
    email: "",
    age: "",
  });

  const [refreshKey, setRefreshKey] = useState(0);

  // fill form from child click
  const handleSelectUser = (user) => {
    setForm(user);
  };

  // input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ADD
  const handleAdd = async (e) => {
    e.preventDefault();

    await addUser(form);

    resetForm();
    setRefreshKey((p) => p + 1);
  };

  // UPDATE
  const handleUpdate = async () => {
    if (!form.id) return alert("Select user first");

    await updateUser(form);

    resetForm();
    setRefreshKey((p) => p + 1);
  };

  // DELETE
  const handleDelete = async () => {
    if (!form.id) return alert("Select user first");

    await deleteUser(form.email);

    resetForm();
    setRefreshKey((p) => p + 1);
  };

  const resetForm = () => {
    setForm({ id: null, username: "", email: "", age: "" });
  };

  return (
    <section className="flex flex-col items-center m-10 pt-24 gap-6">

      {/* FORM */}
      <form className="flex flex-col gap-3 w-96">
        <h1 className="text-3xl font-bold">User Management</h1>

        <input
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Username"
          className="border p-2"
        />

        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="border p-2"
        />

        <input
          name="age"
          value={form.age}
          onChange={handleChange}
          placeholder="Age"
          className="border p-2"
        />

        <div className="flex gap-2">
          <button onClick={handleAdd} className="bg-blue-500 text-white px-3 py-2">
            Add
          </button>

          <button type="button" onClick={handleUpdate} className="bg-green-500 text-white px-3 py-2">
            Update
          </button>

          <button type="button" onClick={handleDelete} className="bg-red-500 text-white px-3 py-2">
            Delete
          </button>
        </div>
      </form>

      {/* USERS */}
      <AllUsers
        key={refreshKey}
        onSelectUser={handleSelectUser}
      />
    </section>
  );
}