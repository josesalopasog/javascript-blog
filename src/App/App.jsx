import React from 'react'
import Layout from '../components/Layout'
import './App.css'
import { AppProvider } from '../context/AppProvider'

function App() {

  return (
    <>
      <React.StrictMode>
        <AppProvider>
          <Layout />
        </AppProvider>
      </React.StrictMode>
    </>
  )
}

export default App
