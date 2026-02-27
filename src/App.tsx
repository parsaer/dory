import "./index.css";
import { NotesProvider } from "./store/NotesContext";

export function App() {
  return (
    <NotesProvider>
      {/* boom state mngmnt done */}
    </NotesProvider>
  );
}

export default App;
