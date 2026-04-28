import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Onboarding: React.FC = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState<'email' | 'otp'>('email');
  const navigate = useNavigate();

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      setStep('otp');
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.length > 3) {
      // Mock successful verification
      navigate('/biodata');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glassmorphism w-full max-w-md p-8 rounded-2xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">The Insider</h1>
          <p className="text-slateGray">Career Forensics & Reality Audit</p>
        </div>

        {step === 'email' ? (
          <form onSubmit={handleSendOtp} className="space-y-6">
            <div className="relative">
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="peer w-full bg-transparent border-b-2 border-slateGray text-white focus:outline-none focus:border-electricCyan py-2 placeholder-transparent transition-colors"
                placeholder="Email Address"
                required
              />
              <label 
                htmlFor="email"
                className="absolute left-0 -top-3.5 text-sm text-slateGray transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-electricCyan"
              >
                Work or School Email
              </label>
            </div>
            <button
              type="submit"
              className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold py-3 rounded-lg transition-all hover:neon-glow"
            >
              Send Verification Code
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-6">
            <div className="relative">
              <input
                type="text"
                id="otp"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="peer w-full bg-transparent border-b-2 border-slateGray text-white focus:outline-none focus:border-electricCyan py-2 placeholder-transparent transition-colors text-center text-2xl tracking-widest font-mono"
                placeholder="Enter OTP"
                required
                maxLength={6}
              />
              <label 
                htmlFor="otp"
                className="absolute left-0 -top-3.5 text-sm text-slateGray transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-electricCyan"
              >
                Enter Verification Code
              </label>
            </div>
            <button
              type="submit"
              className="w-full bg-electricCyan/10 hover:bg-electricCyan/20 border border-electricCyan text-electricCyan font-semibold py-3 rounded-lg transition-all hover:neon-glow"
            >
              Verify & Proceed
            </button>
            <button
              type="button"
              onClick={() => setStep('email')}
              className="w-full text-slateGray text-sm hover:text-white transition-colors"
            >
              Back to Email
            </button>
          </form>
        )}
      </motion.div>
    </div>
  );
};

export default Onboarding;
