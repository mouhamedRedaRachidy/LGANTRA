import * as React from 'react';

export type Appearance = 'light' | 'dark' | 'system';

const THEME_STORAGE_KEY = 'theme';

export function getInitialAppearance(): Appearance {
    if (typeof window === 'undefined') return 'system';
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark' || stored === 'system') {
        return stored;
    }
    return 'system';
}

function applyTheme(appearance: Appearance) {
    const root = document.documentElement;
    root.classList.remove('dark');
    root.classList.remove('light');

    if (appearance === 'system') {
        if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
            root.classList.add('dark');
        }
    } else {
        root.classList.add(appearance);
    }
}

const ThemeContext = React.createContext<{
    appearance: Appearance;
    setAppearance: (appearance: Appearance) => void;
} | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [appearance, setAppearanceState] = React.useState<Appearance>(
        getInitialAppearance,
    );

    React.useEffect(() => {
        applyTheme(appearance);
    }, [appearance]);

    const setAppearance = React.useCallback((next: Appearance) => {
        setAppearanceState(next);
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
    }, []);

    return (
        <ThemeContext.Provider value={{ appearance, setAppearance }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = React.useContext(ThemeContext);
    if (context === null) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
