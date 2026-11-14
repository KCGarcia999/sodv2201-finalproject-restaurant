import { Link } from 'react-router-dom'
import { useState, useEffect } from "react"
import OrderMenu from '../components/OrderMenu'
import Reservations from '../components/Reservation'

function Customer(){
    const [currentOrder, setCurrentOrder] = useState([]);

    function handleItemData(){
        
    }

    return(
        <>
            <h1>Order Page</h1>
            <Link to="/">Log Out</Link>
            <OrderMenu />
            <Reservations />

            <h2>Your Order</h2>

        </>
    )
}

export default Customer