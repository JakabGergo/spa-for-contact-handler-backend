import { Box, Button, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

interface TitleBoxProps {
  title: string;
}

export default function TitleBox({ title }: TitleBoxProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '20px',
        padding: '0 50px', // padding a szélén
      }}
    >
      <Typography variant="h4" component="h1">
        {title}
      </Typography>
      <Button
        variant="outlined"
        color="secondary"
        onClick={() => {
          navigate(-1);
        }}
      >
        {t('common.back')}
      </Button>
    </Box>
  );
}
