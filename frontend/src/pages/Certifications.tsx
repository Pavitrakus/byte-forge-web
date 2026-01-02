import { useState, useRef } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Download, Search, Users, Award } from 'lucide-react';
import CertificatePreview, { type CertificateOptions } from '../components/CertificatePreview';
import TeamCertificatePreview from '../components/TeamCertificatePreview';
import PageTransition from '../components/PageTransition';
import participantsData from '../assets/participants.json';

interface Participant {
  type: string;
  regId: string;
  name: string;
  cls?: string;
  institution: string;
  phone: string;
  teamName?: string;
  amount: string;
  status: string;
}

// ──── TEAM MEMBER DATA WITH UNIQUE IDs & PERSONAL NOTES ────
const teamMembers = [
  { id: 'BF-TM-7K3X9Q', name: 'Krishika Shahdadpuri', role: 'Event Coordinator', note: "The heartbeat of our events! Keep the energy alive :)" },
  { id: 'BF-TM-2R8M4P', name: 'Sara Gogia', role: 'Hospitality Management', note: "Making everyone feel at home. You're a star :]" },
  { id: 'BF-TM-5W1N6J', name: 'Arsalan Ahsan', role: 'Photography and Videography', note: "Capturing memories that last forever! Great eye ;)" },
  { id: 'BF-TM-9D4H2L', name: 'Krishna Rathaur', role: 'Executive Director', note: "Leading with vision and passion. Absolute legend :))" },
  { id: 'BF-TM-3F7B8V', name: 'Shresth Agarwal', role: 'Financial Administrator & Sponsorships', note: "Keeping the numbers green and spirits high! $$ :)" },
  { id: 'BF-TM-6G2C5T', name: 'Tiya Mittal', role: 'Media and PR', note: "Spreading the word like wildfire. Amazing work :D" },
  { id: 'BF-TM-8A9E1Y', name: 'Aarav Aggarwal', role: 'Production Lead', note: "The maestro behind the scenes! Simply brilliant :]" },
  { id: 'BF-TM-4K6W3S', name: 'Saakshi', role: 'Media', note: "Our voice in the digital world. Keep shining :)" },
  { id: 'BF-TM-1H5R7U', name: 'Abhinav Shukla', role: 'Managing Director', note: "Steering the ship through every storm. Salute! ;)" },
  { id: 'BF-TM-0J8X4D', name: 'Samarth', role: 'Managing Director', note: "Mastermind of the operation! We couldn't do it without you :)" },
];

type CertTab = 'participants' | 'team';

