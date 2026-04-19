import React from 'react'
import { Link } from 'react-router-dom'
import { useEvents } from '../context/EventContext'

function EventCard({ event }) {
  const { dispatch } = useEvents()

  return (
    <div className={`event-card ${event.status === 'inactive' ? 'inactive' : ''}`}>
      <h3>{event.title}</h3>
      <p className="event-body">{event.body?.substring(0, 100)}...</p>
      <div className="event-meta">
        <span className={`status-badge ${event.status || 'active'}`}>
          {event.status || 'active'}
        </span>
        <span className="event-id">ID: {event.id}</span>
      </div>
      <div className="card-actions">
        <Link to={`/events/${event.id}`} className="view-btn">View Details</Link>
        <button 
          onClick={() => dispatch({ type: 'TOGGLE_STATUS', payload: event.id })}
          className="toggle-btn"
        >
          Toggle Status
        </button>
        <button 
          onClick={() => dispatch({ type: 'DELETE_EVENT', payload: event.id })}
          className="delete-btn"
        >
          Delete
        </button>
      </div>
    </div>
  )
}

export default EventCard