import Logo from "../Logo/Logo"
import Accordion from "../Accordion/Accordion"

export default function Card() {
    return(
        <div className="bg-white p-10 rounded-4xl mx-auto max-w-150">
            <Logo />
            <Accordion/>
        </div>
    )
}