import { Box, Button, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

export default function ContactNotFound() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" marginTop="20px">
      <Typography variant="h6" color="textSecondary" align="center">
        {t('contactsPage.contactNotFound')}
      </Typography>
      <Button
        variant="outlined"
        onClick={() => {
          navigate('/contacts');
        }}
        style={{ marginTop: '10px' }}
      >
        {t('common.back')}
      </Button>
    </Box>
  );
}
