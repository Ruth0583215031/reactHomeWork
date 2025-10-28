export const UserDetails = ({ id, phone, accountNumber }) => {
    return <>
        <h2>מספר תעודת הזהות שלך {id}</h2>
        <h2>מספר הטלפון שלך {phone}</h2>
        <h2>מספר חשבון הבנק שלך {accountNumber}</h2>
    </>
}