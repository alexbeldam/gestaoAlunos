import { useQuery, useMutation } from "@tanstack/react-query";
import {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} from "../services/api/endpoints";

export function useGetStudents({ onSuccess = () => {}, onError = () => {} }) {
  return useQuery({
    queryKey: ["students"],
    queryFn: getStudents,
    onSuccess,
    onError,
  });
}

export function useCreateStudent({ onSuccess = () => {}, onError = () => {} }) {
  return useMutation({
    mutationFn: createStudent,
    onSuccess,
    onError,
  });
}

export function useUpdateStudent({ onSuccess = () => {}, onError = () => {} }) {
  return useMutation({
    mutationFn: ({ id, dados }) => updateStudent(id, dados),
    onSuccess,
    onError,
  });
}

export function useDeleteStudent({ onSuccess = () => {}, onError = () => {} }) {
  return useMutation({
    mutationFn: deleteStudent,
    onSuccess,
    onError,
  });
}
