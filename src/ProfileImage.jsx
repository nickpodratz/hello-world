import Image from "./Image";
import profileImageDefault from "./assets/profile-image-default.jpg"

export default function ProfileImage({ src }) {
    const srcOrFallback = src ?? profileImageDefault
    return (
        <Image src={srcOrFallback} className="aspect-square object-cover p-2 rounded-[50%] border-4 border-gray-500 " />
    )
}