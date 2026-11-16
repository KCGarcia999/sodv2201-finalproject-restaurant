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

    const approveReservation = (e, i) => {
        e.preventDefault();
        const thisReserve = reservations.slice();
        thisReserve[i].status = "approved"
        setReservations(thisReserve);
    }

    const rejectReservation = (e, i) => {
        e.preventDefault();
        const thisReserve = reservations.slice();
        thisReserve[i].status = "rejected"
        setReservations(thisReserve);
    }

    const removeReservation = (e, i) => {
        e.preventDefault();
        const thisReserve = reservations.slice();
        thisReserve.splice(i, 1);
        setReservations(thisReserve);
    }

    return(
        <ReservationsContext.Provider value={{reservations, addReservation, approveReservation, rejectReservation, removeReservation}}>
            {children}
        </ReservationsContext.Provider>
    )
}

export default ReservationsProvider