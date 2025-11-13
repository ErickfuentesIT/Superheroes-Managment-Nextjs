'use client';

import { styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { useEffect, useState } from 'react';
import api from '../../services/api';
import { useRouter } from 'next/navigation';

const Item = styled(Paper)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  backgroundColor: '#ffffffff',
  ...theme.typography.body2,
  padding: theme.spacing(2),
  textAlign: 'center',
  color: (theme.vars ?? theme).palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

export default function ResponsiveGrid() {
  const router = useRouter();

  const [heroes, setHeroes] = useState([]);
  const [error, setError] = useState('');
  useEffect(function () {
    async function getHeroes() {
      try {
        setError('');
        const res = await api.get('/heroes');
        if (!res.status === 200)
          throw new Error('Hubo un error al traer los datos!');
        setHeroes(res.data);
      } catch (e) {
        setError(e.message);
      }
    }
    getHeroes();
  }, []);

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid
        container
        spacing={{ xs: 2, md: 3 }}
        columns={{ xs: 4, sm: 6, md: 12 }}
      >
        {heroes.map((hero) => (
          <Grid key={hero.id} size={6}>
            <Item
              sx={{
                height: { xs: 100, md: 150 },
                justifyContent: 'center',
                fontSize: 30,
                border: '1px solid #a79f9fff',
                cursor: 'pointer',
              }}
              onClick={() => router.push(`/heroes/${hero.id}`)}
            >
              {hero.name}
            </Item>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
