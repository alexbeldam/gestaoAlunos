import api from "./api.js";

export async function getStudents() {
  const { data } = await api.get("/students");

  return data;
}

export async function createStudent(body) {
  const { data } = await api.post("/students", body);

  return data;
}

export async function updateStudent(id, body) {
  const { data } = await api.put(`/students/${id}`, body);

  return data;
}

export async function deleteStudent(id) {
  const { data } = await api.delete(`/students/${id}`);

  return data;
}
