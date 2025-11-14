'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import List from '@mui/material/List';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import BoltIcon from '@mui/icons-material/Bolt';
import AccessibilityIcon from '@mui/icons-material/Accessibility';
import MenuIcon from '@mui/icons-material/Menu';

export default function TemporaryDrawer() {
  const router = useRouter();
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <List>
        {['Heroes', 'Powers', 'Top-Powers'].map((text, index) => (
          <ListItem key={text} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                {index % 2 === 0 ? <AccessibilityIcon /> : <BoltIcon />}
              </ListItemIcon>
              <ListItemText
                primary={text}
                onClick={() =>
                  router.push(
                    `${
                      text === 'Top-Powers'
                        ? '/heroes/' + text.toLocaleLowerCase()
                        : '/' + text.toLocaleLowerCase()
                    } `
                  )
                }
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
    </Box>
  );

  return (
    <div>
      <Button
        onClick={toggleDrawer(true)}
        variant="contained"
        startIcon={<MenuIcon />}
      >
        Menu
      </Button>
      <Drawer open={open} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </div>
  );
}
