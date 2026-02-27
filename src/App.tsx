import "./index.css";
import { NotesProvider } from "./store/NotesContext";
import { Sidebar } from "./components/Sidebar";

export function App() {
  return (
    <NotesProvider>
      {/* boom state mngmnt done */}
      <Sidebar />
    </NotesProvider>
  );
}

export default App;
