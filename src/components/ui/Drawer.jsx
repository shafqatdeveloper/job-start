import React, { useState } from 'react';
import {
    AppBar,
    Toolbar,
    Typography,
    IconButton,
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Box,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import InboxIcon from '@mui/icons-material/Inbox';
import HomeIcon from '@mui/icons-material/Home';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import { useThemeContext } from '../../contexts/ThemeContext';
import { Link } from 'react-router-dom';
import './Drawer.css'

const TemporaryDrawerDesktop = () => {
    const drawerWidth = 240;
    const [open, setOpen] = useState(false);

    const handleDrawerToggle = () => {
        setOpen(!open);
    };

    const { mode } = useThemeContext()

    const drawer = (
        <Box
            sx={{ width: drawerWidth, padding: "10px 0px" }}
            role="presentation"
            onClick={handleDrawerToggle}
            onKeyDown={handleDrawerToggle}
        >
            <div id='navItems'>
                {[{ title: "Home", path: "/", icon: <HomeIcon /> }, { title: "Add Person", path: "/add-person", icon: <PersonAddAlt1Icon /> }].map((item) => (
                    <Link id='navLink' to={item.path}>
                        <span>{item.icon}</span> <span>{item.title}</span>
                    </Link>
                ))}
            </div>
        </Box>
    );

    return (
        <Box sx={{ display: 'flex' }}>
            <IconButton
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 2 }}
            >
                <MenuIcon />
            </IconButton>
            <Drawer
                anchor="left"
                open={open}
                onClose={handleDrawerToggle}
                sx={{
                    '& .MuiDrawer-paper': {
                        width: drawerWidth,
                        boxSizing: 'border-box',
                        backgroundColor: mode === "dark" ? "#1A1B2D" : "#ffffff"
                    },
                }}
            >
                {drawer}
            </Drawer>
        </Box>
    );
};

export default TemporaryDrawerDesktop;
