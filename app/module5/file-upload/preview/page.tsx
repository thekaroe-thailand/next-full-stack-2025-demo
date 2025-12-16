'use client';

import Image from "next/image";

export default function PreviewPage() {
    return (
        <div>
            <h1>Preview</h1>
            <Image src="https://res.cloudinary.com/dlitizyri/image/upload/v1765338220/next-full-stack-demo/1765338218694.jpg.jpg"
                alt=""
                width={500}
                height={500}
            />
        </div>
    )
}