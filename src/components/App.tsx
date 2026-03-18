import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Box, createTheme, CssBaseline, ThemeProvider } from '@mui/material';
import { QueryClientProvider } from '@tanstack/react-query';
import Home from './main/Home';
import ContactList from './contacts/ContactList';
import ContactDetails from './contacts/ContactDetails';
import Error from './Error';
import ContactForm from './contacts/ContactForm';
import { queryClient } from '../query/common.query';
import Footer from './footer/Footer';
import { themes, ThemeType } from '../context/theme';
import Navbar from './navbar/Navbar';
import { UserContext } from '../context/user.context';
import { parseJwt } from '../model/jwt.model';

function App() {
  // light theme is the default
  const [themeType, setThemeType] = useState<ThemeType>((localStorage.getItem('theme') as ThemeType) ?? 'light');
  const [username, setUsername] = useState('');
  const [token, setToken] = useState<string | null>('');

  // On component mount, check if there's a token and load user info from localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem('jwtToken');
    if (storedToken) {
      setToken(storedToken);
      const tokenPayload = parseJwt(storedToken);
      if (tokenPayload) {
        setUsername(tokenPayload.sub);
      }
    }
  }, []);

  // store theme between renders
  const theme = useMemo(() => {
    const themeOptions = themes[themeType];
    return createTheme(themeOptions);
  }, [themeType]);

  const userContextValue = useMemo(() => ({ username, setUsername, token, setToken }), [username, setUsername]);

  return (
    <UserContext.Provider value={userContextValue}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <QueryClientProvider client={queryClient}>
          {/* with this and the other box the footer appear always at the botton of the screen */}
          <Box sx={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
            <BrowserRouter>
              <Navbar />
              <Box sx={{ flexGrow: 1 }}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/contacts" element={<ContactList />} />
                  <Route path="/contacts/:contactId" element={<ContactDetails />} />
                  <Route path="/contacts/new" element={<ContactForm />} />
                  <Route path="/contacts/:contactId/edit" element={<ContactForm />} />
                  <Route path="/*" element={<Error />} />
                </Routes>
              </Box>
              <Footer themeType={themeType} setTheme={setThemeType} />
            </BrowserRouter>
          </Box>
        </QueryClientProvider>
      </ThemeProvider>
    </UserContext.Provider>
  );
}

export default App;
