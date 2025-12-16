'use client';

import { useState, useEffect } from 'react';
import { INSTRUCTIONS } from '@/lib/instructions';

function generateUserId() {
  if (typeof window === 'undefined') return null;
  let userId = localStorage.getItem('yfm_userId');
  if (!userId) {
    userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    localStorage.setItem('yfm_userId', userId);
  }
  return userId;
}


export default function Home() {
  const [userId, setUserId] = useState(null);
  const [view, setView] = useState('input'); // input, action, complete
  const [intent, setIntent] = useState('');
  const [progress, setProgress] = useState(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const id = generateUserId();
    setUserId(id);
    
    // Load progress
    if (id) {
      loadProgress(id);
    }
  }, []);

  async function loadProgress(id) {
    try {
      const res = await fetch(`/api/progress?userId=${id}`);
      const data = await res.json();
      if (data && data.instructions && Array.isArray(data.instructions)) {
        setProgress(data);
        setCurrentStep(data.step || 0);
        if (data.step > 0 && data.step < data.instructions.length) {
          setView('action');
        } else if (data.step >= data.instructions.length) {
          setView('complete');
        }
      }
    } catch (error) {
      console.error('Failed to load progress:', error);
    }
  }

  async function handleSubmitIntent() {
    if (!intent || !userId) return;
    
    // Parse archetype:domain from dropdown value
    const [archetype, domain] = intent.split(':');
    if (!archetype || !domain) {
      alert('Please select a task from the dropdown.');
      return;
    }
    
    // Load instructions directly from INSTRUCTIONS object
    const instructions = INSTRUCTIONS[archetype]?.[domain];
    if (!instructions || !Array.isArray(instructions)) {
      alert('Instructions not found. Please try again.');
      return;
    }
    
    setLoading(true);
    try {
      // Transform instructions to match expected format
      const transformedInstructions = instructions.map(step => ({
        text: step.text,
        proofPrompt: step.proofPrompt,
        proofType: step.proofType
      }));
      
      const progressData = {
        archetype,
        domain,
        step: 0,
        instructions: transformedInstructions
      };
      
      // Save progress to database
      await fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          progress: progressData
        })
      });
      
      setProgress(progressData);
      setCurrentStep(0);
      setView('action');
    } catch (error) {
      console.error('Failed to load instructions:', error);
      alert('Failed to load instructions. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  function handleNextStep() {
    if (!progress || !progress.instructions || !Array.isArray(progress.instructions)) return;
    
    const instructions = progress.instructions;
    const newStep = currentStep + 1;
    setCurrentStep(newStep);
    
    // Update progress in database
    if (userId) {
      fetch('/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          progress: { ...progress, step: newStep }
        })
      }).catch(error => {
        console.error('Failed to save progress:', error);
      });
    }
    
    // Check if we've completed all steps
    if (newStep >= instructions.length) {
      setView('complete');
    } else {
      setView('action');
    }
  }

  async function handleReset() {
    if (!userId) return;
    
    try {
      // Clear progress from database
      await fetch(`/api/progress?userId=${userId}`, {
        method: 'DELETE'
      });
    } catch (error) {
      console.error('Failed to clear progress:', error);
    }
    
    // Reset all state
    setView('input');
    setIntent('');
    setProgress(null);
    setCurrentStep(0);
  }

  return (
    <main className="min-h-screen bg-black text-white p-8 max-w-4xl mx-auto">
      <div className="mb-8 relative">
        <h1 className="text-4xl font-bold mb-2">Your First Move</h1>
        <p className="text-zinc-400 text-lg">One instruction at a time. No planning. No advice. Just action.</p>
        
        {/* Start over button - shown on action and complete views */}
        {(view === 'action' || view === 'complete') && (
          <button
            onClick={handleReset}
            className="absolute top-0 right-0 bg-zinc-800 text-white px-4 py-2 rounded-lg font-bold hover:bg-zinc-700 text-sm"
          >
            ← Start over
          </button>
        )}
      </div>

      {/* Input View */}
      {view === 'input' && (
        <div className="space-y-6">
          <div>
            <label className="block text-xl mb-2">What do you want to do?</label>
            <p className="text-zinc-400 text-sm mb-4">Pick one. No planning. Just action.</p>
            <select
              value={intent}
              onChange={(e) => setIntent(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-4 text-white text-lg focus:outline-none focus:border-zinc-600 appearance-none cursor-pointer"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23ffffff' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 1rem center',
                paddingRight: '3rem'
              }}
            >
              <option value="">-- Select a task --</option>
              
              <optgroup label="Fitness & Health">
                <option value="acquire_tool:fitness">Get in shape</option>
                <option value="remove_blocker:health">Lose weight and get healthy</option>
              </optgroup>
              
              <optgroup label="Dating & Relationships">
                <option value="spend_money:dating">Find a girlfriend/boyfriend</option>
                <option value="spend_money:wardrobe">Improve my style and wardrobe</option>
              </optgroup>
              
              <optgroup label="Career & Money">
                <option value="contact_human:job_search">Get a new job</option>
                <option value="ask_for_money:raise">Ask for a raise</option>
                <option value="burn_ships:career_change">Change careers</option>
                <option value="ask_for_money:freelance">Start freelancing</option>
              </optgroup>
              
              <optgroup label="Creative & Content">
                <option value="acquire_tool:podcast">Start a podcast</option>
                <option value="acquire_tool:music">Make music/produce beats</option>
                <option value="publish_publicly:writing">Start writing online</option>
                <option value="start_ugly_habit:content">Create daily content</option>
              </optgroup>
              
              <optgroup label="Building & Launching">
                <option value="ship_ugly_version:app">Build and ship an app</option>
                <option value="ship_ugly_version:website">Launch a website</option>
                <option value="publish_publicly:business">Start a business</option>
              </optgroup>
              
              <optgroup label="Productivity">
                <option value="remove_blocker:productivity">Stop wasting time on social media</option>
                <option value="commit_schedule:learning">Build a daily learning habit</option>
                <option value="commit_schedule:gym">Start going to the gym daily</option>
              </optgroup>
              
              <optgroup label="Professional Growth">
                <option value="claim_identity:personal_brand">Build my personal brand</option>
                <option value="contact_human:mentorship">Find a mentor</option>
                <option value="learn_by_failing:sales">Get good at sales through rejection</option>
              </optgroup>
            </select>
          </div>
          <button
            onClick={handleSubmitIntent}
            disabled={!intent || loading}
            className="w-full bg-white text-black px-6 py-4 rounded-lg font-bold text-lg hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Loading...' : 'Show me what to do first'}
          </button>
        </div>
      )}

      {/* Action View */}
      {view === 'action' && progress && progress.instructions && Array.isArray(progress.instructions) && progress.instructions[currentStep] && (
        <div className="space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
            <div className="text-zinc-400 text-sm mb-2">Step {currentStep + 1} of {progress.instructions.length}</div>
            <div className="text-2xl font-bold mb-6">
              {progress.instructions[currentStep].text}
            </div>
            <button
              onClick={handleNextStep}
              className="w-full bg-white text-black px-6 py-4 rounded-lg font-bold hover:bg-zinc-200"
            >
              Next step
            </button>
          </div>
        </div>
      )}

      {/* Complete View */}
      {view === 'complete' && (
        <div className="space-y-6 text-center">
          <div className="text-6xl mb-4">✓</div>
          <div className="text-3xl font-bold mb-2">You finished</div>
          <div className="text-xl text-zinc-400 mb-6">
            You completed all {progress?.instructions?.length || 0} steps.
          </div>
          <button
            onClick={handleReset}
            className="w-full bg-white text-black px-6 py-4 rounded-lg font-bold hover:bg-zinc-200 text-lg"
          >
            Start New Task
          </button>
        </div>
      )}

      <footer className="mt-16 pt-8 border-t border-zinc-800 text-center text-zinc-500 text-sm">
        Your First Move • Built for the indecisive
      </footer>
    </main>
  );
}

