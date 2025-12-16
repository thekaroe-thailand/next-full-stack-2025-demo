'use client';

import { useState } from 'react';

export default function Input() {
    const [name, setName] = useState('');

    return (
        <div>
            <input type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="border border-gray-300 rounded"
            />
            <p>Hello {name}</p>
        </div>
    );
}