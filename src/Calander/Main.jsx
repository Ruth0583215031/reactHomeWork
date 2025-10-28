// בס"ד

import { useState } from "react"
import { DynamicForm } from "./DynamicForm"
import { CreateCalander } from "./CreateCalander"

export const Main = () => {
    const [designDetails, setDesignDetails] = useState({})
    const [flag, setFlag] = useState(false)
    return <>
        {/*DynamicForm קומפוננטה למילוי פרטי המשתמש  */}
        <DynamicForm designDetails={designDetails} setDesignDetails={setDesignDetails} setFlag={setFlag} ></DynamicForm>
        {/* אם הפרטים המלאים CreateCalander אם מולאו פרטי הטופס - מעביר לקומפוננטת */}
        {flag == true && <CreateCalander designDetails={designDetails} setDesignDetails={setDesignDetails}></CreateCalander>}
    </>
}