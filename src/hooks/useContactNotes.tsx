import { useNotes } from '../query/notes.query';

export function useContactNotes(contactId: number | undefined) {
  const { data: notes, error } = useNotes(contactId);
  return { notes, errorMessage: error ? error.message : null };
}
