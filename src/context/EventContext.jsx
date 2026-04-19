import React, { createContext, useReducer, useContext, useEffect } from 'react'

// Initial state
const initialState = {
  events: [],
  loading: false,
  error: null,
  lastUpdated: new Date()
}

// Reducer function
function eventReducer(state, action) {
  switch (action.type) {
    case 'SET_EVENTS':
      return { ...state, events: action.payload, lastUpdated: new Date() }
    case 'ADD_EVENT':
      return { ...state, events: [action.payload, ...state.events] }
    case 'DELETE_EVENT':
      return { ...state, events: state.events.filter(e => e.id !== action.payload) }
    case 'TOGGLE_STATUS':
      return {
        ...state,
        events: state.events.map(event =>
          event.id === action.payload
            ? { ...event, status: event.status === 'active' ? 'inactive' : 'active' }
            : event
        )
      }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    default:
      return state
  }
}

const EventContext = createContext()

export function EventProvider({ children }) {
  const [state, dispatch] = useReducer(eventReducer, initialState)

  return (
    <EventContext.Provider value={{ state, dispatch }}>
      {children}
    </EventContext.Provider>
  )
}

export function useEvents() {
  return useContext(EventContext)
}