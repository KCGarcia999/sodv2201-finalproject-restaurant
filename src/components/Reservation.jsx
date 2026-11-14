function Reservation(){
    return(
    <>
        <div className="reservation">
            <h2>Reservation</h2>
        </div>

        <div>
            <form>
                <label htmlFor="date">Enter a date: </label>
                <input type="datetime-local" id="date" />
                <br/>
                <br/>
                <label htmlFor="people">Enter the amount of people (max 8): </label>
                <input type="number" id="people" max="8" min="1"/>
                <br/>
                <br/>
                <label htmlFor="occasion">What's the occasion? </label>
                <select id="occasion">
                    <option value="">None (Normal Reservation)</option>
                    <option value="bday">Birthday</option>
                    <option value="corp">Corporate Gathering</option>
                </select>
                <br/>
                <br/>
                <button>Reserve Table</button>
            </form>
        </div>
    </>
    )
}

export default Reservation