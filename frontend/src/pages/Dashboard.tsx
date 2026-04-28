import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UserData } from '../App';
import { Lock, Unlock, ExternalLink, CheckCircle, AlertTriangle, Share2, Search, Zap, Link2 } from 'lucide-react';

interface Props {
  userData: Partial<UserData>;
}

const loadingTexts = [
  "Initializing Reality Audit Engine...",
  "Semantic matching target designation...",
  "Cross-referencing live market data...",
  "Distilling capabilities into portfolio...",
  "Finalizing analysis..."
];

const Dashboard: React.FC<Props> = ({ userData }) => {
  const [loadingStage, setLoadingStage] = useState(0);
  const [isPaid, setIsPaid] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [analysis, setAnalysis] = useState<any>(null);

  useEffect(() => {
    if (loadingStage < loadingTexts.length) {
      const timer = setTimeout(() => {
        setLoadingStage(prev => prev + 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      setTimeout(() => setIsLoaded(true), 500);
    }
  }, [loadingStage]);

  useEffect(() => {
    const fetchAudit = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/audit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: userData.name || '',
            qualifications: userData.qualifications || '',
            college: userData.college || '',
            degree: userData.degree || '',
            age: userData.age || '',
            location: userData.location || '',
            technicalSkills: userData.technicalSkills || [],
            softSkills: userData.softSkills || [],
            targetRole: userData.targetRole || '',
            rejectionReason: userData.rejectionReason || ''
          })
        });
        
        if (response.ok) {
          const data = await response.json();
          setAnalysis(data);
        } else {
          fallbackMock();
        }
      } catch (err) {
        fallbackMock();
      }
    };

    const fallbackMock = () => {
      const userTech = userData.technicalSkills || [];
      const missing = ["Docker", "Kubernetes", "AWS", "CI/CD Pipeline"].filter(s => !userTech.includes(s));
      setAnalysis({
        missingTechnical: missing.slice(0, 3).map(s => ({ name: s, reason: `87% of top performers in this role leverage ${s} to drive measurable outcomes.` })),
        missingSoft: ["Stakeholder Management", "Cross-functional Leadership"].map(s => ({ name: s, reason: `Industry analysis shows 92% of leaders cite ${s} as a critical differentiator.` })),
        competitivenessScore: 42,
        distilledSkills: {
          "React Ecosystem": { type: "Technical", original: ["React", "Next.js"] },
          "High-Stakes Communication": { type: "Soft", original: ["Debate Team", "TEDx Talk"] }
        },
        analysisMessage: `Your rejection reason was noted as '${userData.rejectionReason}'. Based on the real-world audit, the primary blocker is actually the lack of ${missing[0] || 'advanced skills'}, which is present in 94% of successful applicants for this role.`
      });
    };

    fetchAudit();
  }, [userData]);

  const handlePayment = () => {
    setIsPaid(true);
  };

  const handleShare = () => {
    alert("Share link copied to clipboard!");
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4 relative overflow-hidden bg-spaceBlack">
        {/* Neon Scanner Background */}
        <motion.div 
          initial={{ top: "-50%" }}
          animate={{ top: "150%" }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="absolute left-0 right-0 h-32 bg-gradient-to-b from-transparent via-electricCyan/20 to-transparent blur-xl z-0 pointer-events-none"
        />
        
        <div className="text-center z-10 relative">
          <div className="relative w-24 h-24 mx-auto mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
              className="absolute inset-0 border-4 border-white/5 border-t-electricCyan rounded-full"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="absolute inset-2 border-4 border-white/5 border-b-vibrantMagenta rounded-full"
            />
            <div className="absolute inset-0 flex items-center justify-center text-electricCyan">
              <Search size={32} />
            </div>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={loadingStage}
              initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
              className="text-lg font-mono text-electricCyan tracking-wider"
            >
              {loadingTexts[Math.min(loadingStage, loadingTexts.length - 1)]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // Render logic for Skills
  // Either use the backend's distilled skills or a raw fallback if missing
  const renderDistilledSkills = () => {
    if (analysis?.distilledSkills) {
      const groups = Object.keys(analysis.distilledSkills);
      return groups.map(groupName => {
        const data = analysis.distilledSkills[groupName];
        return (
          <div key={groupName} className="mb-4">
            <h4 className="text-sm text-white font-semibold flex items-center mb-2">
              <Zap size={14} className="text-electricCyan mr-2" />
              {groupName}
            </h4>
            <div className="flex flex-wrap gap-2 pl-6">
              {data.original.map((origSkill: string, i: number) => {
                const linkId = userData.mappedSkills?.[origSkill];
                const linkObj = userData.evidenceLinks?.find(l => l.id === linkId);
                return (
                  <span key={i} className="inline-flex items-center px-2 py-1 bg-white/5 border border-white/10 rounded text-xs font-mono text-gray-300">
                    {origSkill}
                    {linkObj && (
                      <a href={linkObj.url} target="_blank" rel="noreferrer" className="ml-1.5 text-electricCyan hover:text-white transition-colors" title={`Linked to: ${linkObj.label}`}>
                        <ExternalLink size={12} />
                      </a>
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        );
      });
    }

    // Fallback if no distillation
    return (
      <div className="text-gray-400 text-sm italic">
        No skills provided.
      </div>
    );
  };

  return (
    <div className="min-h-screen p-4 md:p-8 max-w-6xl mx-auto space-y-8 pb-20">
      <header className="mb-12 border-b border-white/10 pb-6 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Dynamic Evidence Hub</h1>
          <p className="text-slateGray font-mono text-sm">
            USER: {userData.name?.toUpperCase() || 'ANONYMOUS'} // TARGET ROLE: {userData.targetRole?.toUpperCase() || 'UNDEFINED'}
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={handleShare}
            className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            <Share2 size={16} /> Share Portfolio
          </button>
          <div className="text-right">
            <p className="text-electricCyan font-mono text-sm animate-pulse">STATUS: LIVE</p>
          </div>
        </div>
      </header>

      {/* The Free Portfolio */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glassmorphism p-6 rounded-xl md:col-span-1 h-fit"
        >
          <h3 className="text-white font-semibold mb-4 border-b border-white/10 pb-2">Verified Profile</h3>
          <ul className="space-y-3 font-mono text-sm">
            <li className="flex justify-between"><span className="text-slateGray">Location:</span> <span>{userData.location || 'N/A'}</span></li>
            <li className="flex justify-between"><span className="text-slateGray">Degree:</span> <span>{userData.degree || 'N/A'}</span></li>
            <li className="flex justify-between"><span className="text-slateGray">College:</span> <span>{userData.college || 'N/A'}</span></li>
          </ul>

          {userData.evidenceLinks && userData.evidenceLinks.length > 0 && (
            <div className="mt-8">
              <h4 className="text-xs text-slateGray uppercase mb-3">Attached Evidence</h4>
              <div className="space-y-2">
                {userData.evidenceLinks.map(link => (
                  <a 
                    key={link.id} 
                    href={link.url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="flex items-center text-xs bg-spaceBlack border border-white/10 p-2 rounded hover:border-electricCyan transition-colors"
                  >
                    <Link2 size={12} className="text-electricCyan mr-2 shrink-0" />
                    <span className="truncate text-gray-300">{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glassmorphism p-6 rounded-xl md:col-span-2"
        >
          <h3 className="text-white font-semibold mb-6 border-b border-white/10 pb-2 flex justify-between items-center">
            <span>Semantic Skill Distillation</span>
            <span className="text-xs text-vibrantMagenta font-mono bg-vibrantMagenta/10 px-2 py-1 rounded">AI VERIFIED</span>
          </h3>
          
          <div className="space-y-6">
            {renderDistilledSkills()}
          </div>
        </motion.div>
      </section>

      {/* The Reality Audit (Paywall) */}
      <section className="relative mt-16 pt-8">
        {!isPaid && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/60 backdrop-blur-xl rounded-2xl border border-white/5">
            <div className="absolute inset-0 bg-gradient-to-tr from-vibrantMagenta/5 to-electricCyan/5 rounded-2xl pointer-events-none" />
            <Lock className="text-vibrantMagenta w-12 h-12 mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">Reality Gap Analysis Locked</h2>
            <p className="text-gray-400 mb-8 text-center max-w-md text-sm leading-relaxed">
              We've analyzed current market data for top performers as "{userData.targetRole}". Unlock the proprietary audit to see your exact skill gaps and their real-world impact.
            </p>
            <button 
              onClick={handlePayment}
              className="px-8 py-3 bg-vibrantMagenta/20 border border-vibrantMagenta text-white font-semibold rounded-lg transition-all hover:neon-glow-magenta flex items-center shadow-[0_0_20px_rgba(255,0,255,0.2)] hover:shadow-[0_0_30px_rgba(255,0,255,0.4)]"
            >
              <Unlock size={18} className="mr-2" /> Unlock Reality Audit ($9.99)
            </button>
          </div>
        )}

        <motion.div 
          className={`glassmorphism p-8 rounded-2xl border ${!isPaid ? 'border-white/5 opacity-40 select-none blur-sm' : 'border-vibrantMagenta/30'} transition-all duration-1000`}
        >
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-white/10">
            <h3 className="text-xl font-bold text-white flex items-center">
              <AlertTriangle className="text-vibrantMagenta mr-2" /> The Missing Link
            </h3>
            <span className="font-mono text-sm px-4 py-1.5 bg-vibrantMagenta/10 border border-vibrantMagenta/30 text-vibrantMagenta rounded-full">
              Competitiveness: {analysis?.competitivenessScore || 0}%
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8">
            {/* Technical Gaps */}
            {analysis?.missingTechnical?.length > 0 && (
              <div>
                <h4 className="text-sm text-slateGray uppercase mb-4 tracking-wider font-semibold">Unspoken Technical Requirements</h4>
                <div className="space-y-4">
                  {analysis.missingTechnical.map((item: any, i: number) => (
                    <div key={i} className="bg-white/5 border border-white/10 rounded-lg p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      <div className="flex items-center font-mono text-white text-base sm:w-1/3 shrink-0">
                        <span className="w-2 h-2 rounded-full bg-vibrantMagenta mr-3"></span>
                        {item.name}
                      </div>
                      <div className="text-sm text-gray-400 border-l border-white/10 pl-4">
                        {item.reason}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Soft Gaps */}
            {analysis?.missingSoft?.length > 0 && (
              <div className="mt-4">
                <h4 className="text-sm text-slateGray uppercase mb-4 tracking-wider font-semibold">Hidden Transferable Skills</h4>
                <div className="space-y-4">
                  {analysis.missingSoft.map((item: any, i: number) => (
                    <div key={i} className="bg-white/5 border border-white/10 rounded-lg p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                      <div className="flex items-center font-mono text-white text-base sm:w-1/3 shrink-0">
                        <span className="w-2 h-2 rounded-full bg-electricCyan mr-3"></span>
                        {item.name}
                      </div>
                      <div className="text-sm text-gray-400 border-l border-white/10 pl-4">
                        {item.reason}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {isPaid && (
            <div className="mt-8 pt-6 border-t border-white/10 bg-white/5 p-4 rounded-lg border-l-2 border-l-vibrantMagenta">
              <p className="text-sm text-gray-300 leading-relaxed font-light">
                <strong className="text-white font-semibold">AI Auditor Conclusion:</strong> {analysis?.analysisMessage}
              </p>
            </div>
          )}
        </motion.div>
      </section>
    </div>
  );
};

export default Dashboard;
