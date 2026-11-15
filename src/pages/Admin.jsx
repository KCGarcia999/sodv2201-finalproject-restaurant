import { Link } from 'react-router-dom'
import OrdersProvider, { useOrders } from '../context/Orders'
import ReservationsProvider, { useReservations } from '../context/Reservations';

const Admin = () => {
    const { orders, updateStatus } = useOrders(OrdersProvider);
    const { reservations } = useReservations(ReservationsProvider);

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
                        <br/>
                        Order Status: {order.status="preparing" ? "Preparing..." : order.status="ready" ? "Ready" : "Delivered"}
                        {order.status="preparing" ? <button>Prepare Order</button> : order.status="ready" ? <button>Deliver Order</button> : <button>Remove Order</button>}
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
                        </ul>
                    </li>
                ))}
            </ul>
            :
            <p>There are currently no reservations at this time.</p>}
        </div>
        </>
    )
}

export default Admin