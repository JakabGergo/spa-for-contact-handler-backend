import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { findNotesByContactId } from '../api/notes.api';

export function useNotes(contactId?: number) {
  const { t } = useTranslation();

  return useQuery({
    queryKey: ['notes', contactId],
    queryFn: () => {
      if (!contactId) throw new Error(t('error.contactIdMissing'));
      return findNotesByContactId(contactId);
    },
    enabled: !!contactId, // only when contactId is given
  });
}
