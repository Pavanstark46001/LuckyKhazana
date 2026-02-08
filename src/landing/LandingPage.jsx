import { useState } from "react";
import "./LandingPage.css";
import AuthModal from "../components/AuthModal";

export default function LandingPage() {
    const [winners, setWinners] = useState([
        { name: "Rahul K.", amount: "₹500", time: "2 mins ago" },
        { name: "Sneha M.", amount: "₹1200", time: "5 mins ago" },
        { name: "Amit S.", amount: "₹350", time: "12 mins ago" },
        { name: "Priya D.", amount: "₹800", time: "Just now" },
    ]);

    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [authMode, setAuthMode] = useState("login");

    const openAuth = (mode) => {
        setAuthMode(mode);
        setIsAuthOpen(true);
    };

    const handleScrollTo = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const showInfo = (title) => {
        alert(`${title} - This page is coming soon!`);
    };

    return (
        <div className="landing-container">
            {/* NAVBAR */}
            <nav className="navbar">
                <div className="logo">💎 LuckyKhazana</div>
                <div className="nav-links">
                    <a onClick={() => handleScrollTo('features')} href="#features">Features</a>
                    <a onClick={() => handleScrollTo('how-it-works')} href="#how-it-works">How it Works</a>
                    <a onClick={() => handleScrollTo('faq')} href="#faq">FAQ</a>
                    <button className="btn-login" onClick={() => openAuth('login')}>Login</button>
                </div>
            </nav>

            {/* HERO SECTION */}
            <header className="hero-section">
                <div className="hero-content">
                    <span className="badge">🚀 #1 Rewards App in India</span>
                    <h1>
                        Turn Your Free Time <br /> Into <span className="highlight">Real Cash</span>
                    </h1>
                    <p>
                        Join over 1 Million users earning daily rewards. Play simple games,
                        complete tasks, and withdraw instantly to UPI.
                    </p>
                    <div className="cta-group">
                        <button className="btn-primary" onClick={() => openAuth('signup')}>Get Started Now</button>
                        <button className="btn-secondary" onClick={() => handleScrollTo('proofs')}>View Proof</button>
                    </div>

                    <div className="live-winners">
                        <p>🏆 <strong>Recent Winners:</strong></p>
                        <div className="ticker-wrap">
                            <div className="ticker">
                                {winners.map((w, i) => (
                                    <span key={i} className="winner-item">
                                        🎉 {w.name} won <strong>{w.amount}</strong> ({w.time})
                                    </span>
                                ))}
                                {/* Duplicate for infinite scroll effect */}
                                {winners.map((w, i) => (
                                    <span key={`dup-${i}`} className="winner-item">
                                        🎉 {w.name} won <strong>{w.amount}</strong> ({w.time})
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="hero-visual">
                    {/* Abstract visual representation - CSS based */}
                    <div className="floating-card c1">
                        <span>💰</span>
                        <div>
                            <strong>₹500</strong>
                            <small>Received</small>
                        </div>
                    </div>
                    <div className="floating-card c2">
                        <span>🎁</span>
                        <div>
                            <strong>Bonus</strong>
                            <small>Unlocked</small>
                        </div>
                    </div>
                    <div className="glow-circle"></div>
                </div>
            </header>

            {/* STATS STRIP */}
            <div className="stats-strip">
                <div className="stat-item">
                    <h3>1M+</h3>
                    <p>Active Users</p>
                </div>
                <div className="stat-item">
                    <h3>₹5Cr+</h3>
                    <p>Total Distributed</p>
                </div>
                <div className="stat-item">
                    <h3>4.8/5</h3>
                    <p>User Rating</p>
                </div>
                <div className="stat-item">
                    <h3>24/7</h3>
                    <p>Live Support</p>
                </div>
            </div>

            {/* FEATURES SECTION */}
            <section id="features" className="features-section">
                <div className="section-header">
                    <h2>Why Choose LuckyKhazana?</h2>
                    <p>We offer the highest payouts and fastest withdrawals in the market.</p>
                </div>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="icon">⚡</div>
                        <h3>Instant Withdrawals</h3>
                        <p>Transfer your winnings directly to your Bank Account or UPI instantly.</p>
                    </div>
                    <div className="feature-card">
                        <div className="icon">🤝</div>
                        <h3>Refer & Earn</h3>
                        <p>Invite friends and earn ₹20 for every successful referral. No limits.</p>
                    </div>
                    <div className="feature-card">
                        <div className="icon">🎁</div>
                        <h3>Daily Bonuses</h3>
                        <p>Login every day to claim free scratches, spins, and mystery boxes.</p>
                    </div>
                    <div className="feature-card">
                        <div className="icon">🛡️</div>
                        <h3>100% Secure</h3>
                        <p>Your data and payments are secured with bank-grade encryption.</p>
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section id="how-it-works" className="hiw-section">
                <div className="section-header">
                    <h2>How It Works</h2>
                    <p>Start earning in just 3 simple steps.</p>
                </div>

                <div className="steps-container">
                    <div className="step">
                        <div className="step-number">1</div>
                        <h3>Sign Up</h3>
                        <p>Create your free account in less than 30 seconds.</p>
                    </div>
                    <div className="divider"></div>
                    <div className="step">
                        <div className="step-number">2</div>
                        <h3>Participate</h3>
                        <p>Play games, complete tasks, or refer friends.</p>
                    </div>
                    <div className="divider"></div>
                    <div className="step">
                        <div className="step-number">3</div>
                        <h3>Withdraw</h3>
                        <p>Get your money instantly in your account.</p>
                    </div>
                </div>
            </section>

            {/* PAYMENT PROOFS SECTION */}
            <section id="proofs" className="proofs-section">
                <div className="section-header">
                    <h2>Recent Payment Proofs</h2>
                    <p>Real people, real earnings. Join thousands of happy users.</p>
                </div>

                <div className="proofs-grid">
                    {/* Simulating Proof Cards */}
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="proof-card">
                            <div className="proof-header">
                                <span>✅ Payment Successful</span>
                                <span>Just Now</span>
                            </div>
                            <div className="proof-amount">
                                <h3>₹{item * 150 + 50}</h3>
                                <small>Transferred to Bank - India</small>
                            </div>
                            <div className="proof-id">Txn ID: XXXXXX{8920 + item}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* FAQ */}
            <section id="faq" className="faq-section">
                <h2>Frequently Asked Questions</h2>
                <div className="faq-grid">
                    <details>
                        <summary>Is this app free to use?</summary>
                        <p>Yes! You can join for free and start earning. We also have premium contests for bigger prizes.</p>
                    </details>
                    <details>
                        <summary>How do I withdraw money?</summary>
                        <p>Go to Wallet {'>'} Withdraw {'>'} Enter UPI ID. Use Paytm, PhonePe, or GPay.</p>
                    </details>
                    <details>
                        <summary>What is the minimum withdrawal?</summary>
                        <p>The minimum withdrawal amount is just ₹50.</p>
                    </details>
                    <details>
                        <summary>Is my data safe?</summary>
                        <p>Absolutely. We do not share your personal data with any third-party advertisers.</p>
                    </details>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="footer-section">
                <div className="footer-content">
                    <div className="branding">
                        <h3>💎 LuckyKhazana</h3>
                        <p>The smartest way to earn side income online.</p>
                    </div>
                    <div className="links">
                        <a onClick={() => showInfo('Privacy Policy')} href="#footer">Privacy Policy</a>
                        <a onClick={() => showInfo('Terms of Service')} href="#footer">Terms of Service</a>
                        <a onClick={() => showInfo('Support')} href="#footer">Contact Support</a>
                    </div>
                </div>
                <div className="copyright">
                    © 2024 Lucky Khazana Rewards. All rights reserved.
                </div>
            </footer>

            {/* AUTH MODAL */}
            <AuthModal
                isOpen={isAuthOpen}
                onClose={() => setIsAuthOpen(false)}
                initialMode={authMode}
            />
        </div>
    );
}
