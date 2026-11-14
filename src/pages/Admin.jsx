import { Link } from 'react-router-dom'

function Admin(){
    return(
        <>
        <h1>Admin View</h1>

        <Link to="/">Log Out</Link>

        <div>
            <h2>Orders</h2>
            <p>There are currently no orders at this time.</p>
        </div>
        
        <div>
            <h2>Reservations</h2>
            <p>There are currently no reservations at this time.</p>
        </div>
        </>
    )
}

export default Admin