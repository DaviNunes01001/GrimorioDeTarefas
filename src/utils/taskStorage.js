import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "@tasks";

export async function salvarTarefas(tarefas) {
    await AsyncStorage.setItem(KEY, JSON.stringify(tarefas))
}

export async function carregarTarefa() {
    const tarefas = await AsyncStorage.getItem(KEY);

    return tarefas ? JSON.parse(tarefas) : [];
    
}