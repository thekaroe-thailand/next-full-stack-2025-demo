'use client';

import { useState } from 'react';

export default function Event() {
    const [name, setName] = useState('');

    return (
        <div>
            <input type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border border-gray-300 rounded"
            />
            <button onClick={() => setName('')}>Clear</button>
            <p>Hello {name}</p>
        </div>
    );
}