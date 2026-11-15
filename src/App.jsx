import { useContext } from 'react'
import './App.css'
import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom"
import Home from './pages/Home'
import Admin from './pages/Admin'
import Customer from './pages/Customer'
import OrdersProvider from './context/Orders'
import ReservationsProvider from './context/Reservations'

function App() {

  return (
    <>
    <OrdersProvider>
      <ReservationsProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Home />} />\
            <Route path="/admin" element={<Admin />} />
            <Route path="/order" element={<Customer />} />
          </Routes>
        </BrowserRouter>
      </ReservationsProvider>
    </OrdersProvider>
    </>
  )
}

export default App
