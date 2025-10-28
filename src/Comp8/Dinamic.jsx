export const Dinamic = ({ num }) => {
    return <>
        <p style={{ fontSize: num>100 ? 100 :{num} ,backgroundColor:'orange'}}>{num}</p>
    </>
}