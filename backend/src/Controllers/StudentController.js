import StudentModel from "../Models/StudentModel.js";

class StudentController {
  async Create(req, res) {
    try {
      const student = await StudentModel.create(req.body);

      return res.status(200).json({ student });
    } catch (error) {
      if (error.code === 11000) return res.status(409).json({ message: "Nome já cadastrado" });

      console.error("[Create Student Error]", error);

      return res
        .status(500)
        .json({ message: "Erro interno ao criar aluno. Tente novamente mais tarde" });
    }
  }

  async Read(req, res) {
    try {
      const students = await StudentModel.find().sort({ name: 1 });

      return res.status(200).json({ students });
    } catch (error) {
      console.error("[Read Students Error]", error);

      return res
        .status(500)
        .json({ message: "Erro interno ao ler alunos. Tente novamente mais tarde" });
    }
  }

  async Update(req, res) {
    try {
      const { id } = req.params;
      const student = await StudentModel.findByIdAndUpdate(id, req.body, { new: true });

      return res.status(200).json({ student });
    } catch (error) {
      if (error.code === 11000) return res.status(409).json({ message: "Nome já cadastrado" });

      console.error("[Update Student Error]", error);

      return res
        .status(500)
        .json({ message: "Erro interno ao atualizar aluno. Tente novamente mais tarde" });
    }
  }

  async Delete(req, res) {
    try {
      const { id } = req.params;

      await StudentModel.findByIdAndDelete(id);

      return res.sendStatus(200);
    } catch (error) {
      console.error("[Delete Student Error]", error);

      return res
        .status(500)
        .json({ message: "Erro interno ao deletar aluno. Tente novamente mais tarde" });
    }
  }
}

export default new StudentController();
