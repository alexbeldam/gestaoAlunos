import { Actions, Table } from "./Styles";
import DeleteModal from "../Modals/Delete/Modal";
import UpdateModal from "../Modals/Update/Modal";

export default function StudentTable({ students }) {
  if (!students) return;

  return (
    <Table>
      <thead>
        <tr>
          <th>Nome</th>
          <th>Frequência</th>
          {[...Array(5)].map((_, i) => (
            <th key={`th-${i}`}>Matéria {i + 1}</th>
          ))}
          <th>Ações</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s, i) => (
          <tr key={`tr-${i}`}>
            <td>{s.name}</td>
            <td>{s.attendance}%</td>
            {s.grades?.map((g, i) => (
              <td key={`td-${i}`}>{g}</td>
            ))}
            <Actions>
              <UpdateModal student={s} />
              <DeleteModal student={s} />
            </Actions>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
