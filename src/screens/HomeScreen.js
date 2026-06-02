import { useEffect, useState } from "react";
import { FlatList } from "react-native";
import { carregarTarefa, salvarTarefas } from "../utils/taskStorage";
import TaskItem from "../components/TaskItem";
import {
  Container,
  Title,
  InputContainer,
  Input,
  AddButton,
  AddButtonText,
} from "../styles/HomeScreenStyles";

export default function HomeScreen() {
  const [tarefa, setTarefa] = useState([]);
  const [texto, setTexto] = useState("");

  useEffect(() => {
    async function BuscarTarefa() {
      const dados = await carregarTarefa();
      setTarefa(dados);
    }

    BuscarTarefa();
  }, []);

  async function adicionarTarefa() {
    if (!texto.trim()) return;

    const novaTarefa = {
      id: Date.now(),
      titulo: texto,
      concluida: false,
    };

    const novaLista = [...tarefa, novaTarefa];

    setTarefa(novaLista);

    await salvarTarefas(novaLista);

    setTexto("");
  }

  async function concluirTarefa(id) {
    const novaLista = tarefa.map((tarefa) => {
      if (tarefa.id === id) {
        return {
          ...tarefa,
          concluida: !tarefa.concluida,
        };
      }
      return tarefa;
    });

    setTarefa(novaLista);

    await salvarTarefas(novaLista);
  }

  async function deletarTarefa(id) {
    const novaLista = tarefa.filter((tarefa) => tarefa.id !== id);

    setTarefa(novaLista);

    await salvarTarefas(novaLista);
  }

  return (
    <Container>
      <Title>Grimório de Tarefas</Title>

      <InputContainer>
        <Input
          value={texto}
          onChangeText={setTexto}
          placeholder="Digite uma nova tarefa..."
        />
        <AddButton onPress={adicionarTarefa}>
          <AddButtonText>+ Adicionar Tarefa</AddButtonText>
        </AddButton>
      </InputContainer>

      <FlatList
        data={tarefa}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TaskItem
            tarefa={item}
            onConcluir={concluirTarefa}
            onDeletar={deletarTarefa}
          />
        )}
      />
    </Container>
 );
}
