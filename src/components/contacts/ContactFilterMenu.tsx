import { Box, TextField } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Dayjs } from 'dayjs';
import { ContactFilters } from '../../query/contact.query';

interface ContactFilterMenuProps {
  filters: ContactFilters;
  setFilters: React.Dispatch<React.SetStateAction<ContactFilters>>;
}

export default function ContactFilterMenu({ filters, setFilters }: ContactFilterMenuProps) {
  const { t } = useTranslation();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (key: keyof ContactFilters, date: Dayjs | null) => {
    setFilters((prev) => ({ ...prev, [key]: date }));
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" gap={2} mb={3}>
      <TextField
        name="name"
        value={filters.name ?? ''}
        onChange={handleInputChange}
        label={t('contactFilter.name')}
        variant="outlined"
      />
      <TextField
        name="email"
        value={filters.email ?? ''}
        onChange={handleInputChange}
        label={t('contactFilter.email')}
        variant="outlined"
      />
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          label={t('contactFilter.birthdateBefore')}
          value={filters.birthdateBefore ?? null}
          onChange={(date) => handleDateChange('birthdateBefore', date)}
        />
        <DatePicker
          label={t('contactFilter.birthdateAfter')}
          value={filters.birthdateAfter ?? null}
          onChange={(date) => handleDateChange('birthdateAfter', date)}
        />
      </LocalizationProvider>
    </Box>
  );
}
