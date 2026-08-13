import React from 'react';
import Logo from './Logo';
import SearchBar from './SearchBar';
import HeaderActions from './HeaderActions';
import './Header.css';

export default function Header() {
  return (
    <header className="_Ugwssa" id="siteHeader">
      <div className="_HaGluF">
        <Logo />
        <SearchBar />
        <HeaderActions />
      </div>
    </header>
  );
}
