export default function HowItWorks({title, description}) {
    return (
        <li className="step">
            <h3>{title}</h3>
            <p>{description}</p>
        </li>
    );
}