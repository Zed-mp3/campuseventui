import React from 'react'
import { useEvents } from '../context/EventContext'

function Dashboard() {
  const { state } = useEvents()
  
  const activeEvents = state.events.filter(e => e.status === 'active')
  const inactiveEvents = state.events.filter(e => e.status === 'inactive')

  return (
    <div className="dashboard-page">
      <h1>📊 Admin Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Events</h3>
          <p className="stat-number">{state.events.length}</p>
        </div>
        <div className="stat-card active">
          <h3>Active Events</h3>
          <p className="stat-number">{activeEvents.length}</p>
        </div>
        <div className="stat-card inactive">
          <h3>Inactive Events</h3>
          <p className="stat-number">{inactiveEvents.length}</p>
        </div>
        <div className="stat-card">
          <h3>Last Updated</h3>
          <p className="stat-time">{state.lastUpdated.toLocaleTimeString()}</p>
        </div>
      </div>
      
      <div className="recent-events">
        <h2>Recent Events</h2>
        <div className="recent-list">
          {state.events.slice(0, 5).map(event => (
            <div key={event.id} className="recent-item">
              <span className="recent-title">{event.title.substring(0, 50)}...</span>
              <span className={`recent-status ${event.status}`}>{event.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard