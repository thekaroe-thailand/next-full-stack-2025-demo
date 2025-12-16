## step 1 run project
cd my-app
npm run dev

## step 2 open project in browser
http://localhost:3000

## step 3 stop project
Ctrl + C

## step 4 edit code in file app/page.tsx
export default function Home() {
  return (
    <h1>hello world</h1>
  );
}

## step 5 variable
create file app/module2/variable/page.tsx
add code

export default function Variable() {
    const name = "John";
    let age = 30;

    return (
        <h1>Variable name = {name} age = {age}</h1>
    );
}

## step 5 useState
create file app/module2/use-state/page.tsx
add code

'use client'

import { useState } from "react";

export default function UseState() {
    const [count, setCount] = useState(0);

    return (
        <>
            <h1>UseState count = {count}</h1>
            <button onClick={() => setCount(count + 1)}>Increment</button>
        </>
    );
}


