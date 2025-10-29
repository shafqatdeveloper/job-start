import { Button, IconButton, Tooltip } from '@mui/material'
import React from 'react'
import TemporaryDrawer from '../ui/Drawer'
import LightModeIcon from '@mui/icons-material/LightMode';

import './Navbar.css'
import { useThemeContext } from '../../contexts/ThemeContext';
import { DarkMode } from '@mui/icons-material';

const Navbar = () => {
    const { mode, toggleTheme } = useThemeContext()
    return (
        <nav>
            <div>
                <TemporaryDrawer />
            </div>
            <div>
                <Tooltip arrow title={`Switch to ${mode === "dark" ? "Light" : "Dark"} mode`}>
                    <IconButton onClick={toggleTheme}>
                        {mode === "dark" ? <LightModeIcon /> : <DarkMode />}
                    </IconButton>
                </Tooltip>
            </div>
        </nav>
    )
}

export default Navbar
