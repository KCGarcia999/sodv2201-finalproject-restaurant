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

    return(
        <OrdersContext.Provider value={{orders, addOrder, setOrders}}>
            {children}
        </OrdersContext.Provider>
    );
}

export default OrdersProvider