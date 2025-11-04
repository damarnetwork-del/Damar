import React, { useState } from 'react';
import LoginIcon from './icons/LoginIcon';
import UserPlusIcon from './icons/UserPlusIcon';

interface LoginPageProps {
    onLogin: (username: string, password: string) => boolean;
    onRegister: (username: string, password: string) => { success: boolean, message: string };
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onRegister }) => {
    const [isRegister, setIsRegister] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!username.trim() || !password.trim()) {
            setError('Username dan password tidak boleh kosong.');
            return;
        }

        if (isRegister) {
            if (password !== confirmPassword) {
                setError('Password tidak cocok.');
                return;
            }
            if (password.length < 4) {
                setError('Password minimal 4 karakter.');
                return;
            }
            const result = onRegister(username, password);
            if (!result.success) {
                setError(result.message);
            }
        } else {
            const success = onLogin(username, password);
            if (!success) {
                setError('Username atau password salah.');
            }
        }
    };
    
    const toggleMode = () => {
        setIsRegister(!isRegister);
        setError('');
        setUsername('');
        setPassword('');
        setConfirmPassword('');
    }

    const inputClasses = "mt-1 block w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm";

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
            <div className="max-w-md w-full mx-auto">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-extrabold tracking-tight text-indigo-700">Sirekap DGN</h1>
                    <p className="text-gray-500 mt-2">Selamat datang kembali!</p>
                </div>
                <div className="bg-white p-8 rounded-xl shadow-lg border border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">{isRegister ? 'Buat Akun Baru' : 'Masuk ke Akun Anda'}</h2>
                    
                    {error && (
                        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-6" role="alert">
                            <span className="block sm:inline">{error}</span>
                        </div>
                    )}
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-gray-600">Username</label>
                            <input
                                type="text"
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className={inputClasses}
                                placeholder="cth: admin"
                                required
                                autoFocus
                            />
                        </div>
                        <div>
                            <label htmlFor="password"ria-label="Password" className="block text-sm font-medium text-gray-600">Password</label>
                            <input
                                type="password"
                                id="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className={inputClasses}
                                placeholder="••••••••"
                                required
                            />
                        </div>
                        {isRegister && (
                            <div>
                                <label htmlFor="confirmPassword"ria-label="Konfirmasi Password" className="block text-sm font-medium text-gray-600">Konfirmasi Password</label>
                                <input
                                    type="password"
                                    id="confirmPassword"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className={inputClasses}
                                    placeholder="••••••••"
                                    required
                                />
                            </div>
                        )}
                        <button type="submit" className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-indigo-600 to-blue-500 text-white font-bold py-3 px-4 rounded-lg hover:from-indigo-700 hover:to-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                            {isRegister ? <UserPlusIcon /> : <LoginIcon />}
                            <span>{isRegister ? 'Daftar' : 'Masuk'}</span>
                        </button>
                    </form>
                    <div className="text-center mt-6">
                        <button onClick={toggleMode} className="text-sm font-medium text-indigo-600 hover:text-indigo-500 hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 rounded">
                            {isRegister ? 'Sudah punya akun? Masuk' : 'Belum punya akun? Buat akun baru'}
                        </button>
                    </div>
                </div>
            </div>
            <footer className="text-center py-8 mt-8">
                <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} Sirekap Damar Global Network.</p>
            </footer>
        </div>
    );
};

export default LoginPage;
