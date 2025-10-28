import React, { cloneElement, useState } from "react"

// בס"ד
export const MultyForm = (props) => {
    const formSteps = React.Children.toArray(props.children)
    const [numStep, setNumStep] = useState(0)
    const prev = () => {
        if (numStep > 0)
            setNumStep(numStep - 1)
    }
    const next = () => {
        if (numStep < formSteps.length - 1)
            setNumStep(numStep + 1)
    }
    const currentStep = () => {
        return React.cloneElement(formSteps[numStep], {})
    }
    return <>
        <div>
            {currentStep()}
        </div>
        <button onClick={prev}>הקודם</button>
        <button onClick={next}>הבא</button>
    </>
}