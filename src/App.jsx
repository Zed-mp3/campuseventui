import React, { Suspense, lazy } from 'react'
import { Routes, Route } from 'react-router-dom'
import { EventProvider } from './context/EventContext'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'

// Lazy loaded pages
const Home = lazy(() => import('./pages/Home'))
const Events = lazy(() => import('./pages/Events'))
const EventDetails = lazy(() => import('./pages/EventDetails'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const Login = lazy(() => import('./pages/Login'))

function App() {
  return (
    <EventProvider>
      <Layout>
        <Suspense fallback={<div className="loading">Loading...</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events" element={<Events />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/login" element={<Login />} />
          </Routes>
        </Suspense>
      </Layout>
    </EventProvider>
  )
}

export default App