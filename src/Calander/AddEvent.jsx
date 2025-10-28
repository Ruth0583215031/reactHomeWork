// בס"ד
import { useRef, useState, useEffect } from "react"
import { CreateCalander } from "./CreateCalander"
import './style.css'
export const AddEvent = ({ basicCalander, setBasicCalander, setIsButtonVisible }) => {

  const [thisMonth, setThisMonth] = useState()
  const [thisDay, setThisDay] = useState()
  const newEventTextRef = useRef()
  const newEventTypeRef = useRef()

  // פונקציה שמתבצעת פעם ראשונה בהרצת הקומפוננטה
  // שומרת את לוח השנה במערך לוחות השנה
  useEffect(() => {
    const alreadySaved = localStorage.getItem('alreadySaved')
    if (!alreadySaved) {
      saveInArr()
      localStorage.setItem('alreadySaved', 'true')
    }
  }, [])

  // פונקציה להוספת אירוע
  const addEvent = (event) => {
    event.preventDefault()
    const m = [...basicCalander.month]
    const d = [...m[thisMonth].Days]
    const e = [...d[thisDay].events]
    if (e.length <= 3)
      if (newEventTextRef && newEventTypeRef)
        e.push({
          text: newEventTextRef.current.value,
          type: newEventTypeRef.current.value
        })
      else if (newEventTextRef && !newEventTypeRef)
        e.push({
          text: newEventTextRef.current.value,
          type: ''
        })
      else
        e.push({
          text: '',
          type: newEventTypeRef.current.value,
        })
    m[thisMonth].Days[thisDay].events = e
    setBasicCalander({ ...basicCalander, month: m })
  }

  // פונקציה ששומרת את לוח השנה הנוכחי במערך לוחות השנה
  const saveInArr = () => {
    debugger
    const calanders = localStorage.getItem('calandersArr')
    const current = localStorage.getItem('currentCalander')
    const counter = localStorage.getItem('counter')
    let c
    if (counter == null)
      c = 0
    else
      c = JSON.parse(counter)
    c++;
    localStorage.setItem('counter', c)
    const cArr = JSON.parse(current)
    let allCalanders
    if (calanders == null)
      allCalanders = []
    else
      allCalanders = JSON.parse(calanders)
    allCalanders.push(cArr)
    const calandersStr = JSON.stringify(allCalanders)
    localStorage.setItem('calandersArr', calandersStr)
  }
  //   const removeEvent = (id, key) => {
  //     // console.log(id, key);

  //     // const m = [...basicCalander.month]
  //     // const d = [...m[key].Days]
  //     // const e = [...d[id].events]
  //     // e.pop()
  //     // m[key].Days[id].events = e
  //     // setBasicCalander({ ...basicCalander, month: m })
  // alert("wow")
  //   }


  return <>
    <form onSubmit={addEvent} style={{ height: '35vh' }}>
      <h1 >להוספת אירוע משלך</h1>

      <select
        onChange={e => setThisMonth(Number(e.target.value))}
        className="event"
        value={thisMonth !== undefined ? thisMonth : ''}
      >
        <option value="" disabled>בחר חודש</option>
        {
          basicCalander.month.map((month, i) => (
            <option key={i} value={i}>{month.name}</option>
          ))
        }
      </select>
      {thisMonth !== undefined &&
        <>
          <select
            onChange={e => setThisDay(Number(e.target.value))}
            className="event"
            value={thisDay !== undefined ? thisDay : ''}
          >
            <option value="" disabled>בחר יום</option>
            {
              basicCalander.month[thisMonth].Days.map((day, i) => (
                <option key={i} value={i}>{day.date}</option>
              ))
            }
          </select>
        </>
      }
      <input placeholder="הוסף כיתוב" ref={newEventTextRef} className="event"></input>
      <input placeholder="הוסף אייקון" ref={newEventTypeRef} className="event"></input>
      <br></br>
      <button type="submit" >הוסף</button>
      <button onClick={saveInArr} >שמירה סופית</button>
    </form>
  </>
}
