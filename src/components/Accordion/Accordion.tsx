export default function Accordion() {

    const data = [
        { 
            title: "What is Frontend Mentor, and how will it help me?", 
            description: "Frontend Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript. Its suitable for all levels and ideal for portfolio building." 
        },
        {
            title: "Is Frontend Mentor free?",
            description: "Frontend Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript. Its suitable for all levels and ideal for portfolio building."
        },
        {
            title: "Can I use Frontend Mentor projects in my portfolio?",
            description: "Frontend Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript. Its suitable for all levels and ideal for portfolio building."
        },
        {
            title: " How can I get help if I'm stuck on a challenge?",
            description: "Frontend Mentor offers realistic coding challenges to help developers improve their frontend coding skills with projects in HTML, CSS, and JavaScript. Its suitable for all levels and ideal for portfolio building."
        }
    ]

    return data.map(({ title, description }) =>
        <details className="mb-6 cursor-pointer" key={title}>
            <summary className="text-purple-950 mb-6 list-none flex justify-between font-bold">
                {title}
            </summary>
            <p className="text-purple-600 text-wrap">
                {description}
            </p>
        </details>
    )
}