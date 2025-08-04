import Input from "../../../commons/Input/Input";
import FormButton from "../../../commons/FormButton/FormButton";
import { Container } from "./Styles";
import { useForm } from "react-hook-form";
import { useCreateStudent } from "../../../../hooks/students";
import { studentValidationSchema } from "./utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";

export default function Form() {
  const queryClient = useQueryClient();

  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(studentValidationSchema) });

  const { mutate: postStudent, isPending } = useCreateStudent({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
      reset();
      toast.success("Cadastrado com sucesso");
    },
    onError: (err) => {
      const { data } = err.response;

      toast.error(data.message);
    },
  });

  return (
    <Container onSubmit={handleSubmit(postStudent)}>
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

      <FormButton type='submit'>Enviar</FormButton>
    </Container>
  );
}
