export default function Image({ src, className = "" }) {
    return (
        <img src={src} className={`h-75 ${className}`} />
    )
}