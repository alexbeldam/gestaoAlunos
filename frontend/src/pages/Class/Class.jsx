import { Container, TableContainer } from "./Styles";
import { useGetStudents } from "../../hooks/students";
import { ClassStats, StudentTable } from "../../components";

export default function Stats() {
  const { data, isLoading } = useGetStudents({});

  return (
    <Container>
      {data?.students?.length == 0 ? (
        <h1>Nenhum aluno registrado</h1>
      ) : (
        <>
          <TableContainer>
            <h1>Alunos</h1>
            <StudentTable students={data?.students} />
          </TableContainer>
          <ClassStats students={data?.students} />
        </>
      )}
    </Container>
  );
}
