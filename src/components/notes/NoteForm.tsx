import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from '@mui/material';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface NoteFormProps {
  open: boolean;
  onClose: () => void;
  onCreateNote: (content: string) => void;
  isUpdate: boolean;
  onUpdateNote: (content: string) => void;
  oldContent: string | null;
}

export default function NoteForm({ open, onClose, onCreateNote, isUpdate, onUpdateNote, oldContent }: NoteFormProps) {
  const { t } = useTranslation();
  const [noteContent, setNoteContent] = useState('');

  // Update noteContent when dialog opens and oldContent is provided
  useEffect(() => {
    if (open && oldContent) {
      setNoteContent(oldContent);
    } else if (open) {
      setNoteContent('');
    }
  }, [open, oldContent]);

  const handleSubmit = () => {
    if (noteContent.trim() !== '') {
      if (isUpdate) {
        onUpdateNote(noteContent);
      } else {
        onCreateNote(noteContent);
      }
      setNoteContent(''); // delete form text
      onClose(); // close window
    }
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{t('noteFrom.addNewNote')}</DialogTitle>
      <DialogContent>
        <TextField
          margin="dense"
          label={t('noteFrom.noteContent')}
          fullWidth
          multiline
          rows={4}
          variant="outlined"
          value={noteContent}
          onChange={(e) => setNoteContent(e.target.value)}
        />
      </DialogContent>
      <DialogActions>
        <Button variant="outlined" color="error" onClick={onClose}>
          {t('common.cancel')}
        </Button>
        <Button variant="outlined" color="secondary" onClick={handleSubmit}>
          {isUpdate ? t('common.update') : t('noteFrom.create')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
