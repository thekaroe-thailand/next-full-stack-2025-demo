'use client';

import { useState } from "react";

export default function ArrayLength() {
    const [listColors, setListColors] = useState(['red', 'green', 'blue']);
    return (
        <div>
            <p>Array length: {listColors.length}</p>
        </div>
    );
}
