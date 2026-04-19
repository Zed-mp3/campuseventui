import React from 'react'
import Navbar from './Navbar'

function Layout({ children }) {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <p>© 2026 CampusEventUI - All Rights Reserved</p>
      </footer>
    </div>
  )
}

export default Layout