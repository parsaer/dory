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
          className="bg-white/10 text-white w-full placeholder-white/40 rounded-lg px-3 py-1.5 text-sm outline-none"
        />
      </div>

      {/* notes list */}
      <div className="flex-1 overflow-y-auto">
        {filtered.map(note=>(
          <div
            key={note.id}
            onClick={()=>dispatch({type:"SELECT_NOTE", id:note.id})}
            className={`px-4 py-3 cursor-pointer border-b border-white/5 ${state.selectedId === note.id ? "bg-yellow-500/20" : "hover:bg-white/5"}`}
          >
            <p className="text-white text-sm font-medium truncate">{note.title}</p>
            <p className="text-white/40 text-xs mt-0.5">
              {new Date(note.updatedAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>

      {/* new note btn */}
      <div className="p-3 border-t border-white/10">
        <button
          className="w-full bg-yellow-500/20 hover:bg-yellow-500/30 rounded-lg py-2 text-sm font-medium"
          onClick={()=>dispatch({type:"CREATE_NOTE"})}
        >+ New Note
        </button>
      </div>
    </div>
  );
}