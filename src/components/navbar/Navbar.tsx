import { Avatar, Box, Button, Typography } from '@mui/material';
import { useContext } from 'react';
import { useTranslation } from 'react-i18next';
import NavbarButton from './NavbarButton';
import { UserContext } from '../../context/user.context';
import { logout } from '../../api/auth.api';

export default function Navbar() {
  const { t } = useTranslation();
  const { username, setUsername } = useContext(UserContext);

  const handleLogout = async () => {
    await logout();
    setUsername('');
  };

  return (
    <Box
      display="flex"
      flexDirection="row"
      alignItems="center"
      justifyContent="space-between"
      padding={2}
      sx={{
        backgroundColor: 'primary.main',
        boxShadow: '0px 4px 6px rgba(0, 0, 0, 0.1)',
      }}
    >
      <Box display="flex" gap="20px">
        <NavbarButton to="/" label={t('navbar.toHome')} />
        <NavbarButton to="/contacts" label={t('navbar.toContacts')} />
        {username && <NavbarButton to="/contacts/new" label={t('navbar.toCreate')} />}
      </Box>

      {username ? (
        <Box display="flex" alignItems="center" gap={2}>
          <Avatar sx={{ bgcolor: 'primary', color: 'secondary' }}>{username[0].toUpperCase()}</Avatar>
          <Typography variant="h6">{username}</Typography>
          <Button variant="contained" color="primary" onClick={handleLogout}>
            {t('auth.logout')}
          </Button>
        </Box>
      ) : null}
    </Box>
  );
}