export default function Certifications() {
  const certificateRef = useRef<HTMLDivElement>(null);
  const teamCertRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Participant[]>([]);
  const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);
  const [activeTab, setActiveTab] = useState<CertTab>('participants');

  // Team state
  const [teamSearchQuery, setTeamSearchQuery] = useState('');
  const [teamSearchResults, setTeamSearchResults] = useState<typeof teamMembers>([]);
  const [selectedTeamMember, setSelectedTeamMember] = useState<(typeof teamMembers)[0] | null>(null);
  
  const [options, setOptions] = useState<CertificateOptions>({
    showLogo: true,
    showDate: true,
    showSignatures: true,
    showBorders: true,
    theme: 'minecraft',
  });

  // ──── PARTICIPANT SEARCH ────
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim().toLowerCase();
    if (!query) {
      setSearchResults([]);
      setSelectedParticipant(null);
      return;
    }

    const results = (participantsData as Participant[]).filter(p => {
      // Users cannot search by name. Only Reg ID, Team Name, or Phone.
      const matchRegId = p.regId.toLowerCase().includes(query);
      const matchPhone = p.phone.toLowerCase().includes(query);
      const matchTeam = p.teamName && p.teamName.toLowerCase().includes(query);
      return matchRegId || matchPhone || matchTeam;
    });

    setSearchResults(results);
    if (results.length > 0) {
      setSelectedParticipant(results[0]);
    } else {
      setSelectedParticipant(null);
    }
  };

  // ──── TEAM SEARCH ────
  const handleTeamSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = teamSearchQuery.trim().toLowerCase();
    if (!query) {
      setTeamSearchResults([]);
      setSelectedTeamMember(null);
      return;
    }

    const results = teamMembers.filter(m => {
      const matchId = m.id.toLowerCase().includes(query);
      const matchName = m.name.toLowerCase().includes(query);
      const matchRole = m.role.toLowerCase().includes(query);
      return matchId || matchName || matchRole;
    });

    setTeamSearchResults(results);
    if (results.length > 0) {
      setSelectedTeamMember(results[0]);
    } else {
      setSelectedTeamMember(null);
    }
  };

  // ──── DOWNLOAD PARTICIPANT ────
  const handleDownload = async (participantToDownload: Participant | null = selectedParticipant) => {
    if (!certificateRef.current || !participantToDownload) return;
    setIsGenerating(true);

    try {
      const element = certificateRef.current;
      
      // Temporarily remove scaling to guarantee a pristine, uncropped 1000x700 capture
      const wrapper = element.parentElement;
      const originalClassName = wrapper ? wrapper.className : '';
      if (wrapper) {
        wrapper.className = ''; 
        wrapper.style.transform = 'scale(1)';
      }
      
      // Give DOM a tick to layout
      await new Promise(r => setTimeout(r, 50));

      const canvas = await html2canvas(element, {
        scale: 3, // Ultra-high resolution for printing
        backgroundColor: options.theme === 'minecraft' ? '#3E2723' : '#050505',
        logging: false,
        useCORS: true,
        allowTaint: true,
      });

      // Restore scaling
      if (wrapper) {
        wrapper.className = originalClassName;
        wrapper.style.transform = '';
      }

      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      
      // Match exact aspect ratio and size of the component
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [1000, 700],
      });
      
      pdf.addImage(imgData, 'JPEG', 0, 0, 1000, 700);
      pdf.save(`Execron_1.0_Certificate_${participantToDownload.name.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('Failed to generate PDF', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  // ──── DOWNLOAD TEAM MEMBER ────
  const handleTeamDownload = async (member: (typeof teamMembers)[0] | null = selectedTeamMember) => {
    if (!teamCertRef.current || !member) return;
    setIsGenerating(true);

    try {
      const element = teamCertRef.current;

      // Temporarily remove scaling to guarantee a pristine, uncropped 1000x700 capture
      const wrapper = element.parentElement;
      const originalClassName = wrapper ? wrapper.className : '';
      if (wrapper) {
        wrapper.className = ''; 
        wrapper.style.transform = 'scale(1)';
      }
      
      // Give DOM a tick to layout
      await new Promise(r => setTimeout(r, 50));

      const canvas = await html2canvas(element, {
        scale: 3, // Ultra-high resolution for printing
        backgroundColor: '#FFFFFF',
        logging: false,
        useCORS: true,
        allowTaint: true,
      });

      // Restore scaling
      if (wrapper) {
        wrapper.className = originalClassName;
        wrapper.style.transform = '';
      }

      const imgData = canvas.toDataURL('image/jpeg', 1.0);
      
      // Match exact aspect ratio and size of the component
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [1000, 700],
      });
      
      pdf.addImage(imgData, 'JPEG', 0, 0, 1000, 700);
      pdf.save(`ByteForge_Team_Certificate_${member.name.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('Failed to generate PDF', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadAll = async () => {
    if (searchResults.length === 0) return;
    setIsGenerating(true);
    
    for (const p of searchResults) {
      setSelectedParticipant(p);
      // Wait for React to re-render the preview
      await new Promise(resolve => setTimeout(resolve, 500));
      await handleDownload(p);
    }
    
    setIsGenerating(false);
  };


  const Toggle = ({ label, field }: { label: string, field: keyof CertificateOptions }) => (
    <label className="flex items-center justify-between cursor-pointer p-3 border border-primary/10 rounded-xl hover:bg-primary/5 transition-colors">
      <span className="text-muted lowercase font-mono text-sm">{label}</span>
      <div className="relative">
        <input 
          type="checkbox" 
          className="sr-only" 
          checked={options[field] as boolean}
          onChange={(e) => setOptions(prev => ({ ...prev, [field]: e.target.checked }))}
        />
        <div className={`block w-10 h-6 rounded-full transition-colors ${options[field] ? 'bg-primary' : 'bg-[#333]'}`}></div>
        <div className={`dot absolute left-1 top-1 bg-background w-4 h-4 rounded-full transition-transform ${options[field] ? 'translate-x-4' : 'translate-x-0'}`}></div>
      </div>
    </label>
  );

  return (
    <PageTransition>
      <div className="min-h-screen pt-32 pb-24 px-6 lg:px-16 flex flex-col relative z-10">
        
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row gap-12 items-start">
          
          {/* Customization Sidebar */}
          <div className="w-full md:w-1/3 flex flex-col gap-8 shrink-0">
            <div>
              <h1 className="text-5xl font-playfair italic lowercase tracking-tight mb-2">certifications<span className="text-accent">.</span></h1>
              <p className="text-muted lowercase">Search to generate and download your certificate.</p>
            </div>

            {/* ──── TAB SWITCHER ──── */}
            <div className="flex border border-primary/10 rounded-2xl overflow-hidden">
              <button
                onClick={() => setActiveTab('participants')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-mono lowercase tracking-wider transition-all duration-300 ${
                  activeTab === 'participants'
                    ? 'bg-primary text-background'
                    : 'bg-transparent text-muted hover:text-primary hover:bg-primary/5'
                }`}
              >
                <Award size={16} />
                participants
              </button>
              <button
                onClick={() => setActiveTab('team')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-mono lowercase tracking-wider transition-all duration-300 ${
                  activeTab === 'team'
                    ? 'bg-primary text-background'
                    : 'bg-transparent text-muted hover:text-primary hover:bg-primary/5'
                }`}
              >
                <Users size={16} />
                team
              </button>
            </div>

            {/* ──── PARTICIPANT TAB ──── */}
            {activeTab === 'participants' && (
              <>
                <p className="text-muted lowercase text-xs font-mono">Search by Reg ID, Team Name, or Phone Number.</p>

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="flex gap-2">
                  <input 
                    type="text"
                    placeholder="EX-..., Team, or Phone"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-[#050505] border border-primary/20 rounded-xl px-4 py-3 text-primary outline-none focus:border-primary/50 transition-colors font-mono text-sm"
                  />
                  <button 
                    type="submit"
                    className="bg-primary text-background px-4 py-3 rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    <Search size={20} />
                  </button>
                </form>

                {searchResults.length > 0 && (
                  <div className="p-4 border border-primary/10 rounded-2xl bg-[#050505] flex flex-col gap-3 max-h-[300px] overflow-y-auto custom-scrollbar">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-mono text-xs uppercase tracking-widest text-primary">Search Results ({searchResults.length})</h3>
                      {searchResults.length > 1 && (
                        <button 
                          onClick={handleDownloadAll}
                          disabled={isGenerating}
                          className="text-xs text-accent hover:underline lowercase"
                        >
                          Download All
                        </button>
                      )}
                    </div>
                    {searchResults.map((p, idx) => (
                      <div 
                        key={idx}
                        onClick={() => setSelectedParticipant(p)}
                        className={`p-3 rounded-xl cursor-pointer transition-colors border ${selectedParticipant?.regId === p.regId ? 'border-primary/40 bg-primary/5' : 'border-primary/10 hover:border-primary/30'}`}
                      >
                        <p className="font-playfair italic text-lg leading-none mb-1">{p.name}</p>
                        <div className="flex justify-between items-center text-xs text-muted font-mono">
                          <span>{p.regId}</span>
                          {p.teamName && <span>{p.teamName}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-col gap-3 p-6 border border-primary/10 rounded-3xl bg-[#050505]">
                  <h3 className="font-mono text-xs uppercase tracking-widest text-primary mb-2">Customization Elements</h3>
                  <Toggle label="Show Logo" field="showLogo" />
                  <Toggle label="Show Date" field="showDate" />
                  <Toggle label="Show Signatures" field="showSignatures" />
                  <Toggle label="Show Borders" field="showBorders" />
                  
                  <div className="mt-4 pt-4 border-t border-primary/10">
                    <label className="flex items-center justify-between cursor-pointer p-3 border border-primary/10 rounded-xl hover:bg-primary/5 transition-colors">
                      <span className="text-muted lowercase font-mono text-sm">Theme</span>
                      <select 
                        className="bg-transparent border-none text-primary font-mono text-sm outline-none cursor-pointer"
                        value={options.theme}
                        onChange={(e) => setOptions(prev => ({ ...prev, theme: e.target.value as 'minecraft' | 'dark' }))}
                      >
                        <option value="minecraft">Minecraft</option>
                        <option value="dark">Dark</option>
                      </select>
                    </label>
                  </div>
                </div>

                <button 
                  onClick={() => handleDownload(selectedParticipant)}
                  disabled={isGenerating || !selectedParticipant}
                  className={`w-full py-5 border border-primary/20 flex justify-center items-center gap-3 text-sm lowercase tracking-wide transition-all ${(isGenerating || !selectedParticipant) ? 'opacity-50 cursor-not-allowed bg-primary/10' : 'hover:bg-primary hover:text-background'}`}
                >
                  <Download size={18} />
                  {isGenerating ? 'Generating PDF...' : 'Download Selected as PDF'}
                </button>
              </>
            )}

            {/* ──── TEAM TAB ──── */}
            {activeTab === 'team' && (
              <>
                <p className="text-muted lowercase text-xs font-mono">Search by Unique ID, Name, or Role.</p>

                {/* Team Search Bar */}
                <form onSubmit={handleTeamSearch} className="flex gap-2">
                  <input 
                    type="text"
                    placeholder="BF-TM-..., Name, or Role"
                    value={teamSearchQuery}
                    onChange={(e) => setTeamSearchQuery(e.target.value)}
                    className="flex-1 bg-[#050505] border border-primary/20 rounded-xl px-4 py-3 text-primary outline-none focus:border-primary/50 transition-colors font-mono text-sm"
                  />
                  <button 
                    type="submit"
                    className="bg-primary text-background px-4 py-3 rounded-xl hover:bg-primary/90 transition-colors"
                  >
                    <Search size={20} />
                  </button>
                </form>

                {/* Team Results */}
                {teamSearchResults.length > 0 && (
                  <div className="p-4 border border-primary/10 rounded-2xl bg-[#050505] flex flex-col gap-3 max-h-[300px] overflow-y-auto custom-scrollbar">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-mono text-xs uppercase tracking-widest text-primary">Search Result</h3>
                    </div>
                    {teamSearchResults.map((m, idx) => (
                      <div 
                        key={idx}
                        onClick={() => setSelectedTeamMember(m)}
                        className={`p-3 rounded-xl cursor-pointer transition-colors border ${selectedTeamMember?.id === m.id ? 'border-primary/40 bg-primary/5' : 'border-primary/10 hover:border-primary/30'}`}
                      >
                        <p className="font-playfair italic text-lg leading-none mb-1">{m.name}</p>
                        <div className="flex justify-between items-center text-xs text-muted font-mono">
                          <span>{m.id}</span>
                          <span className="text-accent italic">{m.role}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <button 
                  onClick={() => handleTeamDownload(selectedTeamMember)}
                  disabled={isGenerating || !selectedTeamMember}
                  className={`w-full py-5 mt-4 border border-primary/20 flex justify-center items-center gap-3 text-sm lowercase tracking-wide transition-all ${(isGenerating || !selectedTeamMember) ? 'opacity-50 cursor-not-allowed bg-primary/10' : 'hover:bg-primary hover:text-background'}`}
                >
                  <Download size={18} />
                  {isGenerating ? 'Generating PDF...' : 'Download Team Certificate as PDF'}
                </button>
              </>
            )}
          </div>

          {/* Certificate Preview Area */}
          <div className="w-full md:w-2/3 flex-1 flex flex-col gap-4 items-center">
            <div className="w-full flex justify-between items-center px-4">
              <span className="font-mono text-xs text-muted uppercase tracking-widest">Live Preview</span>
              <span className="font-mono text-xs text-accent uppercase tracking-widest">
                {activeTab === 'team' ? 'Professional Certificate' : 'A4 Landscape'}
              </span>
            </div>
            
            <div className="w-full border border-primary/20 rounded-[2rem] p-4 md:p-8 bg-[#0a0a0a] overflow-x-auto custom-scrollbar flex justify-center shadow-2xl relative min-h-[300px] md:min-h-[500px]">
              
              {/* ──── PARTICIPANT PREVIEW ──── */}
              {activeTab === 'participants' && (
                <>
                  {!selectedParticipant ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-muted">
                      <Search size={48} className="opacity-20 mb-4" />
                      <p className="font-mono text-sm uppercase tracking-widest">Search to preview certificate</p>
                    </div>
                  ) : (
                    <div style={{ transform: 'scale(0.8)', transformOrigin: 'top center', marginBottom: '-140px' }} className="md:transform-none md:mb-0">
                      {/* Mobile falls back to basic scaling via standard CSS if it needs overflow scrolling */}
                      <div className="scale-[0.4] origin-top -mb-[420px] md:scale-100 md:mb-0 transition-transform duration-300">
                        <CertificatePreview 
                          ref={certificateRef}
                          name={selectedParticipant.name}
                          credentialId={selectedParticipant.regId}
                          options={options}
                        />
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* ──── TEAM PREVIEW ──── */}
              {activeTab === 'team' && (
                <>
                  {!selectedTeamMember ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-muted">
                      <Users size={48} className="opacity-20 mb-4" />
                      <p className="font-mono text-sm uppercase tracking-widest text-center px-8">Search ID to preview certificate</p>
                    </div>
                  ) : (
                    <div style={{ transformOrigin: 'top center' }} className="md:mb-0">
                      <div className="scale-[0.32] origin-top -mb-[470px] md:scale-[0.72] md:-mb-[190px] xl:scale-[0.8] xl:-mb-[140px] transition-transform duration-300">
                        <TeamCertificatePreview 
                          ref={teamCertRef}
                          name={selectedTeamMember.name}
                          role={selectedTeamMember.role}
                          credentialId={selectedTeamMember.id}
                          note={selectedTeamMember.note}
                        />
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}
