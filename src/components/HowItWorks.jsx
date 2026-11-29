export default function HowItWorks({number, title, description}) {
    return (
        <li className="step">
            <p className="step-number">{String(number).padStart(2, '0')}</p>
            <h3>{title}</h3>
            <p>{description}</p>
        </li>
    );
}