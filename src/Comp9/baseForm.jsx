// בס"ד
export const BaseForm = (setDetails, setFlag) => {
    const type = [{ event: 'a', desc: 'aa' },
    { event: 'b', desc: 'bb' },
    { event: 'c', desc: 'cc' },
    ]
    const d = () =>
        e.preventDefault();
    const form = {
        event: e.target[0].value,
        subject: e.target[1].value,
        sender: e.target[2].value
    }
    return <>
        setDetails(form)
        setFlag(true)
    </>
    return <>
        <form onSubmit={d}>
            <select onChange={(e) =>
             { type.map((item, i) => <option value={item.desc}></option>) }}></select>

                <select onChange={(e) => console.log(e.target.value)}>
                <option disabled selected>בחר סוג כרטיס ברכה</option>
                {types.map((t, i) => <option key={i} value={t.desc}>{t.text}</option>)}
            </select>
            <input placeholder="subject" ></input>
            <input placeholder="sender" ></input>
        </form>


    </>
}