import { Link } from "react-router-dom";
import { asset } from "../../lib/asset";
import { NAV_LINKS } from "../../lib/nav";
import { SNS_LINKS } from "../../lib/sns";
import styles from "./Footer.module.css";

export default function Footer() {
    return (
        <footer>
            <div className={styles.links}>
                {NAV_LINKS.map((link) => (
                    <div key={link.to} className={styles.link}>
                        <Link to={link.to}>{link.label}</Link>
                    </div>
                ))}
            </div>
            <div className={styles.sns}>
                {SNS_LINKS.map((sns) => (
                    <a
                        key={sns.name}
                        href={sns.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={sns.name}
                    >
                        <img className={styles.snsLink} src={asset(sns.icon)} alt={sns.name} />
                    </a>
                ))}
            </div>
        </footer>
    );
}
