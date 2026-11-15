import { useReservations } from "../context/Reservations";
import { useState } from 'react';

function Reservation(){
    const [people, setPeople] = useState(0);
    const [date, setDate] = useState("");
    const [occasion, setOccasion] = useState("None");

    const { reservations, addReservation } = useReservations();

    const onReserve = () => {
        addReservation({
            id: reservations.length + 1,
            reservationKeyId: inclusiveGetRandomInt(0, 32767),
            date: date,
            occasion: occasion,
        });
        setPeople(0);
        setDate("");
        setOccasion("None");
    }

    function inclusiveGetRandomInt(min, max){
        const minCeil = Math.ceil(min);
        const maxFloor = Math.floor(max);
        return Math.floor(Math.random() * (maxFloor - minCeil + 1) + minCeil);
    }

    return(
    <>
        <div className="reservation">
            <h2>Reservation</h2>
        </div>

        <div>
            <label htmlFor="date">Enter a date: </label>
            <input type="datetime-local" id="date" value={date} onChange={(e) => {
                setDate(e.target.value);
            }}/>
            <br/>
            <br/>
            <label htmlFor="people">Enter the amount of people (max 8): </label>
            <input type="number" id="people" max="8" min="1" value={people} onChange={(e) => {
                setPeople(e.target.value);
            }}/>
            <br/>
            <br/>
            <label htmlFor="occasion">What's the occasion? </label>
            <select id="occasion" value={occasion} onChange={(e) => {
                setOccasion(e.target.value);
            }}>
                <option value="None">None (Normal Reservation)</option>
                <option value="Birthday">Birthday</option>
                <option value="Corporate Gathering">Corporate Gathering</option>
            </select>
            <br/>
            <br/>
            <button onClick={onReserve}>Reserve Table</button>
        </div>
    </>
    )
}

export default Reservation