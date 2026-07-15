import React, { useState, useMemo } from 'react';
import { 
  Heart, Shield, User, Clock, CheckCircle2, AlertTriangle, 
  Send, MessageCircle, MoreVertical, ShieldAlert, ArrowRight,
  Info, Activity, MailOpen, UserCheck, X, ChevronRight, CheckCheck, RefreshCcw
} from 'lucide-react';

// --- MOCK DATA ---
const PROFILES = [
  {
    id: 'p1',
    name: 'Priya S.',
    age: 28,
    height: "5'5\"",
    location: 'Mumbai, India',
    profession: 'Software Engineer',
    education: 'B.Tech',
    activeStatus: 'Active today',
    activityLevel: 'high', // high, medium, low
    replyRate: '85%',
    initials: 'PS',
    color: 'bg-brand-pink/20 text-brand-pink',
  },
  {
    id: 'p2',
    name: 'Neha R.',
    age: 27,
    height: "5'4\"",
    location: 'Delhi, India',
    profession: 'Marketing Director',
    education: 'MBA',
    activeStatus: 'Active this week',
    activityLevel: 'medium',
    replyRate: '45%',
    initials: 'NR',
    color: 'bg-brand-blue/20 text-brand-blue',
  },
  {
    id: 'p3',
    name: 'Anjali M.',
    age: 29,
    height: "5'6\"",
    location: 'Bangalore, India',
    profession: 'Product Manager',
    education: 'M.S. Design',
    activeStatus: 'Inactive 6+ months',
    activityLevel: 'low',
    replyRate: '<10%',
    initials: 'AM',
    color: 'bg-gray-200 text-gray-500',
  }
];

const VIP_DATA = {
  initialRM: { name: 'Arbaz K.', initials: 'AK', role: 'Senior RM' },
  newRM: { name: 'Vikram S.', initials: 'VS', role: 'Escalation RM' },
  promisedMatches: 3,
  deliveredMatches: 2,
};

// --- COMPONENTS ---

