import { useTranslation } from 'react-i18next';
import { useContext, useState } from 'react';
import { Box, Button, Card, CardActions, CardContent, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import ContactNotFound from './ContactNotFound';
import { useContactDetails } from '../../hooks/useContactDetails';
import TitleBox from './TitleBox';
import { useContactNotes } from '../../hooks/useContactNotes';
import NoteList from '../notes/NoteList';
import { UserContext } from '../../context/user.context';

export default function ContactDetails() {
  const { t } = useTranslation();
  const { username } = useContext(UserContext);
  const { contact, errorMessage, handleDelete } = useContactDetails();
  const { notes, errorMessage: notesErrorMessage } = useContactNotes(contact?.id);

  const [showNotes, setShowNotes] = useState(false);

  if (errorMessage) {
    return <Typography color="error">{errorMessage}</Typography>;
  }

  if (!contact) {
    return <ContactNotFound />;
  }

  return (
    <>
      <TitleBox title={t('contactsPage.details')} />
      {contact === null ? (
        <ContactNotFound />
      ) : (
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: '20px', mb: '5px' }}>
            <Card style={{ width: '400px', padding: '10px', textAlign: 'center' }}>
              <CardContent>
                <Typography variant="h5">{contact.name}</Typography>
                <Typography>
                  {t('contactsPage.email')} {contact.email}
                </Typography>
                <Typography>
                  {t('contactsPage.phone')} {contact.phoneNumber}
                </Typography>
                <Typography>
                  {t('contactsPage.birthdate')} {new Date(contact.birthdate).toLocaleDateString()}
                </Typography>
                <Typography>
                  {t('contactsPage.address')} {contact.address}
                </Typography>
              </CardContent>
              <CardActions style={{ justifyContent: 'center' }}>
                <Button variant="contained" color="primary" onClick={() => setShowNotes((prev) => !prev)}>
                  {t('contactsPage.notes')}
                </Button>
                {username && contact.username === username && (
                  <>
                    <Button variant="outlined" color="secondary" component={Link} to={`/contacts/${contact?.id}/edit`}>
                      {t('common.update')}
                    </Button>
                    <Button variant="outlined" color="error" onClick={handleDelete}>
                      {t('common.delete')}
                    </Button>
                  </>
                )}
              </CardActions>
            </Card>
          </Box>
          {showNotes && (
            <NoteList
              errorMessage={notesErrorMessage}
              notes={notes}
              contactId={contact.id}
              ownerName={contact.username}
            />
          )}
        </Box>
      )}
    </>
  );
}
