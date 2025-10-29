import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from '../components/Navbar/Navbar'
import AddEmployee from '../pages/AddEmployee'
import ALLPersonsTable from '../pages/AllPersons'

const GlobalRoutes = () => {
    return (

        <>
            <Navbar />
            <Routes>
                <Route path='/' element={<ALLPersonsTable />} />
                <Route path='/add-person' element={<AddEmployee />} />
            </Routes>
        </>
    )
}

export default GlobalRoutes
