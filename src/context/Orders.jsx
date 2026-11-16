import { createContext, useContext, useState } from "react";

const OrdersContext = createContext();

export const useOrders = () => {
    return useContext(OrdersContext);
}

function OrdersProvider({ children }) {
    const [orders, setOrders] = useState([]);

    const addOrder = (newOrder) => {
        setOrders((prevState) => [...prevState, newOrder]);
    }

    const prepareOrder = (e, i) => {
        e.preventDefault();
        const thisOrder = orders.slice();
        thisOrder[i].status = "ready"
        setOrders(thisOrder);
    }

    const deliverOrder = (e, i) => {
        e.preventDefault();
        const thisOrder = orders.slice();
        thisOrder[i].status = "delivered"
        setOrders(thisOrder);
        console.log(thisOrder);
    }

    const removeOrder = (e, i) => {
        e.preventDefault();
        const thisOrder = orders.slice();
        thisOrder.splice(i, 1);
        setOrders(thisOrder);
    }

    return(
        <OrdersContext.Provider value={{orders, addOrder, setOrders, prepareOrder, deliverOrder, removeOrder}}>
            {children}
        </OrdersContext.Provider>
    );
}

export default OrdersProvider