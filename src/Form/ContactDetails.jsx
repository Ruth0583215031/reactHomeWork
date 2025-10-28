// בס"ד
export const ContactDetails  = ({setPhone}) => {
    return <>
      <h2>פרטי יצירת קשר</h2>
        {/* <input type="email" placeholder="אימייל"></input><br></br><br></br> */}
        <input type="number" placeholder="טלפון" onBlur={(e) => setPhone(e.target.value)}></input>
    </>
}