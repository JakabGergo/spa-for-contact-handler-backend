import { Box, Grid } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import { useTranslation } from 'react-i18next';
import { ThemeType } from '../../context/theme';
import SelectableButton from './SelectableButton';

interface FooterProps {
  themeType: ThemeType;
  setTheme: (theme: ThemeType) => void;
}

export default function Footer({ themeType, setTheme }: FooterProps) {
  const { t, i18n } = useTranslation();

  const changeTheme = (theme: ThemeType) => {
    setTheme(theme);
    localStorage.setItem('theme', theme);
  };

  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', p: '10px' }}>
      {/* language selector part */}
      <Box>
        <Grid container spacing={1}>
          <Grid item>
            <SelectableButton
              isSelected={i18n.language === 'en'}
              onClick={() => i18n.changeLanguage('en')}
              label={t('lng.en')}
            />
          </Grid>
          <Grid item>
            <SelectableButton
              isSelected={i18n.language === 'hu'}
              onClick={() => i18n.changeLanguage('hu')}
              label={t('lng.hu')}
            />
          </Grid>
          <Grid item>
            <SelectableButton
              isSelected={i18n.language === 'ro'}
              onClick={() => i18n.changeLanguage('ro')}
              label={t('lng.ro')}
            />
          </Grid>
        </Grid>
      </Box>

      {/* theme selector part */}
      <Box>
        <Grid container spacing={1}>
          <Grid item>
            <SelectableButton
              isSelected={themeType === 'light'}
              onClick={() => changeTheme('light')}
              label={t('theme.light')}
              icon={<LightModeIcon />}
            />
          </Grid>
          <Grid item>
            <SelectableButton
              isSelected={themeType === 'dark'}
              onClick={() => changeTheme('dark')}
              label={t('theme.dark')}
              icon={<DarkModeIcon />}
            />
          </Grid>
          <Grid item>
            <SelectableButton
              isSelected={themeType === 'water'}
              onClick={() => changeTheme('water')}
              label={t('theme.water')}
              icon={<WaterDropIcon />}
            />
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
}
