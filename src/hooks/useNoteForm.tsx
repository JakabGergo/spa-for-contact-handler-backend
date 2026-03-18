import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { NoteDetails } from '../model/note.model';
import { createNote, deleteNote, updateNote } from '../api/notes.api';
import { queryClient } from '../query/common.query';

interface UseNoteFormReturn {
  openDialog: boolean;
  isUpdate: boolean;
  defaultFormContent: string;
  openCreateForm: () => void;
  openUpdateForm: (note: NoteDetails) => void;
  closeForm: () => void;
  handleCreateNote: (content: string) => void;
  handleUpdateNote: (content: string) => void;
  handleDeleteNote: (noteId: number) => void;
}

export function useNoteForm(contactId: number): UseNoteFormReturn {
  const [openDialog, setOpenDialog] = useState(false);
  const [defaultFormContent, setDefaultFormContent] = useState('');
  const [isUpdate, setIsUpdate] = useState(false);
  const [noteId, setNoteId] = useState(-1); // note id is set when, form is open for update

  const { mutate: createMutate } = useMutation({
    mutationFn: async (content: string) => {
      if (!contactId) throw new Error('Missing contact ID');
      const today = new Date().toISOString().split('T')[0];
      await createNote({ content, createdAt: today }, contactId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes', contactId] });
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const { mutate: updateMutate } = useMutation({
    mutationFn: async (noteInput: { noteId: number; content: string }) => {
      if (!contactId) throw new Error('Missing contact ID');
      if (!noteInput.noteId) throw new Error('Missing note ID');
      await updateNote(noteInput.content, contactId, noteInput.noteId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes', contactId] });
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const { mutate: deleteMutate } = useMutation({
    mutationFn: async (id: number) => {
      if (!contactId) throw new Error('Missing contact ID');
      if (!id) throw new Error('Missing note ID');
      await deleteNote(contactId, id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes', contactId] });
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const openCreateForm = () => {
    setIsUpdate(false);
    setDefaultFormContent('');
    setOpenDialog(true);
  };

  const openUpdateForm = (note: NoteDetails) => {
    setIsUpdate(true);
    setDefaultFormContent(note.content);
    setNoteId(note.id);
    setOpenDialog(true);
  };

  const closeForm = () => {
    setOpenDialog(false);
    setDefaultFormContent('');
  };

  const handleCreateNote = (content: string) => {
    createMutate(content);
  };

  const handleUpdateNote = (content: string) => {
    updateMutate({ noteId, content });
  };

  const handleDeleteNote = (id: number) => {
    deleteMutate(id);
  };

  return {
    openDialog,
    isUpdate,
    defaultFormContent,
    openCreateForm,
    openUpdateForm,
    closeForm,
    handleCreateNote,
    handleUpdateNote,
    handleDeleteNote,
  };
}
