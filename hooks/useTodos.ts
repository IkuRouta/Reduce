import { useState } from 'react';
import { useTrackedState, useTodoDispatch } from '../store/todoStore';

export function useTodos() {
  const state = useTrackedState();
  const dispatch = useTodoDispatch();
  const [text, setText] = useState('');

  function addTodo() {
    if (text.trim() === '') {
      return;
    }
    dispatch({ type: 'ADD', title: text.trim() });
    setText('');
  }

  function toggleTodo(id: string) {
    dispatch({ type: 'TOGGLE', id });
  }

  function removeTodo(id: string) {
    dispatch({ type: 'REMOVE', id });
  }

  return {
    todos: state.todos,
    text,
    setText,
    addTodo,
    toggleTodo,
    removeTodo,
  };
}