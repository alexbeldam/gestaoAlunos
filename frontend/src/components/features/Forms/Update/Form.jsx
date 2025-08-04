import Input from "../../../commons/Input/Input";
import { useForm } from "react-hook-form";
import { useUpdateStudent } from "../../../../hooks/students";
import { studentValidationSchema } from "./utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";

export default function Form({ student, hide }) {
  const { _id: id } = student;
  const queryClient = useQueryClient();

  const { mutate: putStudent, isPending } = useUpdateStudent({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
      reset();
      toast.success("Atualizado com sucesso");
    },
    onError: (err) => {
      const { data } = err.response;

      toast.error(data.message);
    },
  });

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors, isDirty },
  } = useForm({
    resolver: zodResolver(studentValidationSchema),
    defaultValues: {
      name: student.name,
      attendance: String(student.attendance),
      grades: student.grades.map(String),
    },
  });

  function response(data) {
    hide();

    if (isDirty) putStudent({ id, dados: data });
  }

  return (
    <form id='update' onSubmit={handleSubmit(response)}>
      <Input type='text' placeholder='Nome' error={errors.name} {...register("name")} />
      <Input
        type='number'
        placeholder='Frequência (%)'
        error={errors.attendance}
        {...register("attendance")}
      />

      {Array.from({ length: 5 }, (_, i) => {
        return (
          <Input
            key={i}
            type='number'
            placeholder={`Nota ${i + 1}`}
            error={errors.grades?.[i]}
            {...register(`grades.${i}`)}
          />
        );
      })}
    </form>
  );
}
