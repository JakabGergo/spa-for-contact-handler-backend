import React from 'react';
import { Button } from '@mui/material';
import { Link, useLocation } from 'react-router-dom';

interface NavabarButtonProps {
  to: string;
  label: string;
}

export default function NavbarButton({ to, label }: NavabarButtonProps) {
  const location = useLocation();

  return (
    <Button
      component={Link}
      to={to}
      variant={location.pathname === to ? 'contained' : 'outlined'}
      color={location.pathname === to ? 'primary' : 'secondary'}
    >
      {label}
    </Button>
  );
}
