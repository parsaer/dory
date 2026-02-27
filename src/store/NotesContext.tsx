import React, { createContext, useContext, useReducer } from "react";

export type Note = {
  id: string;
  title: string;
  content: string;
  updatedAt: number;
}

type State = {
  notes: Note[];
  selectedId: string | null;
  searchQuery: string;
}

const initialState: State = {
  notes: [],
  selectedId: null, 
  searchQuery: "",
}

type Action = 
  | { type: "CREATE_NOTE" }
  | { type: "SELECT_NOTE"; id: string }
  | { type: "UPDATE_NOTE"; id: string; content: string }
  | { type: "DELETE_NOTE"; id: string }
  | { type: "SET_SEARCH"; query: string }

function reducer(state: State, action: Action): State {
  switch(action.type) {
    case "CREATE_NOTE": {
      const note: Note = {
        id: crypto.randomUUID(), 
        title: "New Note", 
        content: "", 
        updatedAt: Date.now(),
      }
      return {
        ...state, 
        notes: [note, ...state.notes], 
        selectedId: note.id 
      }
    }
    case "SELECT_NOTE":
      return {...state, selectedId: action.id}

    case "UPDATE_NOTE":
      return {
        ...state, 
        notes: state.notes.map(n => 
          n.id === action.id ? 
          {...n, content: action.content, title: action.content.split("\n")[0] || "New Note", updatedAt: Date.now() }
          : n
        ), 
      }
    case "DELETE_NOTE":
      return {
        ...state, 
        notes: state.notes.filter(n => n.id != action.id), 
        selectedId: state.selectedId === action.id ? null : state.selectedId, 
      }
    case "SET_SEARCH": 
      return {...state, searchQuery: action.query }
    default: 
      return state
  }
}

const NotesContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function NotesProvider({children}: {children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <NotesContext.Provider value={{ state, dispatch }}>
      {children}
    </NotesContext.Provider>
  )
}

export function useNotes() {
  const ctx = useContext(NotesContext);
  if(!ctx) throw new Error("useNotes must be used within NotesProvider");
  return ctx;
}