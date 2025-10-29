import React from 'react'
import { EmployeesProvider } from './contexts/EmployeesContext'
import ThemeContextProvider from './contexts/ThemeContext'
import GlobalRoutes from './routes/globalRoues'

const App = () => {
  return (
    <>
      <ThemeContextProvider>
        <EmployeesProvider>
          <GlobalRoutes />
        </EmployeesProvider>
      </ThemeContextProvider>
    </>
  )
}

export default App
