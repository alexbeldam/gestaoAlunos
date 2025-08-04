import mongoose from "mongoose";
import { z } from "zod";
import { validateRequest } from "zod-express-middleware";

const create = validateRequest({
  body: z.object({
    name: z.string({ required_error: "O nome é obrigatório" }).min(1, "O nome é obrigatório"),
    attendance: z
      .number({ required_error: "A frequência é obrigatória" })
      .min(0, "Frequência minima é 0")
      .max(100, "Frequência máxima é 100"),
    grades: z
      .array(z.number().min(0, "Nota mínima é 0").max(10, "Nota máxima é 10"), {
        required_error: "As notas são obrigatórias",
      })
      .length(5, "Deve haver 5 notas"),
  }),
});

const update = validateRequest({
  params: z.object({
    id: z.custom(mongoose.isValidObjectId, "O id não é válido"),
  }),
  body: z.object({
    name: z.string().min(1, "O nome não pode ser vazio").optional(),
    attendance: z
      .number()
      .min(0, "Frequência minima é 0")
      .max(100, "Frequência máxima é 100")
      .optional(),
    grades: z
      .array(z.number().min(0, "Nota mínima é 0").max(10, "Nota máxima é 10"))
      .length(5, "Deve haver 5 notas")
      .optional(),
  }),
});

const destroy = validateRequest({
  params: z.object({
    id: z.custom(mongoose.isValidObjectId, "O id não é válido"),
  }),
});

export default {
  create,
  update,
  destroy,
};
