import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserData } from '../App';

interface Props {
  updateUserData: (data: Partial<UserData>) => void;
}

const BioData: React.FC<Props> = ({ updateUserData }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    qualifications: '',
    college: '',
    degree: '',
    age: '',
    location: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserData(formData);
    navigate('/ambition');
  };

  const inputFields = [
    { name: 'name', label: 'Full Name', type: 'text' },
    { name: 'age', label: 'Age', type: 'number' },
    { name: 'location', label: 'Current Location', type: 'text' },
    { name: 'college', label: 'College / University', type: 'text' },
    { name: 'degree', label: 'Degree', type: 'text' },
    { name: 'qualifications', label: 'Other Qualifications', type: 'text' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glassmorphism w-full max-w-2xl p-8 rounded-2xl"
      >
        <div className="mb-8 border-b border-white/10 pb-4">
          <h2 className="text-2xl font-bold text-white mb-2">Biographical Data</h2>
          <p className="text-slateGray text-sm">Establish your baseline profile.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {inputFields.map((field) => (
              <div key={field.name} className="relative">
                <input
                  type={field.type}
                  id={field.name}
                  name={field.name}
                  value={formData[field.name as keyof typeof formData]}
                  onChange={handleChange}
                  className="peer w-full bg-transparent border-b-2 border-slateGray text-white focus:outline-none focus:border-electricCyan py-2 placeholder-transparent transition-colors"
                  placeholder={field.label}
                  required={field.name !== 'qualifications'}
                />
                <label 
                  htmlFor={field.name}
                  className="absolute left-0 -top-3.5 text-sm text-slateGray transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-electricCyan"
                >
                  {field.label}
                </label>
              </div>
            ))}
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              className="px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-lg transition-all hover:neon-glow"
            >
              Continue to Ambitions
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default BioData;
