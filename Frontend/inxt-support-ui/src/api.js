const BASE_URL = "http://localhost:1211/api";

export const loginAPI = async (payload) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return res.json();
};

export const getAllUsers = async (token) => {
  const res = await fetch(`${BASE_URL}/admin/users`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
};

export const createUser = async (data, token, adminCode) => {
  const res = await fetch(`${BASE_URL}/admin/Createusers`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
      adminCode: adminCode
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateUser = async (id, data, token) => {
  const res = await fetch(`${BASE_URL}/admin/updateUser/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteUser = async (id, token) => {
  const res = await fetch(`${BASE_URL}/admin/deleteUser/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.json();
};
