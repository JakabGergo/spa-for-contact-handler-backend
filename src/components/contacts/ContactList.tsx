import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, CircularProgress, Grid } from '@mui/material';
import ContactCard from './ContactCard';
import { ContactFilters, useContacts } from '../../query/contact.query';
import TitleBox from './TitleBox';
import ContactFilterMenu from './ContactFilterMenu';

export default function ContactList() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const [filters, setFilters] = useState<ContactFilters>({
    name: '',
    email: '',
    birthdateBefore: null,
    birthdateAfter: null,
    pageNumber: 0,
    pageSize: 8,
  });
  const { data: contacts, isLoading, isError, error } = useContacts(filters);

  if (isError) {
    navigate('/error', {
      state: {
        message: error instanceof Error ? error.message : t('error.unexpected'),
        status: 500,
      },
    });
    return null;
  }

  return (
    <>
      <TitleBox title={t('contactsPage.contacts')} />
      <ContactFilterMenu filters={filters} setFilters={setFilters} />
      {isLoading ? (
        <CircularProgress />
      ) : (
        <Box>
          {contacts?.length === 0 ? (
            <p>{t('contactsPage.contactsNotFound')}</p>
          ) : (
            <Grid container spacing={2} justifyContent="center">
              {contacts?.map((contact) => (
                <Grid item key={contact.id}>
                  <ContactCard contact={contact} />
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
      )}
    </>
  );
}
