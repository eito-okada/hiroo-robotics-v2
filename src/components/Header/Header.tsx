import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { asset } from "../../lib/asset";
import { NAV_LINKS } from "../../lib/nav";
import styles from "./Header.module.css";

interface AnimationTextProps {
    children: React.ReactNode;
    delayMs: number;
}

const UnderlineText: React.FC<AnimationTextProps> = ({ children, delayMs }) => {
    const [underlineWidth, setUnderlineWidth] = useState(0);
    const [underlineOrigin, setUnderlineOrigin] = useState("left");

    useEffect(() => {
        const startGrowthTimer = setTimeout(() => {
            setUnderlineOrigin("left");
            setUnderlineWidth(1);
        }, 100 + delayMs);

        const startShrinkTimer = setTimeout(() => {
            setUnderlineOrigin("right");
            setUnderlineWidth(0);
        }, 800 + delayMs);

        return () => {
            clearTimeout(startGrowthTimer);
            clearTimeout(startShrinkTimer);
        };
    }, [delayMs]);

    const textContainerStyle: React.CSSProperties = {
        position: "relative",
        display: "inline-block",
        height: "min-content",
    };

    const underlineStyle: React.CSSProperties = {
        position: "absolute",
        bottom: "0px",
        left: "12px",
        width: "95%",
        height: "2px",
        backgroundColor: "#0C1A52",
        transform: `scaleX(${underlineWidth})`,
        transformOrigin: underlineOrigin,
        transition: `transform 500ms ease-in-out`,
    };

    return (
        <div style={textContainerStyle}>
            {children}
            <div style={underlineStyle} />
        </div>
    );
};

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className={styles.header}>
            <Link to="/" className={styles.logoTitleHolder}>
                <div className={styles.logo}>
                    <img src={asset("logo.png")} alt="Hiroo Robotics ロゴ" />
                </div>
                <UnderlineText delayMs={0}>
                    <div className={styles.title}>
                        <span className={styles.blueSpan}>HIROO</span> ROBOTICS
                    </div>
                </UnderlineText>
            </Link>

            <nav className={styles.navList}>
                {NAV_LINKS.map((link) => (
                    <NavLink
                        key={link.to}
                        to={link.to}
                        end
                        className={({ isActive }) =>
                            `${styles.navItem} ${isActive ? styles.navItemActive : ""}`
                        }
                    >
                        <p>{link.label}</p>
                    </NavLink>
                ))}
            </nav>

            <button
                className={styles.hamburger}
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="メニュー"
                aria-expanded={menuOpen}
            >
                <span
                    className={`${styles.bar} ${menuOpen ? styles.bar1Open : ""}`}
                />
                <span
                    className={`${styles.bar} ${menuOpen ? styles.bar2Open : ""}`}
                />
                <span
                    className={`${styles.bar} ${menuOpen ? styles.bar3Open : ""}`}
                />
            </button>

            {menuOpen && (
                <nav className={styles.mobileNav}>
                    {NAV_LINKS.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            end
                            className={({ isActive }) =>
                                `${styles.mobileNavItem} ${isActive ? styles.mobileNavItemActive : ""}`
                            }
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </nav>
            )}
        </div>
    );
}
