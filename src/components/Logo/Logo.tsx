import iconStar from "../../../assets/images/icon-star.svg"

export default function Logo() {
    return(
        <div className="flex gap-2 font-bold mb-8">
            <img src={iconStar} alt="icon start" />
            <h1 className="text-purple-950 text-5xl">FAQs</h1>
        </div>
    )
}