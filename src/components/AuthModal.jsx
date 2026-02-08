import React, { useState } from 'react';
import './AuthModal.css';

export default function AuthModal({ isOpen, onClose, initialMode = 'login' }) {
    const [mode, setMode] = useState(initialMode); // 'login' or 'signup'
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState(1); // 1: Mobile, 2: OTP

    if (!isOpen) return null;

    const handleSendOtp = (e) => {
        e.preventDefault();
        if (mobile.length === 10) {
            setStep(2);
            // Simulate API call
            console.log(`Sending OTP to ${mobile}`);
        } else {
            alert("Please enter a valid 10-digit mobile number");
        }
    };

    const handleVerifyOtp = (e) => {
        e.preventDefault();
        if (otp.length === 4) {
            alert("Login Successful!");
            onClose();
            // Reset state
            setStep(1);
            setMobile('');
            setOtp('');
        } else {
            alert("Invalid OTP");
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>&times;</button>

                <h2>{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
                <p className="subtitle">
                    {mode === 'login'
                        ? 'Login to access your wallet and rewards.'
                        : 'Sign up now and get ₹10 bonus instantly!'}
                </p>

                <form onSubmit={step === 1 ? handleSendOtp : handleVerifyOtp}>
                    {step === 1 ? (
                        <div className="form-group">
                            <label>Mobile Number</label>
                            <div className="input-with-prefix">
                                <span>+91</span>
                                <input
                                    type="tel"
                                    placeholder="Enter 10-digit number"
                                    value={mobile}
                                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                    required
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="form-group">
                            <label>Enter OTP Sent to {mobile}</label>
                            <input
                                type="text"
                                placeholder="XXXX"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
                                required
                                className="otp-input"
                            />
                            <button type="button" className="link-btn" onClick={() => setStep(1)}>Change Number</button>
                        </div>
                    )}

                    <button type="submit" className="btn-submit">
                        {step === 1 ? 'Get OTP' : 'Verify & Login'}
                    </button>
                </form>

                <div className="toggle-mode">
                    {mode === 'login' ? (
                        <p>New here? <span onClick={() => { setMode('signup'); setStep(1); }}>Create an account</span></p>
                    ) : (
                        <p>Already have an account? <span onClick={() => { setMode('login'); setStep(1); }}>Login</span></p>
                    )}
                </div>
            </div>
        </div>
    );
}
