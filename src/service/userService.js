import { apiClient } from "./apiClient";

// GET all users
export const getUsers = async () => {
  return await apiClient("/users", "GET");
};

// GET single user
export const getUser = async (id) => {
  return await apiClient(`/users/${email}`, "GET");
};

// CREATE user
export const addUser = async (userData) => {
  return await apiClient("/users", "POST", userData);
};

// UPDATE user
export const updateUser = async (userData) => {
  return await apiClient(`/users/${userData.email}`, "PUT", userData);
};

// DELETE user
export const deleteUser = async (email) => {
  return await apiClient(`/users/${email}`, "DELETE");
};


