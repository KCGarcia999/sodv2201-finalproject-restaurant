import { createContext, useContext, useState } from "react";

const ReservationsContext = createContext();

export const useReservations = () => {
    return useContext(ReservationsContext);
}

function ReservationsProvider({children}) {
    const [reservations, setReservations] = useState([]);

    const addReservation = (newReservation) => {
        setReservations((prevState) => [...prevState, newReservation]);
    }

    return(
        <ReservationsContext.Provider value={{reservations, addReservation}}>
            {children}
        </ReservationsContext.Provider>
    )
}

export default ReservationsProvider