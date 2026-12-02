import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import TaskRow from './components/TaskRow';
import { TodoProvider } from './store/todoStore';
import { useTodos } from './hooks/useTodos';

function TodoScreen() {
  const { todos, text, setText, addTodo, toggleTodo, removeTodo } = useTodos();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Simple Todo</Text>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Add a new task"
          placeholderTextColor="#8d8c8c"
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTodo}>
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        extraData={todos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TaskRow
            item={item}
            toggleTodo={toggleTodo}
            removeTodo={removeTodo}
          />
        )}
      />
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <TodoProvider>
      <TodoScreen />
    </TodoProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    padding: 20,
    marginTop: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 24,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    fontSize: 16,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e0d4d4',
    borderRadius: 6,
    padding: 10,
  },
  addButton: {
    backgroundColor: '#0b79ee',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 6,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});