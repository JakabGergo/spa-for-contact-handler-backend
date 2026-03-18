import { useContext, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Button, TextField } from '@mui/material';
import { UserContext } from '../../context/user.context';
import { login } from '../../api/auth.api';
import { parseJwt } from '../../model/jwt.model';

export default function LoginForm() {
  const { t } = useTranslation();
  const { setUsername, setToken } = useContext(UserContext);
  const [usernameInput, setUsernameInput] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleLogin = async () => {
    try {
      const data = await login({ username: usernameInput, password });
      setToken(data.token);
      localStorage.setItem('jwtToken', data.token);

      const tokenPayload = parseJwt(data.token);
      if (tokenPayload) {
        setUsername(tokenPayload.sub);
      }
      setUsernameInput('');
      setPassword('');
      setError('');
    } catch (err: unknown) {
      setError(t('auth.fail'));
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, alignItems: 'center', mt: 5 }}>
      <TextField label={t('auth.username')} value={usernameInput} onChange={(e) => setUsernameInput(e.target.value)} />
      <TextField
        label={t('auth.password')}
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button variant="contained" onClick={handleLogin}>
        {t('auth.login')}
      </Button>
      {error}
    </Box>
  );
}
