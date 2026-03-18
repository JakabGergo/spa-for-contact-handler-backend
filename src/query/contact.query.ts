import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { Dayjs } from 'dayjs';
import { findAllContacts, findContacById } from '../api/contacts.api';
import { ExtendedContact } from '../model/contact.model';

// filter options for get
export type ContactFilters = {
  name?: string;
  email?: string;
  birthdateBefore?: Dayjs | null;
  birthdateAfter?: Dayjs | null;
  pageNumber: number;
  pageSize: number;
};

export function useContacts(filters = {}) {
  return useQuery({
    queryKey: ['contacts', filters],
    queryFn: () => findAllContacts(filters),
  });
}

export function useContact(contactId?: string) {
  const { t } = useTranslation();

  return useQuery<ExtendedContact>({
    queryKey: ['contact', contactId],
    queryFn: () => {
      if (!contactId) throw new Error(t('error.contactIdMissing'));
      const id = parseInt(contactId, 10);
      if (Number.isNaN(id)) throw new Error(t('error.contactIdInvalid'));
      return findContacById(id);
    },
    enabled: !!contactId, // only when contactId is given
  });
}
