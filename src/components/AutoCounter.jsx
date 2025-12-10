// Day 11 Miniprojects 1: Counter with auto update

import React, { useEffect, useState } from "react";

const AutoCounter = () => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        // Set interval to update counter every 1 second
        const interval = setInterval(() => {
            setCount(prev => prev + 1);
        }, 1000);

        // Cleanup Function
        return () => clearInterval(interval);
    }, []);

    return (
        <div style={{ textAlign: "center", marginTop: "50px" }}>
            <h2>Auto Updating Counter</h2>
            <h1>{count}</h1>
        </div>
    );
}

export default AutoCounter;