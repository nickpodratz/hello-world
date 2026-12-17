export default function Card({ content }) {
    return  (
        <div style={{display: "flex", justifyContent: "center" }}>
            <div style={{border: "1px solid black", borderRadius: "20px", boxShadow: "5px 5px 5px 5px grey", padding: "40px"}}>
                {content}
            </div>
        </div>
    )
}