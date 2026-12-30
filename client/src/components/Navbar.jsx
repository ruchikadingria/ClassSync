function Navbar({ user, onLogout }) {
    return (
        <header className="topbar">
            <div className="brand">
                <div className="brand-mark small">CS</div>
                <div>
                    <h2>ClassSync</h2>
                    <span>Lecture Management</span>
                </div>
            </div>

            <div className="profile-area">
                <div className="profile-details">
                    <strong>{user.name}</strong>
                    <span>{user.role}</span>
                </div>

                <button className="secondary-button" onClick={onLogout}>
                    Logout
                </button>
            </div>
        </header>
    );
}

export default Navbar;
