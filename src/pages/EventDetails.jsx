import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useEvents } from '../context/EventContext'

function EventDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { state } = useEvents()
  
  const event = state.events.find(e => e.id === parseInt(id))

  if (!event) {
    return (
      <div className="not-found">
        <h2>Event not found</h2>
        <button onClick={() => navigate('/events')}>Back to Events</button>
      </div>
    )
  }

  return (
    <div className="event-details-page">
      <button onClick={() => navigate('/events')} className="back-btn">
        ← Back to Events
      </button>
      <div className="details-card">
        <div className="details-header">
          <h1>{event.title}</h1>
          <span className={`status-large ${event.status || 'active'}`}>
            {event.status || 'active'}
          </span>
        </div>
        <div className="details-info">
          <p><strong>Event ID:</strong> {event.id}</p>
          <p><strong>Description:</strong></p>
          <p className="description">{event.body}</p>
          <p><strong>User ID:</strong> {event.userId}</p>
        </div>
        <div className="details-actions">
          <button 
            onClick={() => navigate(`/events`)}
            className="action-btn"
          >
            View All Events
          </button>
        </div>
      </div>
    </div>
  )
}

export default EventDetails