import axios from 'axios';

const authApi = axios.create({
  baseURL: 'http://localhost:8080/api/auth',
  headers: {
    Accept: 'application/json',
  },
  withCredentials: true, // to reach cookies
});

export async function login(data: { username: string; password: string }) {
  const resp = await authApi.post('/login', data);
  return resp.data;
}

export async function logout() {
  const resp = await authApi.post(
    '/logout',
    {},
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('jwtToken')}`,
      },
    },
  );
  localStorage.removeItem('jwtToken');
  return resp.data;
}
