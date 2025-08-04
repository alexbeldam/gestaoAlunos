import { useMemo } from "react";
import { Container } from "./Styles";

export default function ClassStats({ students }) {
  const studentsWithAvg = useMemo(() => {
    return students?.map((student) => ({
      ...student,
      avg: student.grades.reduce((sum, grade) => sum + grade, 0) / student.grades.length,
    }));
  }, [students]);

  const classAvgs = useMemo(() => {
    return studentsWithAvg?.length > 0
      ? Array.from({ length: 5 }, (_, i) => {
          const sum = studentsWithAvg.reduce((acc, student) => acc + student.grades[i], 0);
          return sum / studentsWithAvg.length;
        })
      : [];
  }, [studentsWithAvg]);

  const globalAvg = useMemo(() => {
    return studentsWithAvg?.length > 0
      ? studentsWithAvg.reduce((acc, student) => acc + student.avg, 0) / studentsWithAvg.length
      : 0;
  }, [studentsWithAvg]);

  const belowAttd = studentsWithAvg?.filter((s) => s.attendance < 75);
  const aboveAvg = studentsWithAvg?.filter((s) => s.avg > globalAvg);

  if (!students || students.length === 0) return;

  return (
    <Container>
      <h1>Média da turma por matéria</h1>
      <table>
        {classAvgs.map((avg, i) => (
          <tr key={`avg-${i}`}>
            <th>Matéria {i + 1}</th>
            <td>{avg.toFixed(2)}</td>
          </tr>
        ))}
        <tr>
          <th>Geral</th>
          <td>{globalAvg.toFixed(2)}</td>
        </tr>
      </table>
      <h1>Alunos acima da média geral</h1>
      {aboveAvg.length > 0 ? (
        aboveAvg.map((s) => <p key={s._id}>{s.name}</p>)
      ) : (
        <p>Nenhum aluno acima da média.</p>
      )}
      <h1>Alunos com frequência abaixo de 75%</h1>
      {belowAttd.length > 0 ? (
        belowAttd.map((s) => <p key={`b-${s._id}`}>{s.name}</p>)
      ) : (
        <p>Nenhum aluno com frequência abaixo de 75%.</p>
      )}
    </Container>
  );
}
