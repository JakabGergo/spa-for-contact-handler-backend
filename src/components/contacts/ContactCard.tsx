import { useTranslation } from 'react-i18next';
import { Button, Card, CardActions, CardContent, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { BasicContact } from '../../model/contact.model';

interface ContactCardProps {
  contact: BasicContact;
}

export default function ContactCard({ contact }: ContactCardProps) {
  const { t } = useTranslation();

  return (
    <Card sx={{ maxWidth: 345, margin: 2 }}>
      <CardContent>
        <Typography variant="h5" align="center">
          {contact.name}
        </Typography>
        <Typography>
          {t('contactsPage.email')} {contact.email}
        </Typography>
        <Typography>
          {t('contactsPage.phone')} {contact.phoneNumber}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: 'center' }}>
        <Button size="small" component={Link} to={`/contacts/${contact.id}`} variant="contained">
          {t('contactsPage.details')}
        </Button>
      </CardActions>
    </Card>
  );
}
