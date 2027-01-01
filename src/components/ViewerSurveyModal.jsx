import React, { useState, useEffect, useRef } from 'react';
import { TbArrowUpRight, TbCheck } from 'react-icons/tb';
import { trapFocus } from '../utils/focusTrap';

const STORAGE_KEY = 'khansa_portfolio_survey_v1';

const SURVEY_OPTIONS = [
    {
        id: 'cv',
        label: 'CV / Resume',
        hint: 'Job application or PDF resume',
    },
    {
        id: 'linkedin',
        label: 'LinkedIn',
        hint: 'Profile, post, or direct message',
    },
    {
        id: 'github',
        label: 'GitHub / GitLab',
        hint: 'Repositories or code profile',
    },
    {
        id: 'referral',
        label: 'Friend / Referral',
        hint: 'Shared by a colleague or recruiter',
    },
    {
        id: 'other',
        label: 'Other',
        hint: 'Search engine, article, or elsewhere',
    },
];

const ViewerSurveyModal = () => {
    const [isOpen, setIsOpen] = useState(() => {
        if (typeof window === 'undefined') return false;
        const params = new URLSearchParams(window.location.search);
        if (params.has('stats')) return false;
        try {
            return !localStorage.getItem(STORAGE_KEY);
        } catch {
            return true;
        }
    });
    const [selected, setSelected] = useState('');
    const [otherText, setOtherText] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const dialogRef = useRef(null);

    useEffect(() => {
        if (!isOpen) return undefined;
        document.body.style.overflow = 'hidden';
        const release = trapFocus(dialogRef.current, null);
        return () => {
            release();
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selected) {
            setError('Please select one option to continue.');
            return;
        }
        if (selected === 'other' && !otherText.trim()) {
            setError('Please share where you found this link.');
            return;
        }

        setError('');
        setSubmitting(true);

        const payload = {
            source: selected,
            otherText: selected === 'other' ? otherText.trim() : '',
            referrer: document.referrer || '',
        };

        try {
            await fetch('/api/survey', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
        } catch {
            // Unlock portfolio even if network request fails.
        }

        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({
                    ...payload,
                    submittedAt: new Date().toISOString(),
                })
            );
        } catch {
            // Ignore storage quota errors.
        }

        setSubmitting(false);
        setIsOpen(false);
    };

    return (
        <div className="modal-backdrop">
            <form
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="viewer-survey-title"
                onSubmit={handleSubmit}
                className="modal-panel"
                style={{ maxWidth: '540px' }}
            >
                <h2
                    id="viewer-survey-title"
                    style={{
                        fontSize: 'clamp(1.75rem, 4vw, 2.35rem)',
                        fontWeight: 900,
                        lineHeight: 1.05,
                        marginBottom: '0.6rem',
                    }}
                >
                    where do you{' '}
                    <span className="serif-text" style={{ fontWeight: 600 }}>
                        know me
                    </span>{' '}
                    from?
                </h2>

                <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '1.25rem' }}>
                    Before exploring my portfolio, let me know how you found this link.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.25rem' }}>
                    {SURVEY_OPTIONS.map((option) => {
                        const isSelected = selected === option.id;
                        return (
                            <button
                                key={option.id}
                                type="button"
                                aria-pressed={isSelected}
                                onClick={() => {
                                    setSelected(option.id);
                                    setError('');
                                }}
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    gap: '1rem',
                                    width: '100%',
                                    minHeight: '56px',
                                    textAlign: 'left',
                                    padding: '0.85rem 1.1rem',
                                    borderRadius: 'var(--radius-input)',
                                    border: isSelected
                                        ? '2px solid var(--border-strong)'
                                        : '1px solid var(--border-subtle)',
                                    backgroundColor: isSelected ? 'var(--accent-color)' : 'var(--bg-color)',
                                    color: isSelected ? 'var(--accent-ink)' : 'var(--text-primary)',
                                    transition: 'background-color 0.2s ease, border-color 0.2s ease',
                                    fontFamily: 'inherit',
                                }}
                            >
                                <div style={{ minWidth: 0 }}>
                                    <div style={{ fontWeight: 800, fontSize: '1rem', lineHeight: 1.25 }}>
                                        {option.label}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: '0.875rem',
                                            color: isSelected ? 'var(--accent-ink)' : 'var(--text-secondary)',
                                            marginTop: '2px',
                                        }}
                                    >
                                        {option.hint}
                                    </div>
                                </div>

                                <span
                                    aria-hidden="true"
                                    style={{
                                        width: '24px',
                                        height: '24px',
                                        borderRadius: '50%',
                                        border: isSelected
                                            ? '2px solid var(--accent-ink)'
                                            : '2px solid var(--text-primary)',
                                        backgroundColor: isSelected ? 'var(--accent-ink)' : 'transparent',
                                        color: '#f8f7f4',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexShrink: 0,
                                    }}
                                >
                                    {isSelected && <TbCheck size={15} />}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {selected === 'other' && (
                    <div style={{ marginBottom: '1.25rem' }}>
                        <label
                            htmlFor="survey-other-input"
                            style={{
                                display: 'block',
                                fontSize: '0.9rem',
                                fontWeight: 700,
                                marginBottom: '0.4rem',
                            }}
                        >
                            Where did you find this link?
                        </label>
                        <input
                            id="survey-other-input"
                            type="text"
                            maxLength={120}
                            value={otherText}
                            onChange={(e) => {
                                setOtherText(e.target.value);
                                setError('');
                            }}
                            placeholder="Google search, Medium, Instagram..."
                            className="form-input"
                        />
                    </div>
                )}

                {error && (
                    <p
                        role="alert"
                        style={{
                            color: 'var(--error-text)',
                            fontSize: '0.9rem',
                            fontWeight: 600,
                            marginBottom: '1rem',
                        }}
                    >
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary"
                    style={{
                        width: '100%',
                        opacity: submitting ? 0.7 : 1,
                    }}
                >
                    <span>{submitting ? 'Entering portfolio...' : 'Continue to portfolio'}</span>
                    <TbArrowUpRight size={20} aria-hidden="true" />
                </button>
            </form>
        </div>
    );
};

export default ViewerSurveyModal;
