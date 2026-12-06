const API_URL = "http://localhost:3001/students";

async function handleResponse(response) {
  if (!response.ok) {
    throw new Error(`Request failed (${response.status}). Make sure JSON Server is running.`);
  }
  if (response.status === 204) return null;
  return response.json();
}

export async function getStudents() {
  const response = await fetch(API_URL);
  return handleResponse(response);
}

export async function addStudent(student) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
  return handleResponse(response);
}

export async function updateStudent(id, student) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });
  return handleResponse(response);
}

export async function deleteStudent(id) {
  const response = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return handleResponse(response);
}
