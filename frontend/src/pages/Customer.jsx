import { Link } from 'react-router-dom'
import { useState, useEffect } from "react"
import OrderMenu from '../components/OrderMenu'
import Reservation from '../components/Reservation'
import { useOrders } from '../context/Orders'

function Customer(){
    const [currentOrder, setCurrentOrder] = useState([]);
    const [subtotal, setSubtotal] = useState(0);
    const [tax, setTax] = useState(0);
    const [total, setTotal] = useState(0);
    const [pickupordelivery, setPickupOrDelivery] = useState("Pickup");
    const { orders, addOrder } = useOrders();

    function handleItemData({name, id, category, restrictions, price}){
        const newItem = {name: name, keyId: inclusiveGetRandomInt(0, 32767), id: id, category: category, restrictions: restrictions, price: price}
        setCurrentOrder([...currentOrder, newItem]);
        console.log(currentOrder);
    }

    function inclusiveGetRandomInt(min, max){
        const minCeil = Math.ceil(min);
        const maxFloor = Math.floor(max);
        return Math.floor(Math.random() * (maxFloor - minCeil + 1) + minCeil);
    }

    const onCompleteOrder = () => {
        addOrder({
            id: orders.length + 1,
            orderKeyId: inclusiveGetRandomInt(0, 32767), 
            items: currentOrder, 
            subtotal: subtotal, 
            tax: tax, 
            total: total, 
            pickupordelivery: pickupordelivery,
            status: "preparing",
        });
        setCurrentOrder([]);
        setPickupOrDelivery("Pickup");
        console.log(orders);
    }

    useEffect(() => {
        const calcSubtotal = currentOrder.reduce(
            (sum, product) => sum + product.price,
            0
        );

        setSubtotal(calcSubtotal);
    }, [currentOrder]);

    useEffect(() => {
        const calcTax = subtotal * 0.05;
        setTax(calcTax);
    }, [subtotal]);

    useEffect(() => {
        const calcTotal = subtotal + tax;
        setTotal(calcTotal);
    }, [tax]);

    return(
        <>
            <h1>Order Page</h1>
            <Link to="/">Log Out</Link>
            <OrderMenu onSelected={handleItemData}/>
            <div>
                <h2>Your Order</h2>
                {currentOrder.length > 0 ? 
                <>
                    <ul>
                        {currentOrder.map(items => (
                            <li key={items.keyId}>
                                {items.name} - ${items.price}
                            </li>
                        ))}
                    </ul>
                    <p>Subtotal: ${subtotal.toFixed(2)}</p>
                    <p>Tax (5% GST): ${tax.toFixed(2)}</p>
                    <p>Total: ${total.toFixed(2)}</p>
                    <label htmlFor='pickupordelivery'>Choose how you want to receive your order: </label>
                    <select id="pickupordelivery" value={pickupordelivery} onChange={(e) => {
                        setPickupOrDelivery(e.target.value);
                    }}>
                        <option value="pickup">Pickup</option>
                        <option value="delivery">Delivery</option>
                    </select>
                    <br/>
                    <br/>
                    <button onClick={onCompleteOrder}>Complete Order</button>
                </>
                :
                <p>Add something to your order...</p>}
            </div>
            <div>
                <h2>Reserve a Table</h2>
                <Reservation />
            </div>
        </>
    )
}

export default Customer