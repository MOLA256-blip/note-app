import { Navigate } from 'react-router-dom'
import { ACCESS_TOKEN } from '../constants'

const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem(ACCESS_TOKEN) // adjust based on your auth logic

  return isAuthenticated ? children : <Navigate to="/login" />
}

export default ProtectedRoute
