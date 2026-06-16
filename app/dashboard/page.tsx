import React from 'react'
import Logout from '../components/logout/page'

const Dashboard = () => {
  return (
    <div>
      Dashboard Page Only access by the authenticated users . 
      <Logout />
    </div>
  )
}

export default Dashboard;