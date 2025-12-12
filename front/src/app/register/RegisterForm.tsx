'use client';

import { useState } from 'react';
import axios from 'axios';

export const RegisterForm = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('CLIENT'); // по умолчанию заказчик

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await axios.post('/auth/register', { email, password, role });
            console.log(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border p-2 rounded"
                required
            />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border p-2 rounded"
                required
            />
            <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="border p-2 rounded"
            >
                <option value="CLIENT">Заказчик</option>
                <option value="FREELANCER">Исполнитель</option>
            </select>
            <button type="submit" className="bg-blue-500 text-white p-2 rounded">
                Зарегистрироваться
            </button>
        </form>
    );
};