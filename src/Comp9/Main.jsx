import { useState } from "react"
import { baseForm} from './baseForm'
// בס"ד
export const Main = () => {
    const [details, setDetails] = useState()
    const [flag, setFlag] = useState()

    return <>
        <baseForm setDetails={setDetails} setFlag={setFlag }></baseForm >
    </>
}