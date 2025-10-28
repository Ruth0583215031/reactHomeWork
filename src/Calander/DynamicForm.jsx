// בס"ד
import { useEffect, useState } from 'react'
// import './try.css'

export const DynamicForm = ({ designDetails, setDesignDetails, setFlag }) => {
     const [isClicked, setIsClicked] = useState(false);
     const [calandersArr, setCalandersArr] = useState([])
     // פונקציה שמאשרת את מילוי פרטי המשתמש
     const FilledOutForm = (e) => {
          debugger
          e.preventDefault()
          setFlag(true)
     }
     useEffect(() => {
          if (isClicked) {
               let all = localStorage.getItem('calandersArr')
               if (all)
                    setCalandersArr(JSON.parse(all))
          }
     }, [isClicked]);
     const handleButtonClick = () => {
          debugger
          setIsClicked(true)
     }

     const oldCalander = (name) => {
          debugger
          let currentStorage = localStorage.getItem('currentCalander')
          console.log(name[0].sender);
          calandersArr.map(n => {
               if (n[0].sender == name[0].sender) {
                    let currentStr = JSON.stringify(name)
                    localStorage.setItem('currentCalander', currentStr)
               }
          })

     }


     // const allCalanders = () => {
     //      debugger
     //      let all = localStorage.getItem('calandersArr')
     //      let a
     //      if (all == null)
     //           alert("אין לך לוחות שנה במאגר")
     //      else
     //           a = JSON.parse(all)
     //      console.log(a);
     //      console.log(a[0][0].sender);
     //      a.map(name => { return <div className='name' style={{ backgroundColor: 'red' }}>{name[0].sender}</div> })
     // }
     return <>
          {/* טופס למילוי פרטי המשתמש ועיצוב מבוקש */}
          {/* בשליחה - פונקציה שמאשרת שהטופס מולא  */}
          <form onSubmit={FilledOutForm}>
               <p className='text'>בס"ד</p>
               <h3 className='text'> לפעמים חלומות מתגשמים😉</h3>
               <h5 className='text'> לוח אלגנטי והכי אישי שיש...</h5>
               <label htmlFor='s'>ממי</label><br></br>
               <input id='s' placeholder="השם שלך" required onBlur={(e) => setDesignDetails({ ...designDetails, sender: e.target.value })}></input><br></br>
               <label htmlFor='t'>למי </label><br></br>
               <input id='t' placeholder="איזה כיף לו:)" onBlur={(e) => setDesignDetails({ ...designDetails, addressee: e.target.value })}></input><br></br>
               <label htmlFor='d'>כמה מילים...</label><br></br>
               <textarea id='d' placeholder="מלב אל לב💖" onBlur={(e) => setDesignDetails({ ...designDetails, text: e.target.value })}></textarea ><br></br>
               <label htmlFor='bg' >צבע הרקע</label><br></br>
               <input type={'color'} id='bg' onBlur={(e) => setDesignDetails({ ...designDetails, bGColor: e.target.value })}></input><br></br>
               <label htmlFor='fc' >צבע הכיתוב</label><br></br>
               <input type={'color'} id='fc' onBlur={(e) => setDesignDetails({ ...designDetails, fColor: e.target.value })}></input><br></br>
               <button type="submit">ליצירת לוח</button>
          </form>
          <button onClick={handleButtonClick}>לכל לוחות השנה</button>
          {isClicked == true && calandersArr.length > 0 ?
               (
                    <div>
                         <h2>כל לוחות השנה</h2>
                         {calandersArr.map(calander => (
                              <button onClick={() => oldCalander(calander)}>{calander[0].sender}</button>
                         ))}
                    </div>
               ) : isClicked ? (<p>אין נתונים</p>)
                    : null}
     </>
}