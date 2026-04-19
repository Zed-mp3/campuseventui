import React from 'react'

function Home() {
  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>🎉 Welcome to CampusEventUI</h1>
        <p>Your one-stop platform for all campus events and activities</p>
      </div>
      <div className="features">
        <div className="feature-card">
          <h3>📅 Browse Events</h3>
          <p>Discover upcoming events on campus</p>
        </div>
        <div className="feature-card">
          <h3>🎯 Track Status</h3>
          <p>Monitor event participation status</p>
        </div>
        <div className="feature-card">
          <h3>📊 Dashboard</h3>
          <p>Personalized event management</p>
        </div>
      </div>
    </div>
  )
}

export default Home