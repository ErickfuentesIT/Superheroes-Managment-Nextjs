import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import AsideDrawer from './../UI/AsideDrawer';
import Grid from '@mui/material/Grid';

export default function MainLayout({ children, title }) {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: '#141313ff',
      }}
    >
      <CssBaseline />
      {/* <Navbar /> */}
      <Container component="main" maxWidth="md" sx={{ flexGrow: 1, py: 4 }}>
        <Grid container>
          <Grid size={0}>
            <AsideDrawer />
          </Grid>
          <Grid size={12} sx={{ display: 'flex', justifyContent: 'center' }}>
            <h1 style={{ color: 'white' }}>{title}</h1>
          </Grid>
        </Grid>

        {children}
      </Container>
      {/* <Footer /> */}
      <Box
        component="footer"
        sx={{ py: 3, px: 2, mt: 'auto', backgroundColor: '#f1f1f1' }}
      >
        <Container
          maxWidth="sm"
          sx={{ display: 'flex', justifyContent: 'center' }}
        >
          Erick Fuentes
        </Container>
      </Box>
    </Box>
  );
}
