import axios from 'axios';
import { BasicContact, CreateContact, ExtendedContact } from '../model/contact.model';

const contactsApi = axios.create({
  baseURL: 'http://localhost:8080/api/contacts',
  headers: {
    Accept: 'application/json',
  },
  withCredentials: true,
});

contactsApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwtToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export async function findAllContacts(filters = {}) {
  // add query parameters to the request
  const params = new URLSearchParams();
  Object.entries(filters).forEach(([key, value]) => {
    if (value) {
      params.append(key, String(value));
    }
  });
  const baseURL = contactsApi.defaults.baseURL ?? '';
  const url = params.toString() ? `${baseURL}?${params.toString()}` : baseURL;

  const resp = await contactsApi.get<BasicContact[]>(url);
  return resp.data;
}

export async function findContacById(contactId: number) {
  const resp = await contactsApi.get<ExtendedContact>(`/${contactId}`);
  return resp.data;
}

export async function createContact(data: CreateContact) {
  const resp = await contactsApi.post<ExtendedContact>('', data);
  return resp.data;
}

export async function updateContact(data: CreateContact, contactId: number) {
  await contactsApi.put(`/${contactId}`, data);
}

export async function deleteContact(contactId: number) {
  await contactsApi.delete(`/${contactId}`);
}
