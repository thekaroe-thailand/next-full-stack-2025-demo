"use server";

import { cookies } from "next/headers";
import { signToken, verifyToken } from "@/lib/auth";

export async function loginAction(username: string, password: string) {
    if (username !== "admin" || password !== "1234") {
        return { success: false, message: "Invalid credentials" };
    }

    const token = signToken({ username });
    const cookieStore = await cookies();

    cookieStore.set("token", token, {
        httpOnly: true,
        secure: true,
        path: "/",
        maxAge: 60 * 60,
    });

    return { success: true };
}

export async function getProfileAction() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) return { loggedIn: false };

    const decoded = verifyToken(token);
    if (!decoded) return { loggedIn: false };

    return { loggedIn: true, user: decoded };
}

export async function logoutAction() {
    const cookieStore = await cookies();
    cookieStore.delete("token");

    return { logout: true };
}
