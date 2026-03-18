export type NoteInput = {
  content: string;
  createdAt: string;
};
export type NoteDetails = NoteInput & {
  id: number;
};
