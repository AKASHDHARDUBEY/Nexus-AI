import { useState } from 'react'
import './App.css'
import Landing from './Component/Landing'
import Login from './Component/Login'

import Dashboard from './Component/Dashboard'

function App() {
  const [currentPage, setCurrentPage] = useState('landing')

  return (
    <>
      {currentPage === 'landing' ? (
        <Landing onNavigate={(page) => setCurrentPage(page)} />
      ) : (
        <Login onNavigate={(page) => setCurrentPage(page)} />
      )}
     
      <Dashboard/>

    </>
  )
}

export default App
