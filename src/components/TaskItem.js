import {
  TaskContainer,
  TaskText,
  ButtonsContainer,
  ConcluirButton,
  DeletarButton,
  ButtonText,
} from "../styles/TaskItemStyles";

export default function TaskItem({
  tarefa,
  onConcluir,
  onDeletar,
}) {
  return (
    <TaskContainer concluida={tarefa.concluida}>
      <TaskText concluida={tarefa.concluida}>
        {tarefa.titulo}
      </TaskText>

      <ButtonsContainer>
        <ConcluirButton
          concluida={tarefa.concluida}
          onPress={() => onConcluir(tarefa.id)}
        >
          <ButtonText>✓</ButtonText>
        </ConcluirButton>

        <DeletarButton onPress={() => onDeletar(tarefa.id)}>
          <ButtonText>✕</ButtonText>
        </DeletarButton>
      </ButtonsContainer>
    </TaskContainer>
  );
}