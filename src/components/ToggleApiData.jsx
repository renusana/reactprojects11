// Miniprojects3 : Toggle API Data

import React, { useState } from "react";

function ToggleApiData() {
    const [users, setUsers] = useState([]);
    const [show, setShow] = useState(false);

    const handleToggle = async () => {
        // If showing → hide
        if (show) {
            setShow(false);
            return;
        }

        // If not showing → fetch & show
        if (users.length === 0) {
            const response = await fetch("https://jsonplaceholder.typicode.com/users");
            const data = await response.json();
            setUsers(data);
        }

        setShow(true);
    };

    return (
        <div style={{ padding: "20px" }}>
            <h2>Toggle API Data</h2>

            <button
                onClick={handleToggle}
                style={{
                    padding: "10px 20px",
                    background: "purple",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                    marginBottom: "15px",
                }}
            >
                {show ? "Hide Data" : "Show Data"}
            </button>

            {show && (
                <ul style={{ lineHeight: "1.8", background: "plum" }}>
                    {users.map((user) => (
                        <li key={user.id}>
                            <b>{user.name}</b> — {user.email}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ToggleApiData;
