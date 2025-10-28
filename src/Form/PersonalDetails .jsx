// בס"ד
export const PersonalDetails  = ({setId}) => {
    return <>
        <h2>פרטים אישיים</h2>
        <input placeholder="תעודת זהות" onBlur={(e) => setId(e.target.value)}></input><br></br><br></br>
        {/* <input placeholder="שם משפחה"></input><br></br><br></br>
        <input placeholder="שם פרטי"></input> */}
    </>
}