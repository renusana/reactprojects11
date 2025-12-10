// Miniprojects 2: Search User List

import React, { useEffect, useState } from "react";

const SearchUserList = () => {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    // Fetch users when component loads
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(err => console.log(err));
    }, []);

    // Filtered users based on search input
    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div style={{ width: "400px", margin: "auto", marginTop: "40px" }}>
            <h2 className="text-center">Search User List</h2>

            {/* Search Input */}
            <input
                type="text"
                placeholder="Search by name..."
                className="form-control mb-3"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {/* User List */}
            <ul className="list-group" style={{ backgroundColor: "lightyellow" }}>
                {filteredUsers.length > 0 ? (
                    filteredUsers.map(user => (
                        <li key={user.id} className="list-group-item">
                            {user.name}
                        </li>
                    ))
                ) : (
                    <li className="list-group-item text-center text-muted">
                        No users found
                    </li>
                )}
            </ul>
        </div>
    );
};

export default SearchUserList;