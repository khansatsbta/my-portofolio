import React, { useState, useEffect, useCallback, useRef } from 'react';
import { TbX, TbRefresh, TbLock, TbRotateClockwise } from 'react-icons/tb';
import { trapFocus } from '../utils/focusTrap';

const SOURCE_LABELS = {
    cv: 'CV / Resume',
    linkedin: 'LinkedIn',
    github: 'GitHub / GitLab',
    referral: 'Friend / Referral',
    other: 'Other',
};

const SurveyStatsModal = () => {
    const [isOpen, setIsOpen] = useState(() => {
        if (typeof window === 'undefined') return false;
        return new URLSearchParams(window.location.search).has('stats');
    });
    const [accessKey, setAccessKey] = useState(() => {
        if (typeof window === 'undefined') return '';
        return new URLSearchParams(window.location.search).get('stats') || '';
    });
    const [keyInput, setKeyInput] = useState('');
    const [requiresKey, setRequiresKey] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [stats, setStats] = useState(null);
    const dialogRef = useRef(null);

    const handleClose = useCallback(() => {
        const url = new URL(window.location.href);
        url.searchParams.delete('stats');
        window.history.replaceState({}, '', url.toString());
        setIsOpen(false);
    }, []);

    const fetchStats = useCallback(async (keyToUse) => {
        setLoading(true);
        setError('');
        try {
            const query = keyToUse ? `?key=${encodeURIComponent(keyToUse)}` : '';
            const res = await fetch(`/api/survey${query}`);
            const data = await res.json();

            if (res.status === 401) {
                setRequiresKey(true);
                setError(data.error || 'Access key required.');
                setLoading(false);
                return;
            }

            if (!res.ok) {
                throw new Error(data.error || 'Failed to load stats.');
            }

            setRequiresKey(false);
            setStats(data);
        } catch (err) {
            setError(err.message || 'Could not load survey stats.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        if (!isOpen) return undefined;
        const timer = setTimeout(() => {
            fetchStats(accessKey);
        }, 0);
        return () => clearTimeout(timer);
    }, [isOpen, accessKey, fetchStats]);

    useEffect(() => {
        if (!isOpen) return undefined;
        document.body.style.overflow = 'hidden';
        const release = trapFocus(dialogRef.current, handleClose);
        return () => {
            release();
            document.body.style.overflow = '';
        };
    }, [isOpen, handleClose]);

    if (!isOpen) return null;

    const handleResetMySurvey = () => {
        try {
            localStorage.removeItem('khansa_portfolio_survey_v1');
        } catch {
            // Storage may be unavailable in restricted contexts.
        }
        const url = new URL(window.location.href);
        url.searchParams.delete('stats');
        window.location.href = url.toString();
    };

    const handleUnlock = (e) => {
        e.preventDefault();
        setAccessKey(keyInput);
        fetchStats(keyInput);
    };

    const counts = stats?.counts || { cv: 0, linkedin: 0, github: 0, referral: 0, other: 0 };
    const total = stats?.total || 0;

    const sortedEntries = Object.entries(SOURCE_LABELS)
        .map(([id, label]) => ({
            id,
            label,
            count: counts[id] || 0,
            pct: total > 0 ? Math.round(((counts[id] || 0) / total) * 100) : 0,
        }))
        .sort((a, b) => b.count - a.count);

    const topSource = total > 0 ? sortedEntries[0] : null;

    return (
        <div className="modal-backdrop" onClick={handleClose}>
            <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="survey-stats-title"
                className="modal-panel"
                style={{ maxWidth: '680px' }}
                onClick={(e) => e.stopPropagation()}
            >
                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: '1rem',
                        marginBottom: '1.5rem',
                    }}
                >
                    <h2
                        id="survey-stats-title"
                        style={{ fontSize: 'clamp(1.75rem, 4vw, 2.2rem)', fontWeight: 900, lineHeight: 1.1 }}
                    >
                        viewer{' '}
                        <span className="serif-text" style={{ fontWeight: 600 }}>
                            statistics.
                        </span>
                    </h2>

                    <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0 }}>
                        <button
                            type="button"
                            onClick={() => fetchStats(accessKey)}
                            className="modal-icon-btn"
                            aria-label="Refresh viewer statistics"
                        >
                            <TbRefresh size={18} aria-hidden="true" />
                        </button>
                        <button
                            type="button"
                            onClick={handleClose}
                            className="modal-icon-btn"
                            aria-label="Close viewer statistics"
                        >
                            <TbX size={18} aria-hidden="true" />
                        </button>
                    </div>
                </div>

                {requiresKey ? (
                    <form onSubmit={handleUnlock} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <label
                            htmlFor="survey-stats-key"
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700 }}
                        >
                            <TbLock size={18} aria-hidden="true" />
                            <span>Stats access key (SURVEY_STATS_KEY)</span>
                        </label>
                        <input
                            id="survey-stats-key"
                            type="password"
                            autoComplete="current-password"
                            value={keyInput}
                            onChange={(e) => setKeyInput(e.target.value)}
                            placeholder="Enter access key"
                            className="form-input"
                        />
                        {error && (
                            <p role="alert" style={{ color: 'var(--error-text)', fontSize: '0.9rem', fontWeight: 600 }}>
                                {error}
                            </p>
                        )}
                        <button type="submit" className="btn-primary">
                            Unlock stats
                        </button>
                    </form>
                ) : loading ? (
                    <p
                        role="status"
                        style={{ padding: '2rem 0', color: 'var(--text-secondary)', fontWeight: 600 }}
                    >
                        Loading viewer statistics from Upstash Redis...
                    </p>
                ) : error ? (
                    <div
                        role="alert"
                        style={{
                            padding: '1.25rem',
                            borderRadius: 'var(--radius-input)',
                            backgroundColor: 'var(--error-bg)',
                            border: '1px solid var(--error-border)',
                            color: 'var(--error-text)',
                        }}
                    >
                        <strong>Could not load stats:</strong> {error}
                    </div>
                ) : (
                    stats && (
                        <>
                            <div
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                                    gap: '1rem',
                                    marginBottom: '2rem',
                                }}
                            >
                                <div
                                    style={{
                                        padding: '1.25rem',
                                        borderRadius: 'var(--radius-input)',
                                        backgroundColor: 'var(--text-primary)',
                                        color: 'var(--bg-color)',
                                    }}
                                >
                                    <div style={{ fontSize: '0.85rem', fontWeight: 600, opacity: 0.85 }}>
                                        Total responses
                                    </div>
                                    <div
                                        style={{
                                            fontSize: '2.5rem',
                                            fontWeight: 900,
                                            lineHeight: 1.1,
                                            marginTop: '0.25rem',
                                        }}
                                    >
                                        {total}
                                    </div>
                                </div>

                                <div
                                    style={{
                                        padding: '1.25rem',
                                        borderRadius: 'var(--radius-input)',
                                        backgroundColor: 'var(--bg-color)',
                                        border: '1px solid var(--border-subtle)',
                                    }}
                                >
                                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                                        Top source
                                    </div>
                                    <div style={{ fontSize: '1.3rem', fontWeight: 800, marginTop: '0.45rem' }}>
                                        {topSource ? `${topSource.label} (${topSource.pct}%)` : 'No responses yet'}
                                    </div>
                                </div>
                            </div>

                            <h3 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '0.85rem' }}>
                                Channel breakdown
                            </h3>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                                {sortedEntries.map((item) => (
                                    <div
                                        key={item.id}
                                        style={{
                                            padding: '0.9rem 1.1rem',
                                            borderRadius: 'var(--radius-input)',
                                            backgroundColor: 'var(--bg-color)',
                                            border: '1px solid var(--border-subtle)',
                                        }}
                                    >
                                        <div
                                            style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                gap: '1rem',
                                                fontWeight: 700,
                                                marginBottom: '0.45rem',
                                            }}
                                        >
                                            <span>{item.label}</span>
                                            <span>
                                                {item.count} ({item.pct}%)
                                            </span>
                                        </div>
                                        <div
                                            style={{
                                                width: '100%',
                                                height: '8px',
                                                borderRadius: 'var(--radius-chip)',
                                                backgroundColor: 'var(--border-subtle)',
                                                overflow: 'hidden',
                                            }}
                                        >
                                            <div
                                                style={{
                                                    width: `${item.pct}%`,
                                                    height: '100%',
                                                    backgroundColor: 'var(--accent-color)',
                                                    borderRadius: 'var(--radius-chip)',
                                                    transition: 'width 0.35s ease',
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <h3 style={{ fontSize: '1rem', fontWeight: 800, marginBottom: '0.85rem' }}>
                                Recent visitors ({stats.recent?.length || 0})
                            </h3>

                            {stats.recent && stats.recent.length > 0 ? (
                                <div
                                    style={{
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '0.5rem',
                                        maxHeight: '240px',
                                        overflowY: 'auto',
                                        marginBottom: '1.5rem',
                                    }}
                                >
                                    {stats.recent.map((entry, idx) => (
                                        <div
                                            key={entry.id || idx}
                                            style={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                alignItems: 'center',
                                                flexWrap: 'wrap',
                                                gap: '0.5rem',
                                                padding: '0.7rem 1rem',
                                                borderRadius: 'var(--radius-input)',
                                                backgroundColor: 'var(--bg-color)',
                                                border: '1px solid var(--border-subtle)',
                                                fontSize: '0.9rem',
                                            }}
                                        >
                                            <div style={{ minWidth: 0, overflowWrap: 'anywhere' }}>
                                                <span style={{ fontWeight: 800 }}>
                                                    {SOURCE_LABELS[entry.source] || entry.source}
                                                </span>
                                                {entry.otherText && (
                                                    <span style={{ color: 'var(--text-secondary)', marginLeft: '0.4rem' }}>
                                                        : &ldquo;{entry.otherText}&rdquo;
                                                    </span>
                                                )}
                                            </div>
                                            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', flexShrink: 0 }}>
                                                {entry.timestamp
                                                    ? new Date(entry.timestamp).toLocaleString()
                                                    : ''}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem' }}>
                                    No individual responses recorded yet. Submit the visitor check-in to record a visit.
                                </p>
                            )}

                            <div
                                style={{
                                    borderTop: '1px solid var(--border-subtle)',
                                    paddingTop: '1.25rem',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    flexWrap: 'wrap',
                                    gap: '0.75rem',
                                }}
                            >
                                <button
                                    type="button"
                                    onClick={handleResetMySurvey}
                                    className="btn-outline"
                                >
                                    <TbRotateClockwise size={16} aria-hidden="true" />
                                    <span>Test survey popup</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={handleClose}
                                    className="btn-primary"
                                >
                                    Close dashboard
                                </button>
                            </div>
                        </>
                    )
                )}
            </div>
        </div>
    );
};

export default SurveyStatsModal;
