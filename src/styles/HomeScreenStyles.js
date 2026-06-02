import styled from 'styled-components/native';

export const Container = styled.View`
  padding: 20px;
  background-color: #f5f5f5;
  width: 100%;
  flex-direction: column;
  align-items: center;
`;

export const Title = styled.Text`
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #333;
`;

export const InputContainer = styled.View`
  margin-bottom: 20px;
  gap: 10px;
  align-items: center;
`;

export const Input = styled.TextInput`
  border-width: 1px;
  border-color: #ddd;
  padding: 12px;
  border-radius: 8px;
  font-size: 16px;
  background-color: #fff;
`;

export const AddButton = styled.TouchableOpacity`
  background-color: #007aff;
  padding: 12px;
  border-radius: 8px;
  align-items: center;
  width: 250px;
`;

export const AddButtonText = styled.Text`
  color: #fff;
  font-weight: bold;
  font-size: 16px;
`;

export const TasksContainer = styled.FlatList`
  flex: 1;
  width: 100%
`;
