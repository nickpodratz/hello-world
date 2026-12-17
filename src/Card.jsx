export default function Card({ children }) {
    return  (
        <div style={{border: "1px solid black", borderRadius: "20px", boxShadow: "5px 5px 5px 5px grey", padding: "40px"}}>
            {children}
        </div>
    )
}