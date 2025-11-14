'use client';

import { DataGrid } from '@mui/x-data-grid';
import Paper from '@mui/material/Paper';
import LoadingCircle from './LoadingCircle';
import { Button, Stack } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SideFormDrawer from '../common/SideFormDrawer';
import PowerForm from './../powers/PowerForm';

import { usePowers } from './../../hooks/usePowers';

const columns = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'heroId', headerName: 'ID Hero', width: 70 },
  { field: 'name', headerName: 'Name', width: 150 },
  {
    field: 'description',
    headerName: 'Description',
    description: 'This column has a value getter and is not sortable.',
    sortable: false,
    width: 300,
  },
  {
    field: 'actions',
    headerName: 'Actions',
    width: 175,
    sortable: false,
    disableColumnMenu: true,
    renderCell: (params) => {
      return (
        <Stack
          direction="row"
          spacing={2}
          alignItems="center"
          sx={{ height: '100%' }}
        >
          <SideFormDrawer btnVariant="contained" icon={<EditIcon />}>
            <PowerForm power={params.row} />
          </SideFormDrawer>
          <Button variant="outlined" color="error">
            <DeleteIcon />
          </Button>
        </Stack>
      );
    },
  },
];

const paginationModel = { page: 0, pageSize: 10 };

export default function DataTable() {
  const { powers, isLoading } = usePowers();

  return (
    <Paper sx={{ height: { xs: 300, md: 400, lg: 500 }, width: '100%' }}>
      {isLoading ? (
        <LoadingCircle />
      ) : (
        <DataGrid
          rows={powers}
          columns={columns}
          initialState={{ pagination: { paginationModel } }}
          pageSizeOptions={[10, 20]}
        />
      )}
    </Paper>
  );
}
