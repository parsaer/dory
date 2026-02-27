import "./index.css";
import { NotesProvider } from "./store/NotesContext";
import { Sidebar } from "./components/Sidebar";
import { Editor } from "./components/Editor";

export function App() {
  return (
    <NotesProvider>
      <Sidebar />
      <Editor />
    </NotesProvider>
  );
}

export default App;
