'use client';

import { useState } from 'react';
import axios from 'axios';

export default function RegisterPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('CLIENT');

    const handleRegister = async () => {
        try {
            const res = await axios.post('http://host.docker.internal:8000/auth/register', { email, password, role });
            console.log(res.data);
            alert('Registration successful');
        } catch (err) {
            console.error(err);
            alert('Registration failed');
        }
    };

    return (
        <div>
            <h1>Register</h1>
            <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
            <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            <select value={role} onChange={e => setRole(e.target.value)}>
                <option value="CLIENT">Client</option>
                <option value="FREELANCER">Freelancer</option>
                <option value="ADMIN">Admin</option>
            </select>
            <button onClick={handleRegister}>Register</button>
        </div>
    );
}