// בס"ד
import { useState } from "react"
import { PersonalDetails } from "./PersonalDetails "
import { BankDetails } from "./BankDetails"
import { ContactDetails } from "./ContactDetails"
import { MultyForm } from "./MultyForm"
import { UserDetails } from "./UserDetails"
export const LayOut = () => {
    const [id, setId] = useState("null")
    const [phone, setPhone] = useState("null")
    const [accountNumber, setAccountNumber] = useState("null")
    return <>
    <MultyForm>
        {<PersonalDetails setId={setId}></PersonalDetails>}
        {<ContactDetails setPhone={setPhone}></ContactDetails>}
        {<BankDetails setAccountNumber={setAccountNumber}></BankDetails>}
        {<UserDetails id={id} phone={phone} accountNumber={accountNumber}></UserDetails>}
    </MultyForm>
    </>
}