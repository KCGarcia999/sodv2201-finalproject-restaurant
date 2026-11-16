import { Link } from 'react-router-dom'
import OrdersProvider, { useOrders } from '../context/Orders'
import ReservationsProvider, { useReservations } from '../context/Reservations';

const Admin = () => {
    const { orders, prepareOrder, deliverOrder, removeOrder } = useOrders(OrdersProvider);
    const { reservations, approveReservation, rejectReservation, removeReservation } = useReservations(ReservationsProvider);

    return(
        <>
        <h1>Admin View</h1>

        <Link to="/">Log Out</Link>

        <div>
            <h2>Orders</h2>
            {orders && (orders.length > 0) ?
            <ul>
                {orders.map((order) => (
                    <li key={order.orderKeyId}>
                        Order ID: {order.orderKeyId}
                        
                        <ul>
                            {order.items.map((items) => (
                            <li key={items.keyId}>
                                {items.name} - ${items.price}
                            </li>
                            ))}
                        </ul>
                        {order.status == "preparing" ? <p>Preparing...</p> : order.status == "ready" ? <p>Ready</p> : <p>Delivered</p>}
                        {order.status == "preparing" ? <button onClick={e => prepareOrder(e, order.id - 1)}>Prepare Order</button> : <></>}
                        {order.status == "ready" ? <button onClick={e => deliverOrder(e, order.id - 1)}>Deliver Order</button> : <></>}
                        {order.status == "delivered" ? <button onClick={e => removeOrder(e, order.id - 1)}>Remove Order</button> : <></>}
                    </li>
                ))}
            </ul>
            :
            <p>There are currently no orders at this time.</p> }
        </div>
        
        <div>
            <h2>Reservations</h2>
            {reservations && (reservations.length > 0) ? 
            <ul>
                {reservations.map((reservation) => (
                    <li key={reservation.reservationKeyId}>
                        Reservation ID: {reservation.reservationKeyId}
                        <ul>
                            <li>
                                Date: {reservation.date}
                            </li>
                            <li>
                                Occasion: {reservation.occasion}
                            </li>
                            <li>
                                People: {reservation.people}
                            </li>
                            {reservation.status == "pending" ? <p>Pending...</p> : reservation.status == "approved" ? <p>Approved!</p> : <p>Rejected.</p>}
                            {reservation.status == "pending" ? <button onClick={e => approveReservation(e, reservation.id - 1)}>Approve Reservation</button> : <></>}
                            <br />
                            {reservation.status == "pending" ? <button onClick={e => rejectReservation(e, reservation.id - 1)}>Reject Reservation</button> : <></>}
                            {reservation.status != "pending" ? <button onClick={e => removeReservation(e, reservation.id - 1)}>Remove Reservation</button> : <></>}
                        </ul>
                    </li>
                ))}
            </ul>
            :
            <p>There are currently no reservations at this time.</p>}
        </div>

        <div>
            <h2>Dashboard</h2>
            <p>The dashboard has currently not been implemented at this time.</p>
        </div>
        </>
    )
}

export default Admin