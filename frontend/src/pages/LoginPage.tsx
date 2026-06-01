import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authApi, unwrap } from '../api';
import { useAuthStore } from '../store/auth-store';
import SectionCard from '../components/SectionCard';
import FormSection from '../components/FormSection';
import TextField from '../components/TextField';
import PrimaryButton from '../components/PrimaryButton';
import ErrorState from '../components/ErrorState';

export default function LoginPage() {
  const navigate = useNavigate();
  const authLogin = useAuthStore((s) => s.login);
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setError(''); setLoading(true);
    try { const response = await authApi.login(form); const data = unwrap(response); authLogin(data.token, data.username); navigate('/admin'); }
    catch (e: any) { setError(e?.response?.data?.message || '로그인에 실패했습니다.'); }
    finally { setLoading(false); }
  };
  return <div className="login-screen"><SectionCard width="360px" title="Sign in" brand="Glacier CMS" placement="center"><FormSection onSubmit={submit}><TextField name="username" label="Username" placeholder="아이디를 입력하세요" required value={form.username} onChange={(username) => setForm({ ...form, username })} /><TextField name="password" type="password" label="Password" placeholder="비밀번호를 입력하세요" required value={form.password} onChange={(password) => setForm({ ...form, password })} />{error && <ErrorState message={error} variant="inline" />}<PrimaryButton type="submit" fullWidth label={loading ? 'Signing in...' : 'Sign in'} /></FormSection></SectionCard></div>;
}
