import Image from "./Image";
import profileImageDefault from "./assets/profile-image-default.jpg"

export default function ProfileImage({ src }) {
    const srcOrFallback = src ?? profileImageDefault
    return (
        <Image src={srcOrFallback} />
    )
}