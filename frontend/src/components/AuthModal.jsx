import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const AuthModal = ({ isOpen, onClose, onSuccess }) => {
    const { login, register } = useAuth();
    const [isLogin, setIsLogin] = useState(false); // Default to Register since they're new users
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSubmitting(true);

        try {
            if (isLogin) {
                await login(email, password);
            } else {
                if (!name.trim()) {
                    setError('Nama harus diisi');
                    setSubmitting(false);
                    return;
                }
                await register(name, email, password);
            }
            // Auth was successful — trigger the save callback
            onSuccess();
        } catch (err) {
            const message = err.response?.data?.error || 'Terjadi kesalahan. Silakan coba lagi.';
            setError(message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose}>&times;</button>

                <h2>{isLogin ? 'Masuk' : 'Daftar'}</h2>
                <p className="modal-subtitle">
                    {isLogin
                        ? 'Masuk untuk menyimpan undangan Anda'
                        : 'Buat akun untuk menyimpan undangan Anda'}
                </p>

                {error && <div className="auth-error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="form-group">
                            <label>Nama Lengkap</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Masukkan nama Anda"
                                required={!isLogin}
                            />
                        </div>
                    )}
                    <div className="form-group">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="contoh@email.com"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Minimal 6 karakter"
                            required
                            minLength={6}
                        />
                    </div>
                    <button type="submit" className="btn btn-full" disabled={submitting}>
                        {submitting ? 'Memproses...' : (isLogin ? 'Masuk' : 'Daftar')}
                    </button>
                </form>

                <p className="modal-switch">
                    {isLogin ? 'Belum punya akun?' : 'Sudah punya akun?'}
                    <button className="link-btn" onClick={() => { setIsLogin(!isLogin); setError(''); }}>
                        {isLogin ? 'Daftar di sini' : 'Masuk di sini'}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default AuthModal;
