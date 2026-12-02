import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TodoItem } from '../store/todoStore';

type Props = {
  item: TodoItem;
  toggleTodo: (id: string) => void;
  removeTodo: (id: string) => void;
};

export default function TaskRow(props: Props) {
  return (
    <View style={styles.row}>
      <TouchableOpacity
        style={styles.textWrap}
        onPress={() => props.toggleTodo(props.item.id)}
      >
        <Text style={styles.text}>{props.item.title}</Text>
        {props.item.done && <View style={styles.strike} />}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => props.removeTodo(props.item.id)}>
        <Text style={styles.deleteText}>X</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  textWrap: {
    position: 'relative',
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: 18,
    color: 'black',
  },
  strike: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '55%',
    height: 1.5,
    backgroundColor: 'black',
  },
  deleteText: {
    fontSize: 18,
    color: 'red',
    fontWeight: 'bold',
    padding: 4,
  },
});