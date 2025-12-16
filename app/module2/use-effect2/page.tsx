'use client';

import { useEffect, useState } from "react";

export default function UseEffect2() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log('UseEffect2');
    }, []);

    useEffect(() => {
        console.log('UseEffect2 count = ' + count);
    }, [count]);

    return (
        <>
            <h1>UseEffect2</h1>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </>
    );
}
