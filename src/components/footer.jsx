import './footer.css';

function Footer({ message, copyright }) {
    return (
        <footer>
            <h3>{message}</h3>
            <p>{copyright}</p>
        </footer>
    );
}

export default Footer;