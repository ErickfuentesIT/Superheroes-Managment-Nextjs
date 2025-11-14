import { Box } from '@mui/material';
import {
  FormLabel,
  TextField,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from '@mui/material';

import { usePowers } from './../../hooks/usePowers';
import { useState, useEffect } from 'react';

export default function PowerForm({ power }) {
  const { powers } = usePowers();

  // Un único estado: el ID del power seleccionado
  const [selectedPowerId, setSelectedPowerId] = useState(power?.id ?? '');

  // Si cambia el registro que estás editando, sincronizamos el valor inicial
  useEffect(() => {
    setSelectedPowerId(power?.id ?? '');
  }, [power]);

  // Opcional: sólo mostrar powers del mismo heroId
  const availablePowers = powers.filter(
    (p) => !power?.heroId || p.heroId === power.heroId
  );

  // Objeto completo del poder seleccionado (por si lo necesitas)
  const selectedPower =
    availablePowers.find((p) => p.id === selectedPowerId) || power;

  console.log('ID seleccionado:', selectedPowerId);
  console.log('Poder seleccionado:', selectedPower);

  return (
    <form>
      <Box sx={{ display: 'flex', flexDirection: 'column', width: '30vw' }}>
        {/* ID del registro que editas (puede ser el mismo que el power.id actual) */}
        <FormLabel>Power actual</FormLabel>
        <TextField disabled label="ID" variant="filled" value={power.id} />

        <FormControl fullWidth sx={{ mt: 2 }}>
          <InputLabel id="power-select-label">Power</InputLabel>
          <Select
            labelId="power-select-label"
            id="power-select"
            value={selectedPowerId || ''}
            label="Power"
            onChange={(e) => setSelectedPowerId(e.target.value)}
          >
            {availablePowers.map((p) => (
              <MenuItem value={p.id} key={p.id}>
                {p.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </form>
  );
}
