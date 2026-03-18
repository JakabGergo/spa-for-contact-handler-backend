import { useTranslation } from 'react-i18next';
import { useMutation } from '@tanstack/react-query';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { findContacById, createContact, updateContact } from '../api/contacts.api';
import { CreateContact } from '../model/contact.model';
import { queryClient } from '../query/common.query';

export function useContactForm(contactId: string | undefined) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [errorMessage, setErrorMessage] = useState('');

  const [formData, setFormData] = useState<CreateContact>({
    name: '',
    email: '',
    phoneNumber: '',
    birthdate: '',
    address: '',
  });

  useEffect(() => {
    if (!contactId) return;
    const id = parseInt(contactId, 10);
    if (Number.isNaN(id)) {
      navigate('/error', { state: { message: t('error.contactIdInvalid'), status: 400 } });
      return;
    }
    (async () => {
      try {
        const existingContact = await findContacById(id);
        const a = new Date(existingContact.birthdate).toISOString().split('T')[0];
        existingContact.birthdate = a;
        setFormData(existingContact);
      } catch (error) {
        navigate('/error', {
          state: { message: error instanceof Error ? error.message : t('error.unexpected'), status: 500 },
        });
      }
    })();
  }, [contactId, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePhoneNumberValidation = () => {
    const phoneRegex = /^\+?\d{10,15}$/;
    if (!phoneRegex.test(formData.phoneNumber)) {
      setErrorMessage(t('error.invalidPhone'));
      return false;
    }
    setErrorMessage('');
    return true;
  };

  const { mutate: updateMutate } = useMutation({
    mutationFn: async (data: CreateContact) => {
      if (!contactId) throw new Error('Missing contact ID');
      const id = parseInt(contactId, 10);
      await updateContact(data, id); // Itt már az id-t is átadjuk
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
      queryClient.invalidateQueries({ queryKey: ['contact', contactId] });
      navigate(`/contacts/${contactId}`);
    },
    onError: (error) => {
      setErrorMessage(error instanceof Error ? error.message : t('error.unexpected'));
    },
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!handlePhoneNumberValidation()) return;

    try {
      const id = contactId ? parseInt(contactId, 10) : undefined;
      if (id) {
        updateMutate(formData);
      } else {
        const newContact = await createContact(formData);
        navigate(`/contacts/${newContact.id}`);
      }
    } catch (error) {
      navigate('/error', {
        state: { message: error instanceof Error ? error.message : t('error.unexpected'), status: 500 },
      });
    }
  };

  return { formData, handleChange, handleSubmit, errorMessage, setErrorMessage };
}
