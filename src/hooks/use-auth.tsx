import * as React from 'react';

export type StaffRole =
    | 'sourcing'
    | 'operations'
    | 'operations_manager'
    | 'hub'
    | 'dispatch'
    | 'transparency';

export interface StaffUser {
    name: string;
    email: string;
    roles: StaffRole[];
}

const AuthContext = React.createContext<{
    user: StaffUser | null;
    signIn: (email: string) => void;
    signOut: () => void;
} | null>(null);

const AUTH_STORAGE_KEY = 'staff-session';

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = React.useState<StaffUser | null>(() => {
        if (typeof window === 'undefined') return null;
        const stored = window.sessionStorage.getItem(AUTH_STORAGE_KEY);
        if (stored) {
            try {
                return JSON.parse(stored) as StaffUser;
            } catch {
                return null;
            }
        }
        return null;
    });

    const signIn = React.useCallback((email: string) => {
        const nextUser: StaffUser = {
            name: 'Demo Operator',
            email,
            roles: [
                'sourcing',
                'operations',
                'operations_manager',
                'hub',
                'dispatch',
                'transparency',
            ],
        };
        setUser(nextUser);
        window.sessionStorage.setItem(
            AUTH_STORAGE_KEY,
            JSON.stringify(nextUser),
        );
    }, []);

    const signOut = React.useCallback(() => {
        setUser(null);
        window.sessionStorage.removeItem(AUTH_STORAGE_KEY);
    }, []);

    return (
        <AuthContext.Provider value={{ user, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = React.useContext(AuthContext);
    if (context === null) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

export function hasRole(user: StaffUser | null, role: StaffRole): boolean {
    return user?.roles.includes(role) ?? false;
}
