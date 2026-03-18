import { useLocation, useNavigate } from 'react-router-dom';
import { Box, Typography, Button } from '@mui/material';
import { useTranslation } from 'react-i18next';

export default function Error() {
  const location = useLocation();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const state = location.state as { message: string; status: number };

  return (
    <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" marginTop="50px">
      <Typography variant="h4" color="error">
        Error {state?.status || t('error.unkown')}
      </Typography>
      <Typography variant="h6" color="textSecondary" marginTop="20px">
        {state?.message || t('error.unexpected')}
      </Typography>
      <Button
        variant="contained"
        onClick={() => {
          navigate('/');
        }}
      >
        {t('common.toHome')}
      </Button>
    </Box>
  );
}
