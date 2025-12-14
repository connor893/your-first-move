'use client';

import { useState, useEffect } from 'react';

function generateUserId() {
  if (typeof window === 'undefined') return null;
  let userId = localStorage.getItem('yfm_userId');
  if (!userId) {
    userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('yfm_userId', userId);
  }
  return userId;
}

function validateProof(proofText, proofType) {
  if (!proofText || !proofText.trim()) return false;
  
  const text = proofText.trim().toLowerCase();
  
  switch (proofType) {
    case 'order_number':
      return text.length >= 8;
    case 'url':
      return text.startsWith('http://') || text.startsWith('https://');
    case 'screenshot':
      return text.includes('imgur') || text.includes('gyazo') || 
             text.includes('.jpg') || text.includes('.png') || 
             text.includes('.jpeg') || text.startsWith('http');
    case 'text':
      return text.length >= 10;
    case 'email':
      return text.includes('@') && text.includes('.');
    default:
      return text.length >= 5;
  }
}

function getRequiredVerifications(karma) {
  if (karma >= 50) return 1;
  if (karma >= 10) return 2;
  return 3;
}

export default function Home() {
  const [userId, setUserId] = useState(null);
  const [view, setView] = useState('input'); // input, action, waiting, verify, complete
  const [intent, setIntent] = useState('');
  const [progress, setProgress] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [proofText, setProofText] = useState('');
  const [submittedProof, setSubmittedProof] = useState(null);
  const [verificationCount, setVerificationCount] = useState(0);
  const [queue, setQueue] = useState([]);
  const [karma, setKarma] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const id = generateUserId();
    setUserId(id);
    
    // Load progress
    if (id) {
      loadProgress(id);
      loadKarma(id);
    }
  }, []);

  useEffect(() => {
    if (submittedProof && view === 'waiting') {
      loadQueue();
      const interval = setInterval(() => {
        checkProofStatus(submittedProof.id);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [submittedProof, view]);

  async function loadProgress(id) {
    try {
      const res = await fetch(`/api/progress?userId=${id}`);
      const data = await res.json();
      if (data) {
        setProgress(data);
        setCurrentStep(data.step || 0);
        if (data.step > 0) {
          setView('action');
        }
      }
    } catch (error) {
      console.error('Failed to load progress:', error);
    }
  }

  async function loadKarma(id) {
    try {
      const res = await fetch(`/api/karma?userId=${id}`);
      const data = await res.json();
      if (data.karma !== undefined) {
        setKarma(data.karma);
      }
    } catch (error) {
      console.error('Failed to load karma:', error);
    }
  }

  async function handleSubmitIntent() {
    if (!intent.trim() || !userId) return;
    
    setLoading(true);
    try {
      const res = await fetch('/api/classify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ intent, userId })
      });
      
      const data = await res.json();
      setProgress(data);
      setCurrentStep(0);
      setView('action');
    } catch (error) {
      console.error('Failed to classify:', error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmitProof() {
    if (!progress || !userId) return;
    
    const currentInstruction = progress.instructions.steps[currentStep];
    if (!validateProof(proofText, currentInstruction.proofType)) {
      alert('Invalid proof. Check the format and try again.');
      return;
    }
    
    setLoading(true);
    try {
      const res = await fetch('/api/submit-proof', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          step: currentStep,
          instruction: currentInstruction.instruction,
          proofText
        })
      });
      
      const data = await res.json();
      setSubmittedProof(data);
      setVerificationCount(0);
      setProofText('');
      setView('waiting');
      loadQueue();
    } catch (error) {
      console.error('Failed to submit proof:', error);
    } finally {
      setLoading(false);
    }
  }

  async function checkProofStatus(proofId) {
    try {
      const res = await fetch(`/api/proof-status?proofId=${proofId}`);
      const data = await res.json();
      
      if (data.proof) {
        const approves = data.proof.verifications.filter(v => v.vote === 'approve').length;
        setVerificationCount(approves);
        
        if (data.status === 'verified') {
          // Move to next step
          const newStep = currentStep + 1;
          setCurrentStep(newStep);
          
          // Update progress
          await fetch('/api/progress', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              userId,
              progress: { ...progress, step: newStep }
            })
          });
          
          if (newStep >= progress.instructions.steps.length) {
            setView('complete');
          } else {
            setView('action');
          }
          setSubmittedProof(null);
        } else if (data.status === 'rejected') {
          alert('Your proof was rejected. Try again.');
          setView('action');
          setSubmittedProof(null);
        }
      }
    } catch (error) {
      console.error('Failed to check proof status:', error);
    }
  }

  async function loadQueue() {
    if (!userId) return;
    try {
      const res = await fetch(`/api/queue?userId=${userId}`);
      const data = await res.json();
      setQueue(data || []);
    } catch (error) {
      console.error('Failed to load queue:', error);
    }
  }

  async function handleVote(proofId, vote) {
    if (!userId) return;
    
    setLoading(true);
    try {
      const res = await fetch('/api/vote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, proofId, vote })
      });
      
      const data = await res.json();
      if (data.success) {
        setKarma(data.newKarma);
        loadQueue();
      }
    } catch (error) {
      console.error('Failed to vote:', error);
    } finally {
      setLoading(false);
    }
  }

  const requiredVerifications = getRequiredVerifications(karma);

  return (
    <main className="min-h-screen bg-black text-white p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Your First Move</h1>
        <p className="text-zinc-400 text-lg">One instruction at a time. No planning. No advice. Just action.</p>
      </div>

      {/* Input View */}
      {view === 'input' && (
        <div className="space-y-6">
          <div>
            <label className="block text-xl mb-4">What do you want to do?</label>
            <textarea
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
              placeholder="I want to get in shape..."
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-4 text-white text-lg focus:outline-none focus:border-zinc-600 min-h-[200px]"
            />
          </div>
          <button
            onClick={handleSubmitIntent}
            disabled={!intent.trim() || loading}
            className="w-full bg-white text-black px-6 py-4 rounded-lg font-bold text-lg hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Loading...' : 'Start'}
          </button>
        </div>
      )}

      {/* Action View */}
      {view === 'action' && progress && (
        <div className="space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
            <div className="text-zinc-400 text-sm mb-2">Step {currentStep + 1} of {progress.instructions.steps.length}</div>
            <div className="text-2xl font-bold mb-4">
              {progress.instructions.steps[currentStep].instruction}
            </div>
            <div className="text-zinc-300 mb-4">
              {progress.instructions.steps[currentStep].proofPrompt}
            </div>
            <textarea
              value={proofText}
              onChange={(e) => setProofText(e.target.value)}
              placeholder="Paste your proof here..."
              className="w-full bg-black border border-zinc-700 rounded-lg p-4 text-white focus:outline-none focus:border-zinc-500 min-h-[120px]"
            />
            <button
              onClick={handleSubmitProof}
              disabled={!proofText.trim() || loading}
              className="mt-4 w-full bg-white text-black px-6 py-4 rounded-lg font-bold hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Submitting...' : 'Submit Proof'}
            </button>
          </div>
          <div className="text-zinc-500 text-sm">
            Karma: {karma} ⭐
          </div>
        </div>
      )}

      {/* Waiting View */}
      {view === 'waiting' && submittedProof && (
        <div className="space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 text-center">
            <div className="text-4xl mb-4">⏳</div>
            <div className="text-2xl font-bold mb-2">Waiting for verification</div>
            <div className="text-xl mb-4">
              {verificationCount} / {requiredVerifications} verifications
            </div>
            <div className="text-zinc-400 text-sm">
              Verify others while you wait. You'll earn karma.
            </div>
          </div>
          
          <div>
            <button
              onClick={loadQueue}
              className="w-full bg-zinc-800 text-white px-6 py-4 rounded-lg font-bold hover:bg-zinc-700 mb-4"
            >
              Verify Others
            </button>
            {queue.length > 0 && (
              <div className="space-y-4">
                {queue.slice(0, 3).map((proof) => (
                  <div key={proof.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
                    <div className="text-sm text-zinc-400 mb-2">Step {proof.step + 1}</div>
                    <div className="mb-2">{proof.instruction}</div>
                    <div className="text-sm text-zinc-500 mb-3">Proof: {proof.proofText.substring(0, 100)}...</div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleVote(proof.id, 'approve')}
                        disabled={loading}
                        className="flex-1 bg-success text-white px-4 py-2 rounded font-bold hover:bg-green-700 disabled:opacity-50"
                      >
                        ✓ Approve
                      </button>
                      <button
                        onClick={() => handleVote(proof.id, 'reject')}
                        disabled={loading}
                        className="flex-1 bg-danger text-white px-4 py-2 rounded font-bold hover:bg-red-700 disabled:opacity-50"
                      >
                        ❌ Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Verify View */}
      {view === 'verify' && (
        <div className="space-y-6">
          <div className="text-2xl font-bold mb-4">Verify Proofs</div>
          <button
            onClick={loadQueue}
            className="w-full bg-zinc-800 text-white px-6 py-4 rounded-lg font-bold hover:bg-zinc-700 mb-4"
          >
            Refresh Queue
          </button>
          {queue.length === 0 ? (
            <div className="text-center text-zinc-500 py-8">
              No proofs to verify. Check back later.
            </div>
          ) : (
            <div className="space-y-4">
              {queue.map((proof) => (
                <div key={proof.id} className="bg-zinc-900 border border-zinc-800 rounded-lg p-4">
                  <div className="text-sm text-zinc-400 mb-2">Step {proof.step + 1}</div>
                  <div className="mb-2 font-semibold">{proof.instruction}</div>
                  <div className="text-sm text-zinc-300 mb-3">Proof: {proof.proofText}</div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleVote(proof.id, 'approve')}
                      disabled={loading}
                      className="flex-1 bg-success text-white px-4 py-2 rounded font-bold hover:bg-green-700 disabled:opacity-50"
                    >
                      ✓ Approve
                    </button>
                    <button
                      onClick={() => handleVote(proof.id, 'reject')}
                      disabled={loading}
                      className="flex-1 bg-danger text-white px-4 py-2 rounded font-bold hover:bg-red-700 disabled:opacity-50"
                    >
                      ❌ Reject
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Complete View */}
      {view === 'complete' && (
        <div className="space-y-6 text-center">
          <div className="text-6xl mb-4">✓</div>
          <div className="text-3xl font-bold mb-2">You finished</div>
          <div className="text-xl text-zinc-400 mb-6">
            You completed all {progress?.instructions.steps.length} steps.
          </div>
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
            <div className="text-2xl font-bold mb-2">Your Karma</div>
            <div className="text-4xl">{karma} ⭐</div>
          </div>
          <button
            onClick={() => {
              setView('input');
              setIntent('');
              setProgress(null);
              setCurrentStep(0);
            }}
            className="w-full bg-white text-black px-6 py-4 rounded-lg font-bold hover:bg-zinc-200"
          >
            Start New Goal
          </button>
        </div>
      )}

      <footer className="mt-16 pt-8 border-t border-zinc-800 text-center text-zinc-500 text-sm">
        Your First Move • Built for the indecisive
      </footer>
    </main>
  );
}

