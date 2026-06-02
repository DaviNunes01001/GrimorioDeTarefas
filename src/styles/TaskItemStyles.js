import styled from 'styled-components/native';

export const TaskContainer = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding-vertical: 12px;
  padding-horizontal: 10px;
  margin-vertical: 8px;
  background-color: #fff;
  border-left-width: 4px;
  border-left-color: ${props => props.concluida ? '#4CAF50' : '#007AFF'};
  border-radius: 6px;
  box-shadow: 0px 2px 4px rgba(0, 0, 0, 0.05);
`;

export const TaskText = styled.Text`
  flex: 1;
  font-size: 16px;
  text-decoration-line: ${props => props.concluida ? 'line-through' : 'none'};
  color: ${props => props.concluida ? '#999' : '#333'};
  text-decoration-color: #999;
`;

export const ButtonsContainer = styled.View`
  flex-direction: row;
  gap: 8px;
`;

export const ConcluirButton = styled.TouchableOpacity`
  background-color: ${props => props.concluida ? '#4CAF50' : '#FFB800'};
  padding-vertical: 8px;
  padding-horizontal: 12px;
  border-radius: 6px;
`;

export const DeletarButton = styled.TouchableOpacity`
  background-color: #FF4444;
  padding-vertical: 8px;
  padding-horizontal: 12px;
  border-radius: 6px;
`;

export const ButtonText = styled.Text`
  color: #fff;
  font-weight: bold;
  font-size: 12px;
`;
