
import { useState } from "react";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";

function getSavedUser() {
    try {
        const savedUser = localStorage.getItem("classsync_user");
        return savedUser ? JSON.parse(savedUser) : null;
    } catch {
        return null;
    }
}

function App() {
    const [user, setUser] = useState(getSavedUser);
    const [token, setToken] = useState(
        () => localStorage.getItem("classsync_token")
    );

    const handleLogin = (loggedInUser) => {
        setUser(loggedInUser);
        setToken(localStorage.getItem("classsync_token"));
    };

    const handleLogout = () => {
        localStorage.removeItem("classsync_token");
        localStorage.removeItem("classsync_user");

        setUser(null);
        setToken(null);
    };

    if (!user || !token) {
        return <Login onLogin={handleLogin} />;
    }

    if (user.role === "admin") {
        return (
            <AdminDashboard
                user={user}
                onLogout={handleLogout}
            />
        );
    }

    if (user.role === "instructor") {
        return (
            <InstructorDashboard
                user={user}
                onLogout={handleLogout}
            />
        );
    }

    return <Login onLogin={handleLogin} />;
}

export default App;
