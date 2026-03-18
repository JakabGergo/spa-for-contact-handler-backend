import { Button } from '@mui/material';
import { ReactNode } from 'react';

interface SelectableButtonProps {
  isSelected: boolean;
  onClick: () => void;
  label: string;
  icon?: ReactNode; // Optional prop for an icon
}

export default function SelectableButton({ isSelected, onClick, label, icon = null }: SelectableButtonProps) {
  return (
    <Button
      size="small"
      sx={{
        fontSize: '0.875rem',
        textTransform: 'none',
        backgroundColor: isSelected ? 'primary.main' : 'transparent',
        color: isSelected ? 'white' : 'inherit',
        '&:hover': {
          backgroundColor: isSelected ? 'primary.dark' : 'rgba(0, 0, 0, 0.04)',
        },
      }}
      startIcon={icon} // Include icon if provided
      variant="text"
      onClick={onClick}
    >
      {label}
    </Button>
  );
}
