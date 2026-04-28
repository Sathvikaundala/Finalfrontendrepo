const BASE_URL = "http://localhost:8080/api";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const cloneFormData = (formData) => {
  const cloned = new FormData();
  formData.forEach((value, key) => {
    cloned.append(key, value);
  });
  return cloned;
};

const parseResponse = async (res) => {
  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    const data = await res.json();
    return data.message || JSON.stringify(data);
  }
  return res.text();
};

// AUTH
export const registerUser = async (user) => {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return res.text();
};

export const loginUser = async (user) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
  return res.json();
};

// RESOURCES
export const getResources = async () => {
  const res = await fetch(`${BASE_URL}/resources`);
  return res.json();
};

export const uploadResource = async (formData) => {
  const endpoints = ["/resources/upload", "/resources"];
  const errors = [];

  for (const endpoint of endpoints) {
    try {
      const res = await fetch(`${BASE_URL}${endpoint}`, {
        method: "POST",
        headers: { ...getAuthHeaders() },
        body: cloneFormData(formData),
      });

      const payload = await parseResponse(res);
      if (res.ok) {
        return payload || "Upload successful";
      }

      errors.push(`${endpoint}: ${payload || `HTTP ${res.status}`}`);
    } catch (err) {
      errors.push(`${endpoint}: ${err.message}`);
    }
  }

  throw new Error(errors.join(" | "));
};

export const downloadResource = async (id) => {
  const res = await fetch(`${BASE_URL}/resources/download/${id}`);
  return res.json();
};