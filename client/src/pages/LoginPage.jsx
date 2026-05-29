import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login, register } from '../features/auth/authSlice';

export function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error, status } = useSelector((state) => state.auth);
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({
    name: 'Buyer Demo',
    email: 'buyer@shopedia.test',
    password: 'password123',
    role: 'buyer',
  });

  const submit = async (event) => {
    event.preventDefault();
    const action = mode === 'login' ? login(form) : register(form);
    const result = await dispatch(action);

    if (!result.error) {
      navigate('/');
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <p className="eyebrow">Secure JWT Auth</p>
        <h1>{mode === 'login' ? 'Login marketplace' : 'Register user'}</h1>
        {mode === 'register' ? (
          <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Nama" />
        ) : null}
        <input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email" />
        <input
          value={form.password}
          type="password"
          onChange={(event) => setForm({ ...form, password: event.target.value })}
          placeholder="Password"
        />
        {mode === 'register' ? (
          <select value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>
            <option value="buyer">Buyer</option>
            <option value="seller">Seller</option>
          </select>
        ) : null}
        {error ? <p className="form-error">{error}</p> : null}
        <button className="primary-button full" disabled={status === 'loading'} type="submit">
          {status === 'loading' ? 'Loading...' : mode === 'login' ? 'Login' : 'Register'}
        </button>
        <button className="secondary-button full" type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'Buat akun baru' : 'Sudah punya akun'}
        </button>
        <div className="demo-accounts">
          <span>Demo: admin@shopedia.test</span>
          <span>seller@shopedia.test</span>
          <span>buyer@shopedia.test</span>
          <span>Password: password123</span>
        </div>
      </form>
    </main>
  );
}
