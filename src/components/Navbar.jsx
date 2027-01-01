import React, { useEffect, useRef, useState } from 'react';
import { TbMenu2, TbMoon, TbSun, TbX } from 'react-icons/tb';
import { trapFocus } from '../utils/focusTrap';

const NAV_ITEMS = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Education', 'Contact'];

const Navbar = ({ theme, onToggleTheme }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const drawerRef = useRef(null);

    useEffect(() => {
        if (!menuOpen) return undefined;
        document.body.style.overflow = 'hidden';
        const release = trapFocus(drawerRef.current, () => setMenuOpen(false));
        return () => {
            release();
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    const isDark = theme === 'dark';

    return (
        <>
            <header className="site-header">
                <nav aria-label="Primary navigation" className="site-nav">
                    <a href="#home" className="nav-brand" aria-label="Khansa Tsabita home">
                        K<span style={{ color: 'var(--accent-text)' }}>.</span>
                    </a>

                    <ul className="nav-desktop-list">
                        {NAV_ITEMS.map((item) => (
                            <li key={item}>
                                <a href={`#${item.toLowerCase()}`} className="nav-link">
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="nav-actions">
                        <button
                            type="button"
                            onClick={onToggleTheme}
                            className="nav-icon-btn"
                            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                            aria-pressed={isDark}
                        >
                            {isDark ? <TbSun size={18} aria-hidden="true" /> : <TbMoon size={18} aria-hidden="true" />}
                            <span>{isDark ? 'Light' : 'Dark'}</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setMenuOpen(true)}
                            className="nav-icon-btn nav-mobile-toggle"
                            aria-label="Open navigation menu"
                            aria-expanded={menuOpen}
                            aria-controls="mobile-nav-drawer"
                        >
                            <TbMenu2 size={20} aria-hidden="true" />
                            <span>Menu</span>
                        </button>
                    </div>
                </nav>
            </header>

            {menuOpen && (
                <div
                    className="nav-drawer-backdrop"
                    onClick={() => setMenuOpen(false)}
                >
                    <div
                        ref={drawerRef}
                        id="mobile-nav-drawer"
                        role="dialog"
                        aria-modal="true"
                        aria-label="Site navigation"
                        className="nav-drawer-panel"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                paddingBottom: '0.75rem',
                                borderBottom: '1px solid var(--border-subtle)',
                                marginBottom: '0.5rem',
                            }}
                        >
                            <span style={{ fontWeight: 800, fontSize: '1.1rem' }}>Navigation</span>
                            <button
                                type="button"
                                onClick={() => setMenuOpen(false)}
                                className="modal-icon-btn"
                                aria-label="Close navigation menu"
                            >
                                <TbX size={20} aria-hidden="true" />
                            </button>
                        </div>

                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                            {NAV_ITEMS.map((item) => (
                                <li key={item}>
                                    <a
                                        href={`#${item.toLowerCase()}`}
                                        className="nav-link"
                                        style={{ width: '100%', fontSize: '1.1rem' }}
                                        onClick={() => setMenuOpen(false)}
                                    >
                                        {item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
