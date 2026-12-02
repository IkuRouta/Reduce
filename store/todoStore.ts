import { useReducer } from 'react';
import { createContainer } from 'react-tracked';

export type TodoItem = {
  id: string;
  title: string;
  done: boolean;
};

type State = {
  todos: TodoItem[];
};

type Action =
  | { type: 'ADD'; title: string }
  | { type: 'TOGGLE'; id: string }
  | { type: 'REMOVE'; id: string };

const initialState: State = {
  todos: [],
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD':
      return {
        todos: [
          ...state.todos,
          {
            id: Date.now().toString() + Math.random().toString(),
            title: action.title,
            done: false,
          },
        ],
      };
    case 'TOGGLE':
      return {
        todos: state.todos.map((todo) =>
          todo.id === action.id ? { ...todo, done: !todo.done } : todo
        ),
      };
    case 'REMOVE':
      return {
        todos: state.todos.filter((todo) => todo.id !== action.id),
      };
    default:
      return state;
  }
}

const useValue = () => useReducer(reducer, initialState);

export const {
  Provider: TodoProvider,
  useTrackedState,
  useUpdate: useTodoDispatch,
} = createContainer(useValue);