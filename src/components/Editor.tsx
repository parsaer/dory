import { useEffect, useRef } from "react";
import { useNotes } from "../store/NotesContext.tsx"

export function Editor() {
  const {state, dispatch} = useNotes();
  const ref = useRef<HTMLTextAreaElement>(null);

  const note = state.notes.find(n=>n.id===state.selectedId);

  useEffect(()=>{
    if (ref.current) ref.current.value = note?.content ?? "";
  }, [state.selectedId]);

  if (!note) return (
    <div className="flex-1 flex items-center justify-center bg-[#1c1c1e]">
      <p className="text-white/20 text-sm">no noted selected</p>
    </div>
  );
  // return 
}