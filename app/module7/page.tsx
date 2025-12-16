"use client";

import { useState } from "react";

export default function Module7Page() {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");
    const [updateName, setUpdateName] = useState("");
    const [id, setId] = useState("");
    const [oneUser, setOneUser] = useState(null);

    // GET all
    const load = async () => {
        const res = await fetch("/api/users");
        setUsers(await res.json());
    };

    // GET one
    const loadOne = async () => {
        if (!id) return alert("กรุณากรอก ID ก่อน");
        const res = await fetch(`/api/users/${id}`);
        const data = await res.json();
        setOneUser(data);
    };

    // POST
    const add = async () => {
        await fetch("/api/users", {
            method: "POST",
            body: JSON.stringify({ name }),
            headers: { "Content-Type": "application/json" },
        });
        load();
    };

    // PUT
    const update = async () => {
        await fetch(`/api/users/${id}`, {
            method: "PUT",
            body: JSON.stringify({ name: updateName }),
            headers: { "Content-Type": "application/json" },
        });
        load();
    };

    // DELETE
    const remove = async () => {
        await fetch(`/api/users/${id}`, {
            method: "DELETE",
        });
        load();
    };

    return (
        <div style={{ padding: 30 }}>
            <h1>Module 7 - API CRUD Test</h1>

            <button onClick={load} className="px-4 py-2 bg-blue-500 text-white">Load Users</button>

            <pre>{JSON.stringify(users, null, 2)}</pre>

            <hr />

            <h3>Load One User</h3>
            <input
                placeholder="id"
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="px-4 py-2 border border-gray-400 rounded mr-2"
            />
            <button onClick={loadOne} className="px-4 py-2 bg-blue-500 text-white">Load One</button>

            <pre>{oneUser ? JSON.stringify(oneUser, null, 2) : ""}</pre>

            <hr />

            <h3>Add User</h3>
            <input
                placeholder="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-4 py-2 border border-gray-400 rounded mr-2"
            />
            <button onClick={add} className="px-4 py-2 bg-blue-500 text-white">Add</button>

            <hr />

            <h3>Update User</h3>
            <input
                placeholder="id"
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="px-4 py-2 border border-gray-400 rounded mr-2"
            />
            <input
                placeholder="new name"
                value={updateName}
                onChange={(e) => setUpdateName(e.target.value)}
                className="px-4 py-2 border border-gray-400 rounded mr-2"
            />
            <button onClick={update} className="px-4 py-2 bg-blue-500 text-white">Update</button>

            <hr />

            <h3>Delete User</h3>
            <input
                placeholder="id"
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="px-4 py-2 border border-gray-400 rounded mr-2"
            />
            <button onClick={remove} className="px-4 py-2 bg-blue-500 text-white">Delete</button>
        </div>
    );
}
