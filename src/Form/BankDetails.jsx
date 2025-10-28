// בס"ד
export const BankDetails = ({setAccountNumber}) => {
    return <>
        <h2>פרטי בנק</h2>
        <input type="number" placeholder="מספר חשבון" onBlur={(e) => setAccountNumber(e.target.value)}></input><br></br><br></br>
        {/* <select placeholder="מספר בנק">
            <option value="9"></option>
            <option value="10"></option>
            <option value="11"></option>
        </select><br></br><br></br>
        <input type="number" placeholder="סניף"></input> */}
    </>
}