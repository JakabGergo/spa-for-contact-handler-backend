import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useContext } from 'react';
import LoginForm from './LoginForm';
import { UserContext } from '../../context/user.context';

export default function Home() {
  const { t } = useTranslation();
  const { username } = useContext(UserContext);

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center', // középre igazítás szövegekhez
        padding: '20px', // kis belső margó
      }}
    >
      <Typography variant="h4">{t('homePage.welcome')}</Typography>
      <Typography variant="h6"> Jakab Gergő - jgim2241 - 2025</Typography>
      {!username ? <LoginForm /> : null}
    </Box>
  );
}
