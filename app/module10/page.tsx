"use client"

import React, { useState, useEffect } from 'react'

export default function UserCrud() {
    const [users, setUsers] = useState<any[]>([])
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [editId, setEditId] = useState<number | null>(null)

    // For searching specific ID
    const [searchId, setSearchId] = useState('')
    const [searchedUser, setSearchedUser] = useState<any>(null)

    // 1. GET /api/crud/user
    const fetchUsers = async () => {
        try {
            const res = await fetch('/api/crud/user')
            if (!res.ok) throw new Error('Failed to fetch')
            const data = await res.json()
            setUsers(data)
        } catch (error) {
            console.error(error)
            alert('Error fetching users')
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    // 2. POST /api/crud/user OR 4. PUT /api/crud/user/:id
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            if (editId) {
                // Update
                const res = await fetch(`/api/crud/user/${editId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email })
                })
                if (!res.ok) throw new Error('Failed to update')
                setEditId(null)
            } else {
                // Create
                const res = await fetch('/api/crud/user', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name, email })
                })
                if (!res.ok) throw new Error('Failed to create')
            }
            setName('')
            setEmail('')
            fetchUsers()
        } catch (error) {
            console.error(error)
            alert('Error saving user')
        }
    }

    // 5. DELETE /api/crud/user/:id
    const handleDelete = async (id: number) => {
        if (!confirm('Delete this user?')) return
        try {
            const res = await fetch(`/api/crud/user/${id}`, { method: 'DELETE' })
            if (!res.ok) throw new Error('Failed to delete')
            fetchUsers()
        } catch (error) {
            console.error(error)
            alert('Error deleting user')
        }
    }

    const handleEdit = (user: any) => {
        setEditId(user.id)
        setName(user.name)
        setEmail(user.email)
    }

    // 3. GET /api/crud/user/:id
    const handleSearch = async () => {
        if (!searchId) return
        try {
            const res = await fetch(`/api/crud/user/${searchId}`)
            if (res.ok) {
                const data = await res.json()
                setSearchedUser(data)
            } else {
                alert('User not found')
                setSearchedUser(null)
            }
        } catch (error) {
            console.log(error)
            alert('Error searching user')
        }
    }

    return (
        <div className="p-10 max-w-2xl mx-auto">
            <h1 className="text-2xl font-bold mb-6">User CRUD Management</h1>

            {/* Create / Edit Form */}
            <div className="bg-gray-100 p-6 rounded-lg mb-8 shadow-sm">
                <h2 className="text-lg font-semibold mb-4">{editId ? `Edit User #${editId}` : 'Create New User'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                        <input
                            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="John Doe"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                        <input
                            className="w-full border p-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="john@example.com"
                            type="email"
                            required
                        />
                    </div>
                    <div className="flex gap-2">
                        <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded transition-colors">
                            {editId ? 'Update User' : 'Create User'}
                        </button>
                        {editId && (
                            <button
                                type="button"
                                onClick={() => {
                                    setEditId(null);
                                    setName('');
                                    setEmail('')
                                }}
                                className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded transition-colors">
                                Cancel
                            </button>
                        )}
                    </div>
                </form>
            </div>

            {/* List Users */}
            <div className="mb-8">
                <h2 className="text-lg font-semibold mb-4">All Users</h2>
                <div className="space-y-2">
                    {users.length === 0 && <p className="text-gray-500">No users found.</p>}
                    {users.map(user => (
                        <div key={user.id} className="flex justify-between items-center bg-white border p-3 rounded hover:shadow-sm transition-shadow">
                            <div>
                                <div className="font-bold text-gray-800">
                                    {user.name}
                                    <span className="text-xs text-gray-400 font-normal">
                                        #{user.id}
                                    </span>
                                </div>
                                <div className="text-sm text-gray-600">
                                    {user.email}
                                </div>
                                <div>
                                    ระดับ:
                                    {user.userGroup?.name}
                                </div>
                            </div>
                            <div className="space-x-2">
                                <button
                                    onClick={() => handleEdit(user)}
                                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm transition-colors">
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(user.id)}
                                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors">
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Search Single User */}
            <div className="border-t pt-6">
                <h2 className="text-lg font-semibold mb-4">Test GET /api/crud/user/:id</h2>
                <div className="flex gap-2 mb-4">
                    <input
                        className="border p-2 rounded w-40"
                        placeholder="Enter User ID"
                        value={searchId}
                        onChange={e => setSearchId(e.target.value)}
                    />
                    <button
                        onClick={handleSearch}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded transition-colors">
                        Search
                    </button>
                </div>
                {searchedUser && (
                    <div className="bg-green-50 border border-green-200 p-4 rounded text-green-900">
                        <p><strong>ID:</strong> {searchedUser.id}</p>
                        <p><strong>Name:</strong> {searchedUser.name}</p>
                        <p><strong>Email:</strong> {searchedUser.email}</p>
                        <pre className="text-xs mt-2 text-green-800/70">{JSON.stringify(searchedUser, null, 2)}</pre>
                    </div>
                )}
            </div>
        </div>
    )
}
