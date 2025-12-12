"use client";
import { useState } from "react";
import AuthModal from "./AuthModal";

export default function Header() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <header className="flex justify-between p-4 bg-gray-100">
            <h1 className="text-xl font-bold">My App</h1>
            <button
                onClick={() => setIsModalOpen(true)}
                className="bg-blue-500 text-white px-4 py-2 rounded"
            >
                Вход / Регистрация
            </button>

            {isModalOpen && (
                <AuthModal closeModal={() => setIsModalOpen(false)} />
            )}
        </header>
    );
}