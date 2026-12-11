import React from 'react';

//import classes from './Toolbar.css';
//import Logo from '../../Logo/Logo';
import NavigationItems from '../NavigationItems/NavigationItems';
//import DrawerToggle from '../SideDrawer/DrawerToggle/DrawerToggle';

const toolbar = ( props ) => (
    <header>
        {/* <DrawerToggle clicked={props.drawerToggleClicked} /> */}
        {/* <div className={classes.Logo}>
            <Logo />
        </div> */}
        <nav>
            <NavigationItems isAuthenticated={props.isAuth} />
        </nav>
    </header>
);

export default toolbar;