// Tab 1: Profile Activity Signals
const ProfileActivityTab = ({ isAfter }) => {
  // Before State
  const [beforeReqState, setBeforeReqState] = useState('idle'); // idle, sent, no-response
  const handleBeforeSend = () => {
    setBeforeReqState('sent');
  };
  const handleBeforeSimulate = () => {
    setBeforeReqState('no-response');
  };

  // After State
  const [selectedProfileId, setSelectedProfileId] = useState(null);
  const [showWarning, setShowWarning] = useState(false);
  const [sentRequests, setSentRequests] = useState({});

  const handleAfterSend = (profile) => {
    if (profile.activityLevel === 'low' && !showWarning) {
      setSelectedProfileId(profile.id);
      setShowWarning(true);
    } else {
      setSentRequests(prev => ({ ...prev, [profile.id]: true }));
      setShowWarning(false);
    }
  };

  const activeProfile = useMemo(() => PROFILES.find(p => p.id === selectedProfileId), [selectedProfileId]);

  return (
    <div className="flex flex-col h-full animate-fade-in relative">
      <div className="flex-1 overflow-y-auto px-4 pb-24 pt-4 space-y-4 no-scrollbar">
        {!isAfter ? (
          // BEFORE STATE
          <div className="space-y-6 animate-slide-up">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex gap-4">
                <div className="w-20 h-20 bg-gray-200 rounded-xl flex items-center justify-center text-gray-400 font-medium text-xl">
                  {PROFILES[2].initials}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">{PROFILES[2].name}</h3>
                  <p className="text-sm text-gray-500">{PROFILES[2].age} yrs • {PROFILES[2].height}</p>
                  <p className="text-sm text-gray-500">{PROFILES[2].location}</p>
                  <p className="text-sm text-gray-500 mt-1">{PROFILES[2].profession}</p>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-50 flex gap-2">
                <button 
                  onClick={beforeReqState === 'idle' ? handleBeforeSend : undefined}
                  className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
                    beforeReqState === 'idle' ? 'bg-brand-pink text-white' : 
                    beforeReqState === 'sent' ? 'bg-green-50 text-green-700' :
                    'bg-gray-100 text-gray-400'
                  }`}
                >
                  {beforeReqState === 'idle' && 'Send Interest'}
                  {beforeReqState === 'sent' && 'Request Sent'}
                  {beforeReqState === 'no-response' && 'No Response'}
                </button>
              </div>
            </div>

            {beforeReqState === 'sent' && (
              <div className="bg-blue-50 text-brand-blue p-4 rounded-xl flex items-start gap-3 animate-fade-in">
                <Info className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium">Waiting for response</p>
                  <p className="mt-1 opacity-80">You sent an interest. Most members respond within 48 hours if active.</p>
                  <button 
                    onClick={handleBeforeSimulate}
                    className="mt-3 px-4 py-2 bg-white text-brand-blue rounded-lg text-xs font-semibold shadow-sm w-full"
                  >
                    Simulate 7 days passing
                  </button>
                </div>
              </div>
            )}

            {beforeReqState === 'no-response' && (
              <div className="bg-gray-50 p-4 rounded-xl text-center space-y-2 animate-fade-in border border-gray-100">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center mx-auto text-gray-400">
                  <Clock className="w-6 h-6" />
                </div>
                <h4 className="font-medium text-gray-700">Request Expired</h4>
                <p className="text-xs text-gray-500">The member didn't respond in time. Your request has been cancelled.</p>
                <button 
                  onClick={() => setBeforeReqState('idle')}
                  className="mt-2 text-xs text-brand-pink font-medium flex items-center justify-center gap-1 mx-auto"
                >
                  <RefreshCcw className="w-3 h-3" /> Try again
                </button>
              </div>
            )}
          </div>
        ) : (
          // AFTER STATE
          <div className="space-y-4 animate-slide-up">
            {PROFILES.map((profile) => (
              <div key={profile.id} className="bg-white rounded-2xl p-4 shadow-sm border border-transparent hover:border-brand-pink/20 transition-colors">
                <div className="flex gap-4">
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center font-semibold text-lg ${profile.color}`}>
                    {profile.initials}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h3 className="font-semibold text-gray-900">{profile.name}</h3>
                      {profile.activityLevel === 'high' && (
                        <span className="text-[10px] font-semibold px-2 py-1 bg-green-50 text-green-700 rounded-md flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                          Online
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500">{profile.age} yrs • {profile.location}</p>
                    
                    <div className="flex flex-wrap gap-2 mt-2">
                      <div className={`text-[10px] px-2 py-1 rounded-md flex items-center gap-1 font-medium
                        ${profile.activityLevel === 'high' ? 'bg-blue-50 text-brand-blue' : 
                          profile.activityLevel === 'medium' ? 'bg-blue-50/50 text-brand-blue/80' : 
                          'bg-amber-50 text-amber-600'}`}
                      >
                        <Clock className="w-3 h-3" />
                        {profile.activeStatus}
                      </div>
                      <div className="text-[10px] px-2 py-1 rounded-md bg-gray-50 text-gray-600 flex items-center gap-1">
                        <MessageCircle className="w-3 h-3" />
                        Responds to {profile.replyRate}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-gray-50 flex gap-2">
                  <button 
                    onClick={() => handleAfterSend(profile)}
                    disabled={sentRequests[profile.id]}
                    className={`flex-1 py-2.5 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2 ${
                      sentRequests[profile.id] 
                        ? 'bg-green-50 text-green-700'
                        : 'bg-brand-pink/10 text-brand-pink hover:bg-brand-pink hover:text-white'
                    }`}
                  >
                    {sentRequests[profile.id] ? (
                      <><CheckCircle2 className="w-4 h-4" /> Sent</>
                    ) : (
                      'Send Interest'
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Warning Overlay */}
      {showWarning && activeProfile && (
        <div className="absolute inset-0 z-10 flex items-end p-4 animate-fade-in bg-black/5">
          <div className="bg-white rounded-2xl p-5 shadow-xl w-full border border-amber-100 animate-slide-up">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center text-amber-500 shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">Low Activity Profile</h4>
                <p className="text-sm text-gray-600 mt-1">
                  {activeProfile.name} hasn't been active in over 6 months and rarely responds.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setShowWarning(false)}
                className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-medium text-sm"
              >
                Cancel
              </button>
              <button 
                onClick={() => handleAfterSend(activeProfile)}
                className="flex-1 py-2.5 bg-brand-pink text-white rounded-xl font-medium text-sm"
              >
                Send Anyway
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#FDF9FA] via-[#FDF9FA] to-transparent pt-12 pb-6">
        <div className="bg-brand-blue/5 border border-brand-blue/10 rounded-xl p-3 text-xs text-brand-blue font-medium text-center">
          {isAfter 
            ? "After: Informed choice on every connection based on activity data."
            : "Before: Blind connection requests with no way to know activity."}
        </div>
      </div>
    </div>
  );
};

// Tab 2: VIP Accountability
const VIPTab = ({ isAfter }) => {
  const [daysPassed, setDaysPassed] = useState(2);
  
  // Before State
  const [escalationStep, setEscalationStep] = useState(0);

  const threshold = 7;
  const isEscalated = daysPassed > threshold;
  const currentRM = isEscalated ? VIP_DATA.newRM : VIP_DATA.initialRM;

  return (
    <div className="flex flex-col h-full animate-fade-in relative">
      <div className="flex-1 overflow-y-auto px-4 pb-24 pt-4 space-y-4 no-scrollbar">
        {!isAfter ? (
          // BEFORE STATE
          <div className="space-y-4 animate-slide-up">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 font-medium">
                  {VIP_DATA.initialRM.initials}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Your VIP Service</h3>
                  <p className="text-sm text-gray-500">Relationship Manager: {VIP_DATA.initialRM.name}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 min-h-[300px] flex flex-col">
              <h4 className="text-sm font-semibold text-gray-900 border-b border-gray-50 pb-3 mb-4">Support Chat</h4>
              
              <div className="flex-1 space-y-4 flex flex-col justify-end pb-4">
                {escalationStep >= 0 && (
                  <div className="flex justify-end animate-fade-in">
                    <div className="bg-brand-pink text-white rounded-2xl rounded-tr-sm px-4 py-2 max-w-[85%] text-sm">
                      Hi Arbaz, I haven't received any matches this week. Can you check?
                      <div className="text-[10px] text-pink-200 text-right mt-1 flex items-center justify-end gap-1">
                        Mon, 10:00 AM <CheckCheck className="w-3 h-3 text-pink-200" />
                      </div>
                    </div>
                  </div>
                )}
                
                {escalationStep >= 1 && (
                  <div className="flex justify-end animate-fade-in">
                    <div className="bg-brand-pink text-white rounded-2xl rounded-tr-sm px-4 py-2 max-w-[85%] text-sm">
                      Hello? Any updates? It's been 5 days.
                      <div className="text-[10px] text-pink-200 text-right mt-1 flex items-center justify-end gap-1">
                        Sat, 09:30 AM <CheckCheck className="w-3 h-3 text-pink-200" />
                      </div>
                    </div>
                  </div>
                )}

                {escalationStep >= 2 && (
                  <div className="flex justify-end animate-fade-in">
                    <div className="bg-brand-pink text-white rounded-2xl rounded-tr-sm px-4 py-2 max-w-[85%] text-sm">
                      This is frustrating. I'm paying for VIP service and getting no response.
                      <div className="text-[10px] text-pink-200 text-right mt-1 flex items-center justify-end gap-1">
                        Today, 11:15 AM <CheckCheck className="w-3 h-3 text-gray-300" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {escalationStep < 2 && (
                <button 
                  onClick={() => setEscalationStep(prev => prev + 1)}
                  className="w-full py-2 bg-gray-100 text-brand-blue rounded-xl text-sm font-medium"
                >
                  Simulate passing days
                </button>
              )}
            </div>
          </div>
        ) : (
          // AFTER STATE
          <div className="space-y-4 animate-slide-up">
            
            {isEscalated && (
              <div className="bg-brand-blue/10 border border-brand-blue/20 rounded-2xl p-4 flex gap-3 animate-slide-up">
                <div className="bg-brand-blue text-white rounded-full w-8 h-8 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-brand-blue">Automatic Reassignment</h4>
                  <p className="text-xs text-brand-blue/80 mt-1">
                    Your previous RM didn't make contact in {daysPassed} days. We've assigned <b>{VIP_DATA.newRM.name}</b> to ensure premium service.
                  </p>
                </div>
              </div>
            )}

            <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-pink/5 rounded-bl-[100px] -z-10"></div>
              
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider mb-1">Assigned RM</p>
                  <h3 className="font-semibold text-gray-900 text-lg">{currentRM.name}</h3>
                  <p className="text-sm text-brand-blue flex items-center gap-1 mt-0.5">
                    <Shield className="w-3.5 h-3.5" /> {currentRM.role}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-brand-pink/20 to-brand-blue/20 rounded-full flex items-center justify-center text-brand-blue font-bold shadow-sm">
                  {currentRM.initials}
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600 font-medium">Matches Delivered (Weekly)</span>
                    <span className="text-gray-900 font-semibold">{VIP_DATA.deliveredMatches}/{VIP_DATA.promisedMatches}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-brand-pink rounded-full transition-all duration-500"
                      style={{ width: `${(VIP_DATA.deliveredMatches / VIP_DATA.promisedMatches) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-gray-50 flex items-center justify-between border border-gray-100">
                  <div className="flex items-center gap-2">
                    <Clock className={`w-4 h-4 ${isEscalated ? 'text-amber-500' : 'text-green-500'}`} />
                    <span className="text-sm font-medium text-gray-700">Last Contact</span>
                  </div>
                  <span className={`text-sm font-bold ${isEscalated ? 'text-amber-500' : 'text-green-600'}`}>
                    {daysPassed} days ago
                  </span>
                </div>
              </div>
            </div>

            {!isEscalated && (
              <button 
                onClick={() => setDaysPassed(prev => prev + 3)}
                className="w-full py-3 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-semibold shadow-sm hover:bg-gray-50 flex items-center justify-center gap-2 transition-all"
              >
                Simulate +3 days passing <ArrowRight className="w-4 h-4" />
              </button>
            )}
            
            {isEscalated && (
              <button 
                onClick={() => setDaysPassed(1)}
                className="w-full py-3 bg-white border border-gray-200 text-gray-700 rounded-xl text-sm font-semibold shadow-sm hover:bg-gray-50 flex items-center justify-center gap-2 transition-all"
              >
                Reset Dashboard <RefreshCcw className="w-4 h-4" />
              </button>
            )}

          </div>
        )}
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-[#FDF9FA] via-[#FDF9FA] to-transparent pt-12 pb-6">
        <div className="bg-brand-blue/5 border border-brand-blue/10 rounded-xl p-3 text-xs text-brand-blue font-medium text-center">
          {isAfter 
            ? "After: The system flags SLA breaches and reassigns automatically."
            : "Before: Customer must manually notice and escalate silence."}
        </div>
      </div>
    </div>
  );
};


export default function App() {
  const [activeTab, setActiveTab] = useState('signals'); // 'signals' | 'vip'
  const [isAfter, setIsAfter] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans selection:bg-brand-pink/20">
      {/* Mobile Device Frame */}
      <div className="w-full max-w-sm h-[800px] max-h-[90vh] bg-[#FDF9FA] rounded-[2rem] shadow-2xl overflow-hidden flex flex-col relative border-8 border-gray-900">
        
        {/* Header */}
        <header className="px-5 pt-10 pb-4 bg-white sticky top-0 z-20 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-pink rounded-full flex items-center justify-center">
                <Heart className="w-4 h-4 text-white fill-white" />
              </div>
              <span className="font-bold text-xl text-gray-900 tracking-tight">Shaadi.com</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600">
              <User className="w-4 h-4" />
            </div>
          </div>

          {/* Global Before/After Toggle */}
          <div className="bg-gray-100 p-1 rounded-xl flex items-center mb-5 relative">
            <div 
              className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white rounded-lg shadow-sm transition-all duration-300 ease-spring ${
                isAfter ? 'left-[calc(50%+2px)]' : 'left-1'
              }`}
            />
            <button 
              onClick={() => setIsAfter(false)}
              className={`relative z-10 flex-1 py-2 text-sm font-semibold transition-colors ${!isAfter ? 'text-gray-900' : 'text-gray-500'}`}
            >
              Current Gap
            </button>
            <button 
              onClick={() => setIsAfter(true)}
              className={`relative z-10 flex-1 py-2 text-sm font-semibold transition-colors flex items-center justify-center gap-1 ${isAfter ? 'text-brand-pink' : 'text-gray-500'}`}
            >
              Trust Layer
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('signals')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'signals' 
                  ? 'bg-brand-blue text-white shadow-md' 
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              Activity Signals
            </button>
            <button
              onClick={() => setActiveTab('vip')}
              className={`flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                activeTab === 'vip' 
                  ? 'bg-brand-blue text-white shadow-md' 
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              VIP Accountability
            </button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 relative overflow-hidden bg-[#FDF9FA]">
          {activeTab === 'signals' ? (
            <ProfileActivityTab isAfter={isAfter} />
          ) : (
            <VIPTab isAfter={isAfter} />
          )}
        </main>
        
        {/* Device Notch Simulation (Visual only) */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-gray-900 rounded-b-2xl z-50"></div>
      </div>
    </div>
  );
}
