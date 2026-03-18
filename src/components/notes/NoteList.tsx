import { Box, Card, CardContent, Grid, IconButton, Typography, Button } from '@mui/material';
import { useContext, useState } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { useTranslation } from 'react-i18next';
import { NoteDetails } from '../../model/note.model';
import NoteForm from './NoteForm';
import { useNoteForm } from '../../hooks/useNoteForm';
import { UserContext } from '../../context/user.context';

interface NoteListProps {
  errorMessage: string | null;
  notes: NoteDetails[] | undefined;
  contactId: number;
  ownerName: string | null;
}

export default function NoteList({ errorMessage, notes, contactId, ownerName }: NoteListProps) {
  const { t } = useTranslation();
  const { username } = useContext(UserContext);
  const [expandedNotes, setExpandedNotes] = useState<{ [key: number]: boolean }>({});

  const {
    openDialog,
    isUpdate,
    defaultFormContent,
    openCreateForm,
    openUpdateForm,
    closeForm,
    handleCreateNote,
    handleUpdateNote,
    handleDeleteNote,
  } = useNoteForm(contactId);

  const handleExpand = (noteId: number) => {
    setExpandedNotes((prev) => ({
      ...prev,
      [noteId]: !prev[noteId],
    }));
  };

  if (errorMessage) {
    return <Typography color="error">{errorMessage}</Typography>;
  }

  return (
    <Box sx={{ pr: '15px', pl: '15px', pt: '10px' }}>
      {notes && notes.length > 0 ? (
        <Grid container spacing={2}>
          {notes.map((note) => (
            <Grid item xs={12} sm={6} md={4} key={note.id}>
              <Card sx={{ height: expandedNotes[note.id] ? 'auto' : 150, display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1, overflow: 'hidden' }}>
                  <Typography variant="body1" gutterBottom>
                    {expandedNotes[note.id] || note.content.length <= 100
                      ? note.content
                      : `${note.content.slice(0, 100)}...`}
                  </Typography>
                  <Typography variant="caption" color="textSecondary">
                    {new Date(note.createdAt).toLocaleDateString()}
                  </Typography>
                  {note.content.length > 100 && (
                    <IconButton onClick={() => handleExpand(note.id)}>
                      {expandedNotes[note.id] ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                    </IconButton>
                  )}
                  {username && ownerName === username && (
                    <>
                      <IconButton onClick={() => handleDeleteNote(note.id)}>
                        <DeleteIcon />
                      </IconButton>
                      <IconButton onClick={() => openUpdateForm(note)}>
                        <EditIcon />
                      </IconButton>
                    </>
                  )}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: '20px', mb: '5px' }}>
          <Typography>{t('contactsPage.noNotes')}</Typography>
        </Box>
      )}
      {ownerName && ownerName === username && (
        <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: '20px', mb: '5px' }}>
          <Button variant="contained" color="primary" onClick={() => openCreateForm()}>
            {t('contactsPage.addNewNote')}
          </Button>
          <NoteForm
            open={openDialog}
            onClose={closeForm}
            onCreateNote={handleCreateNote}
            isUpdate={isUpdate}
            onUpdateNote={handleUpdateNote}
            oldContent={defaultFormContent}
          />
        </Box>
      )}
    </Box>
  );
}
