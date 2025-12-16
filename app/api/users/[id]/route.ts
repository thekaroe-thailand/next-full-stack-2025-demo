import { NextResponse } from "next/server";

let users = [
    { id: 1, name: "John" },
    { id: 2, name: "Mary" }
];

// GET /api/users/1
export async function GET(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    const user = users.find((u) => u.id === Number(id));
    return NextResponse.json(user || {}, { status: user ? 200 : 404 });
}

// PUT /api/users/1
export async function PUT(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const body = await req.json();
    const { id } = await params;
    const index = users.findIndex((u) => u.id === Number(id));

    if (index === -1) return NextResponse.json({}, { status: 404 });

    users[index].name = body.name;

    return NextResponse.json(users[index]);
}

// DELETE /api/users/1
export async function DELETE(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    users = users.filter((u) => u.id !== Number(id));
    return NextResponse.json({ success: true });
}
