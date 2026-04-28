import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserData, EvidenceLink } from '../App';
import { Link2, Plus, X, Sparkles, Check, ChevronDown } from 'lucide-react';

interface Props {
  updateUserData: (data: Partial<UserData>) => void;
  userData: Partial<UserData>;
}

const Ambition: React.FC<Props> = ({ updateUserData, userData }) => {
  const navigate = useNavigate();
  const [targetRole, setTargetRole] = useState(userData.targetRole || '');
  const [rejectionReason, setRejectionReason] = useState(userData.rejectionReason || '');
  
  // Evidence Hub State
  const [urlInput, setUrlInput] = useState('');
  const [evidenceLinks, setEvidenceLinks] = useState<EvidenceLink[]>(userData.evidenceLinks || []);
  const [isTriaging, setIsTriaging] = useState(false);

  // Skills State
  const [techInput, setTechInput] = useState('');
  const [softInput, setSoftInput] = useState('');
  const [techSkills, setTechSkills] = useState<string[]>(userData.technicalSkills || []);
  const [softSkills, setSoftSkills] = useState<string[]>(userData.softSkills || []);
  
  // Mapping State
  const [mappedSkills, setMappedSkills] = useState<Record<string, string>>(userData.mappedSkills || {});
  const [activeSkillMap, setActiveSkillMap] = useState<string | null>(null); // which skill is currently being mapped

  const addEvidenceLink = async () => {
    if (!urlInput.trim()) return;
    setIsTriaging(true);
    try {
      const response = await fetch('http://localhost:8000/api/triage-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: urlInput.trim() })
      });
      const data = await response.json();
      const newLink: EvidenceLink = {
        id: Math.random().toString(36).substring(7),
        url: urlInput.trim(),
        label: data.label || 'Web Resource'
      };
      setEvidenceLinks(prev => [...prev, newLink]);
      setUrlInput('');
      
      // Auto-suggest mapping for existing unmapped skills based on label
      autoSuggestMappings([...techSkills, ...softSkills], [...evidenceLinks, newLink], mappedSkills);
    } catch (err) {
      console.error(err);
      // Fallback
      const newLink: EvidenceLink = {
        id: Math.random().toString(36).substring(7),
        url: urlInput.trim(),
        label: 'Personal Portfolio / Website'
      };
      setEvidenceLinks(prev => [...prev, newLink]);
      setUrlInput('');
    } finally {
      setIsTriaging(false);
    }
  };

  const removeEvidenceLink = (id: string) => {
    setEvidenceLinks(prev => prev.filter(l => l.id !== id));
    // Remove any mappings that used this link
    const newMappings = { ...mappedSkills };
    Object.keys(newMappings).forEach(skill => {
      if (newMappings[skill] === id) delete newMappings[skill];
    });
    setMappedSkills(newMappings);
  };

  const handleSkillAdd = (e: React.KeyboardEvent<HTMLInputElement>, type: 'tech' | 'soft') => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const input = type === 'tech' ? techInput : softInput;
      const setter = type === 'tech' ? setTechSkills : setSoftSkills;
      const inputSetter = type === 'tech' ? setTechInput : setSoftInput;
      
      const newSkills = input.split(',').map(s => s.trim()).filter(Boolean);
      if (newSkills.length === 0) return;

      setter(prev => {
        const updated = Array.from(new Set([...prev, ...newSkills]));
        // Auto-suggest for new skills
        setTimeout(() => autoSuggestMappings(updated, evidenceLinks, mappedSkills), 0);
        return updated;
      });
      inputSetter('');
    }
  };

  const removeSkill = (skill: string, type: 'tech' | 'soft') => {
    const setter = type === 'tech' ? setTechSkills : setSoftSkills;
    setter(prev => prev.filter(s => s !== skill));
    
    const newMappings = { ...mappedSkills };
    delete newMappings[skill];
    setMappedSkills(newMappings);
  };

  const autoSuggestMappings = (currentSkills: string[], currentLinks: EvidenceLink[], currentMappings: Record<string, string>) => {
    const newMappings = { ...currentMappings };
    let changed = false;

    currentSkills.forEach(skill => {
      if (!newMappings[skill]) {
        // Very basic mock logic for auto-suggesting
        const lowerSkill = skill.toLowerCase();
        const codeLink = currentLinks.find(l => l.label === 'Code Repository');
        const creativeLink = currentLinks.find(l => l.label === 'Creative Portfolio');
        const blogLink = currentLinks.find(l => l.label.includes('Blog'));

        if (codeLink && (lowerSkill.includes('react') || lowerSkill.includes('python') || lowerSkill.includes('code') || lowerSkill.includes('docker'))) {
          newMappings[skill] = codeLink.id;
          changed = true;
        } else if (creativeLink && (lowerSkill.includes('design') || lowerSkill.includes('photoshop') || lowerSkill.includes('figma'))) {
          newMappings[skill] = creativeLink.id;
          changed = true;
        } else if (blogLink && (lowerSkill.includes('writing') || lowerSkill.includes('seo') || lowerSkill.includes('content'))) {
          newMappings[skill] = blogLink.id;
          changed = true;
        }
      }
    });

    if (changed) {
      setMappedSkills(newMappings);
    }
  };

  const mapSkillToLink = (skill: string, linkId: string) => {
    setMappedSkills(prev => ({ ...prev, [skill]: linkId }));
    setActiveSkillMap(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserData({
      technicalSkills: techSkills,
      softSkills: softSkills,
      targetRole,
      rejectionReason,
      evidenceLinks,
      mappedSkills
    });
    navigate('/dashboard');
  };

  const renderSkillChips = (skills: string[], type: 'tech' | 'soft') => {
    return skills.map((skill) => {
      const isMapped = !!mappedSkills[skill];
      return (
        <div key={skill} className="relative inline-block mb-2 mr-2">
          <div 
            className={`flex items-center px-3 py-1.5 rounded-full text-sm font-mono transition-all cursor-pointer border ${
              isMapped 
                ? 'bg-electricCyan/20 border-electricCyan text-white' 
                : 'bg-white/5 border-white/20 text-gray-300 hover:bg-white/10'
            }`}
            onClick={() => setActiveSkillMap(activeSkillMap === skill ? null : skill)}
          >
            {isMapped && <Check size={14} className="mr-1.5 text-electricCyan" />}
            {skill}
            <button 
              type="button"
              onClick={(e) => { e.stopPropagation(); removeSkill(skill, type); }}
              className="ml-2 hover:text-vibrantMagenta focus:outline-none"
            >
              <X size={14} />
            </button>
          </div>
          
          {activeSkillMap === skill && (
            <div className="absolute z-20 top-full left-0 mt-1 w-48 bg-spaceBlack border border-white/20 rounded-lg shadow-xl overflow-hidden">
              <div className="px-3 py-2 text-xs text-slateGray bg-white/5 border-b border-white/10">Map to Evidence</div>
              {evidenceLinks.length === 0 ? (
                <div className="px-3 py-3 text-sm text-gray-400">No links added yet.</div>
              ) : (
                evidenceLinks.map(link => (
                  <div 
                    key={link.id}
                    className="px-3 py-2 text-sm text-white hover:bg-white/10 cursor-pointer flex flex-col"
                    onClick={() => mapSkillToLink(skill, link.id)}
                  >
                    <span className="truncate">{link.label}</span>
                    <span className="text-xs text-slateGray truncate">{link.url}</span>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      );
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-12">
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        className="glassmorphism w-full max-w-3xl p-8 rounded-2xl"
      >
        <div className="mb-8 border-b border-white/10 pb-4">
          <h2 className="text-2xl font-bold text-white mb-2">Ambition & Evidence</h2>
          <p className="text-slateGray text-sm">Define your trajectory and provide the evidence to back it up.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          
          {/* Section 1: Target Role */}
          <div className="space-y-6">
            <div className="relative">
              <input
                type="text"
                id="targetRole"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="peer w-full bg-transparent border-b-2 border-slateGray text-white focus:outline-none focus:border-vibrantMagenta py-2 placeholder-transparent transition-colors"
                placeholder="Target Professional Role"
                required
              />
              <label 
                htmlFor="targetRole"
                className="absolute left-0 -top-3.5 text-sm text-slateGray transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-vibrantMagenta"
              >
                Target Professional Role
              </label>
            </div>

            <div className="relative pt-2">
              <label className="text-sm text-slateGray mb-2 block">Reason for Rejection / Not Applying</label>
              <select 
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="w-full bg-spaceBlack border-b-2 border-slateGray text-white focus:outline-none focus:border-vibrantMagenta py-2"
                required
              >
                <option value="" disabled>Select a reason</option>
                <option value="Skills Gap">Skills Gap</option>
                <option value="Experience">Experience Requirement</option>
                <option value="No Response">Ghosted / No Response</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* Section 2: Evidence Hub */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <div className="flex items-center mb-4">
              <Link2 className="text-electricCyan mr-2" size={20} />
              <h3 className="text-lg font-semibold text-white">Universal Evidence Hub</h3>
            </div>
            <p className="text-xs text-slateGray mb-4">Add links to your portfolio, GitHub, LinkedIn, Medium, or Google Drive. Our AI will triage and categorize them.</p>
            
            <div className="flex gap-3 mb-4">
              <input
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://..."
                className="flex-1 bg-spaceBlack border border-white/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-electricCyan text-sm"
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addEvidenceLink(); } }}
              />
              <button
                type="button"
                onClick={addEvidenceLink}
                disabled={isTriaging || !urlInput.trim()}
                className="px-4 py-2 bg-electricCyan/20 text-electricCyan border border-electricCyan/50 rounded-lg flex items-center text-sm font-semibold hover:bg-electricCyan/30 transition-colors disabled:opacity-50"
              >
                {isTriaging ? <Sparkles size={16} className="animate-spin mr-1" /> : <Plus size={16} className="mr-1" />} Add
              </button>
            </div>

            {evidenceLinks.length > 0 && (
              <div className="space-y-2 mt-4">
                {evidenceLinks.map(link => (
                  <div key={link.id} className="flex items-center justify-between bg-black/40 border border-white/10 rounded-lg p-3">
                    <div className="overflow-hidden">
                      <div className="flex items-center">
                        <span className="text-xs font-mono px-2 py-0.5 bg-vibrantMagenta/20 text-vibrantMagenta rounded mr-2 whitespace-nowrap">{link.label}</span>
                        <span className="text-sm text-gray-300 truncate">{link.url}</span>
                      </div>
                    </div>
                    <button type="button" onClick={() => removeEvidenceLink(link.id)} className="text-slateGray hover:text-vibrantMagenta ml-3">
                      <X size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section 3: Skills & Interactive Mapping */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
             <div className="mb-4">
              <h3 className="text-lg font-semibold text-white flex items-center">
                <Sparkles className="text-vibrantMagenta mr-2" size={20} />
                Skill Mapping
              </h3>
              <p className="text-xs text-slateGray">Type your skills and press Enter. Click on a skill chip to map it to an Evidence link. AI will auto-suggest obvious pairs.</p>
            </div>

            <div className="space-y-6">
              <div>
                <input
                  type="text"
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  onKeyDown={(e) => handleSkillAdd(e, 'tech')}
                  className="w-full bg-transparent border-b border-slateGray text-white focus:outline-none focus:border-electricCyan py-2 text-sm mb-3"
                  placeholder="Type a Technical Skill (e.g., Python) and press Enter"
                />
                <div className="flex flex-wrap">
                  {renderSkillChips(techSkills, 'tech')}
                </div>
              </div>

              <div>
                <input
                  type="text"
                  value={softInput}
                  onChange={(e) => setSoftInput(e.target.value)}
                  onKeyDown={(e) => handleSkillAdd(e, 'soft')}
                  className="w-full bg-transparent border-b border-slateGray text-white focus:outline-none focus:border-electricCyan py-2 text-sm mb-3"
                  placeholder="Type a Transferable/Soft Skill (e.g., Leadership) and press Enter"
                />
                <div className="flex flex-wrap">
                  {renderSkillChips(softSkills, 'soft')}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-between">
            <button
              type="button"
              onClick={() => navigate('/biodata')}
              className="text-slateGray hover:text-white transition-colors"
            >
              Back
            </button>
            <button
              type="submit"
              className="px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold rounded-lg transition-all hover:neon-glow"
            >
              Initialize Audit
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Ambition;
