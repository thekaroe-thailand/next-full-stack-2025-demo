"use client";

import { useState } from "react";
import { loginAction, getProfileAction, logoutAction } from "@/app/actions/auth";

export default function Home() {
    const [profile, setProfile] = useState<any>(null);

    const login = async () => {
        await loginAction("admin", "1234");
        const data = await getProfileAction();
        setProfile(data);
    };

    const logout = async () => {
        await logoutAction();
        setProfile(null);
    };

    return (
        <div className="p-6">
            <div className="flex gap-4">
                <button onClick={login} className="px-4 py-2 bg-blue-500 text-white">Login</button>
                <button onClick={logout} className="px-4 py-2 bg-blue-500 text-white">Logout</button>
            </div>
            {profile && (
                <div>
                    <p>Logged in as {profile.user.username}</p>
                </div>
            )}
            <pre className="mt-4 bg-gray-300 p-4 text-xl rounded-xl">{JSON.stringify(profile, null, 2)}</pre>
        </div>
    );
}
