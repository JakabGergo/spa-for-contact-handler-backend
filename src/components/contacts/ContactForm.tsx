import { useNavigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { TextField, Button, Box, Typography } from '@mui/material';
import appStyle from '../style';
import { useContactForm } from '../../hooks/useContactForm';

export default function ContactForm() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { contactId } = useParams<string>();
  const { formData, handleChange, handleSubmit, errorMessage } = useContactForm(contactId);

  // variable to enable select only past dates
  const today = new Date().toISOString().split('T')[0];

  return (
    <Box component="form" onSubmit={handleSubmit} sx={appStyle.formStyle}>
      <Typography variant="h4" textAlign="center">
        {contactId ? t('contactForm.update') : t('contactForm.create')}
      </Typography>
      <TextField
        label={t('contactForm.name')}
        name="name"
        value={formData.name}
        onChange={handleChange}
        required
        fullWidth
      />
      <TextField
        label={t('contactForm.email')}
        name="email"
        value={formData.email}
        onChange={handleChange}
        required
        fullWidth
      />
      <TextField
        label={t('contactForm.phone')}
        name="phoneNumber"
        value={formData.phoneNumber}
        onChange={handleChange}
        error={!!errorMessage}
        helperText={errorMessage}
        required
        fullWidth
      />
      <TextField
        label={t('contactForm.birthdate')}
        name="birthdate"
        type="date"
        value={formData.birthdate}
        onChange={handleChange}
        required
        fullWidth
        InputLabelProps={{
          shrink: true,
        }}
        inputProps={{
          max: today, // enable select only past dates
        }}
      />
      <TextField
        label={t('contactForm.address')}
        name="address"
        value={formData.address}
        onChange={handleChange}
        required
        fullWidth
      />
      <Box display="flex" justifyContent="space-between" marginTop="16px">
        <Button variant="outlined" color="error" onClick={() => navigate(-1)}>
          {t('common.cancel')}
        </Button>
        <Button type="submit" variant="contained" color="primary">
          {contactId ? t('contactForm.update') : t('contactForm.create')}{' '}
        </Button>
      </Box>
    </Box>
  );
}
