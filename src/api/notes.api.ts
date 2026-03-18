import axios from 'axios';
import { NoteDetails, NoteInput } from '../model/note.model';

const notesApi = axios.create({
  baseURL: 'http://localhost:8080/api/contacts',
  headers: {
    Accept: 'application/json',
  },
  withCredentials: true,
});

notesApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwtToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export async function findNotesByContactId(contactId: number) {
  const resp = await notesApi.get<NoteDetails[]>(`/${contactId}/notes`);
  return resp.data;
}

export async function createNote(data: NoteInput, contactId: number) {
  const resp = await notesApi.post<NoteDetails>(`/${contactId}/notes`, data);
  return resp.data;
}

export async function updateNote(content: string, contactId: number, noteId: number) {
  const resp = await notesApi.put<NoteDetails>(`/${contactId}/notes/${noteId}`, { content });
  return resp.data;
}

export async function deleteNote(contactId: number, noteId: number) {
  await notesApi.delete(`/${contactId}/notes/${noteId}`);
}
