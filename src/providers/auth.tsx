import { restoreSession } from "@/lib/functions/auth";
import type { User } from "@/lib/types/user";
import {
    createContext,
    type Dispatch,
    type ReactNode,
    type SetStateAction,
    useContext,
    useEffect,
    useState,
} from "react";

interface AuthContextProps {
    user?: User;
    setUser: Dispatch<SetStateAction<User | undefined>>;
    isLoading: boolean;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export function useAuth(): AuthContextProps {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    return context;
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User>();
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let mounted = true;

        const setup = async () => {
            try {
                const response = await restoreSession();

                if (!mounted) return;

                if (response) {
                    setUser(response);
                } else {
                    setUser(undefined);
                }
            } finally {
                if (mounted) {
                    setIsLoading(false);
                }
            }
        };

        const handleSessionExpired = () => {
            setUser(undefined);
        };

        window.addEventListener(
            "auth:session-expired",
            handleSessionExpired
        );

        setup();

        return () => {
            mounted = false;

            window.removeEventListener(
                "auth:session-expired",
                handleSessionExpired
            );
        };
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user,
                setUser,
                isLoading,
                isAuthenticated: Boolean(user),
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}