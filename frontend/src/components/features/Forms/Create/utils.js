import z from "zod";

export const studentValidationSchema = z.object({
  name: z.string().min(1, "O nome é obrigatório"),
  attendance: z
    .string()
    .min(1, "A frequência é obrigatória")
    .pipe(
      z.coerce
        .number({ required_error: "A frequência é obrigatória" })
        .min(0, "Frequência minima é 0")
        .max(100, "Frequência máxima é 100")
    ),
  grades: z.array(
    z
      .string()
      .min(1, "Campo obrigatório")
      .pipe(
        z.coerce
          .number({ required_error: "Campo obrigatório" })
          .min(0, "Nota mínima é 0")
          .max(10, "Nota máxima é 10")
      )
  ),
});
