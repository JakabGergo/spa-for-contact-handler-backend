import { useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { deleteContact } from '../api/contacts.api';
import { useContact } from '../query/contact.query';

export function useContactDetails() {
  const { contactId } = useParams(); // string or undefined
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: contact, error } = useContact(contactId);

  const { mutate } = useMutation({
    mutationFn: deleteContact,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
      queryClient.invalidateQueries({ queryKey: ['contact', contactId] });
      navigate('/');
    },
    onError: () => {
      console.error('Failed to delete contact');
    },
  });

  const handleDelete = () => {
    if (!contactId) return;
    mutate(parseInt(contactId, 10));
  };

  return { contact, errorMessage: error ? error.message : null, handleDelete };
}
