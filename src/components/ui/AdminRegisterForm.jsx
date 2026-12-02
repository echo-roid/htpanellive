import React, { useState } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'https://hrbklive.vercel.app';

const initialForm = {
  company_name: '',
  name: '',
  designation: '',
  email: '',
  phone: '',
  password: '',
  confirm_password: ''
};

export default function AdminRegisterForm() {
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!form.company_name.trim()) return 'Company name is required';
    if (!form.name.trim()) return 'Name is required';
    if (!form.designation.trim()) return 'Designation is required';
    if (!form.email.trim()) return 'Email is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return 'Please enter a valid email';
    if (!form.phone.trim()) return 'Phone number is required';
    if (!form.password) return 'Password is required';
    if (form.password.length < 8)
      return 'Password must be at least 8 characters';
    if (!/(?=.*[A-Za-z])(?=.*\d)/.test(form.password))
      return 'Password must contain at least one letter and one number';
    if (form.password !== form.confirm_password)
      return 'Passwords do not match';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(null);

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(
        `${API_BASE}/api/auth/register-admin`,
        form,
        { withCredentials: true }
      );

      if (res.data.success) {
        setSuccess(res.data);
        setForm(initialForm);
      } else {
        setError(res.data.error || 'Registration failed');
      }
    } catch (err) {
      setError(
        err.response?.data?.error || 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.wrapper}>
      <form onSubmit={handleSubmit} style={styles.card}>
        <h2 style={styles.title}>Admin Registration</h2>
        <p style={styles.subtitle}>Create your administrator account</p>

        {error && <div style={styles.errorBox}>{error}</div>}

        {success && (
          <div style={styles.successBox}>
            <strong>✅ Registered successfully!</strong>
            <div style={{ marginTop: 8 }}>
              You can now log in with:
              <br />
              <code>Email: {success.admin.email}</code>
            </div>
          </div>
        )}

        <label style={styles.label}>Company Name *</label>
        <input
          style={styles.input}
          name="company_name"
          value={form.company_name}
          onChange={handleChange}
          placeholder="Acme Corp"
          required
        />

        <label style={styles.label}>Full Name *</label>
        <input
          style={styles.input}
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="John Doe"
          required
        />

        <label style={styles.label}>Designation *</label>
        <input
          style={styles.input}
          name="designation"
          value={form.designation}
          onChange={handleChange}
          placeholder="Administrator"
          required
        />

        <label style={styles.label}>Email *</label>
        <input
          style={styles.input}
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="admin@acme.com"
          required
        />

        <label style={styles.label}>Phone *</label>
        <input
          style={styles.input}
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="+1 555 123 4567"
          required
        />

        <label style={styles.label}>Password *</label>
        <div style={styles.passwordRow}>
          <input
            style={styles.input}
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Min 8 chars, 1 letter + 1 number"
            required
          />
          <button
            type="button"
            style={styles.toggleBtn}
            onClick={() => setShowPassword((s) => !s)}
            tabIndex={-1}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>

        <label style={styles.label}>Confirm Password *</label>
        <div style={styles.passwordRow}>
          <input
            style={styles.input}
            type={showConfirm ? 'text' : 'password'}
            name="confirm_password"
            value={form.confirm_password}
            onChange={handleChange}
            placeholder="Re-enter password"
            required
          />
          <button
            type="button"
            style={styles.toggleBtn}
            onClick={() => setShowConfirm((s) => !s)}
            tabIndex={-1}
          >
            {showConfirm ? 'Hide' : 'Show'}
          </button>
        </div>

        <button
          type="submit"
          style={{
            ...styles.button,
            opacity: loading ? 0.6 : 1,
            cursor: loading ? 'not-allowed' : 'pointer'
          }}
          disabled={loading}
        >
          {loading ? 'Registering...' : 'Register Admin'}
        </button>
      </form>
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '40px 16px',
    background: '#f4f6f9',
    minHeight: '100vh'
  },
  card: {
    background: '#fff',
    padding: '32px',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
    width: '100%',
    maxWidth: '480px'
  },
  title: { margin: 0, fontSize: '22px', fontWeight: 700, color: '#1a1a2e' },
  subtitle: { margin: '6px 0 20px', color: '#6b7280', fontSize: '13px' },
  label: {
    display: 'block',
    marginTop: '14px',
    marginBottom: '4px',
    fontSize: '13px',
    fontWeight: 500,
    color: '#374151'
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    fontSize: '14px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    outline: 'none',
    boxSizing: 'border-box'
  },
  passwordRow: { display: 'flex', gap: '8px', alignItems: 'center' },
  toggleBtn: {
    padding: '10px 12px',
    fontSize: '12px',
    fontWeight: 600,
    color: '#2563eb',
    background: '#eff6ff',
    border: '1px solid #bfdbfe',
    borderRadius: '8px',
    cursor: 'pointer',
    whiteSpace: 'nowrap'
  },
  button: {
    width: '100%',
    marginTop: '24px',
    padding: '12px',
    fontSize: '15px',
    fontWeight: 600,
    color: '#fff',
    background: '#2563eb',
    border: 'none',
    borderRadius: '8px'
  },
  errorBox: {
    background: '#fef2f2',
    color: '#b91c1c',
    border: '1px solid #fecaca',
    padding: '10px 14px',
    borderRadius: '8px',
    fontSize: '13px',
    marginBottom: '12px'
  },
  successBox: {
    background: '#ecfdf5',
    color: '#047857',
    border: '1px solid #a7f3d0',
    padding: '12px 14px',
    borderRadius: '8px',
    fontSize: '13px',
    marginBottom: '12px',
    lineHeight: 1.6
  }
};