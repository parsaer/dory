import { useNotes } from "@/store/NotesContext";

export function Sidebar() {
  const { state, dispatch } = useNotes();
  const filtered = state.notes.filter(n=> n.title.toLowerCase().includes(state.searchQuery.toLowerCase()));
  return (
    <div className="w-72 bg-[#1c1c1e] h-screen border-r border-white/10 flex flex-col">
      {/* serach */}
      <div className="p-3">
        <input 
          type="text"
          placeholder="Search"
          value={state.searchQuery}
          onChange={e=>dispatch({type: "SET_SEARCH", query: e.target.value})}
          className="bg-white/10 text-white w-full placeholder-white/40 rounded-lg px-3 py-1 text-sm outline-none"
        />
      </div>
      {/* notes list */}
      {/* new note btn */}
    </div>
  );
}