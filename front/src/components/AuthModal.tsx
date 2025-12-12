"use client";
import { useState, useRef, useEffect } from "react";
import axios from "axios";

interface Props {
    closeModal: () => void;
}

export default function AuthModal({ closeModal }: Props) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("CLIENT"); // по умолчанию CLIENT
    const modalRef = useRef<HTMLDivElement>(null);

    // Закрытие по клику вне окна
    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
                closeModal();
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [closeModal]);

    const handleSubmit = async () => {
        try {
            const url = `${process.env.NEXT_PUBLIC_API_URL}/auth/${isLogin ? "login" : "register"}`;
            const data: any = { email, password };
            if (!isLogin) data.role = role;
            const res = await axios.post(url, data);
            console.log(res.data);
            closeModal();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
            <div ref={modalRef} className="bg-white p-6 rounded shadow-md w-96">
                <h2 className="text-lg font-bold mb-4">{isLogin ? "Вход" : "Регистрация"}</h2>

                {!isLogin && (
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="mb-4 p-2 border rounded w-full"
                    >
                        <option value="CLIENT">Заказчик</option>
                        <option value="FREELANCER">Исполнитель</option>
                    </select>
                )}

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mb-2 p-2 border rounded w-full"
                />
                <input
                    type="password"
                    placeholder="Пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="mb-4 p-2 border rounded w-full"
                />

                <button
                    onClick={handleSubmit}
                    className="bg-blue-500 text-white px-4 py-2 rounded w-full"
                >
                    {isLogin ? "Войти" : "Зарегистрироваться"}
                </button>

                <p className="mt-4 text-center text-sm">
                    {isLogin ? "Нет аккаунта?" : "Уже есть аккаунт?"}{" "}
                    <span
                        className="text-blue-500 cursor-pointer"
                        onClick={() => setIsLogin(!isLogin)}
                    >
            {isLogin ? "Регистрация" : "Вход"}
          </span>
                </p>
            </div>
        </div>
    );
}