import React, { useEffect, useState } from 'react'
import { useEvents } from '../context/EventContext'
import EventCard from '../components/EventCard'

function Events() {
  const { state, dispatch } = useEvents()
  const [searchTerm, setSearchTerm] = useState('')
  const [lastUpdateMsg, setLastUpdateMsg] = useState('')

  // Fetch API data
  useEffect(() => {
    const fetchEvents = async () => {
      dispatch({ type: 'SET_LOADING', payload: true })
      dispatch({ type: 'SET_ERROR', payload: null })
      
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        if (!response.ok) throw new Error('Failed to fetch events')
        const data = await response.json()
        
        // Add status property to each event
        const eventsWithStatus = data.slice(0, 12).map(event => ({
          ...event,
          status: 'active'
        }))
        
        dispatch({ type: 'SET_EVENTS', payload: eventsWithStatus })
        setLastUpdateMsg('Data updated just now!')
        setTimeout(() => setLastUpdateMsg(''), 3000)
      } catch (error) {
        dispatch({ type: 'SET_ERROR', payload: error.message })
      } finally {
        dispatch({ type: 'SET_LOADING', payload: false })
      }
    }

    fetchEvents()

    // Auto-refresh every 30 seconds (Real-time behavior)
    const interval = setInterval(fetchEvents, 30000)
    return () => clearInterval(interval)
  }, [dispatch])

  const filteredEvents = state.events.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (state.loading) {
    return <div className="loading-spinner">Loading events...</div>
  }

  if (state.error) {
    return <div className="error-message">Error: {state.error}</div>
  }

  return (
    <div className="events-page">
      <div className="events-header">
        <h2>📋 Campus Events</h2>
        <div className="search-bar">
          <input
            type="text"
            placeholder="🔍 Search events..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        {lastUpdateMsg && <div className="update-toast">{lastUpdateMsg}</div>}
      </div>
      <div className="events-grid">
        {filteredEvents.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  )
}

export default Events