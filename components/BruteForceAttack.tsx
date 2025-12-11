import React, { useState, useCallback, useRef, useEffect } from 'react';
import { AttackStatus, AttackResult } from '../types';
import { sleep } from '../services/passwordService';

interface BruteForceAttackProps {
  password: string;
}

const BruteForceAttack: React.FC<BruteForceAttackProps> = ({ password }) => {
  const [status, setStatus] = useState<AttackStatus>(AttackStatus.Idle);
  const [result, setResult] = useState<AttackResult | null>(null);
  const [currentAttempt, setCurrentAttempt] = useState('');
  const [recentAttempts, setRecentAttempts] = useState<string[]>([]);
  const [attemptsPerSecond, setAttemptsPerSecond] = useState(0);
  const [elapsedTime, setElapsedTime] = useState(0);

  const isAttackingRef = useRef(false);
  const animationFrameRef = useRef<number | null>(null);

  const startAttack = useCallback(async () => {
    if (!password) {
      alert("Please enter a password to attack.");
      return;
    }
    
    const charset = 'abcdefghijklmnopqrstuvwxyz0123456789';
    const maxLength = 4;

    if (password.length > maxLength) {
        setStatus(AttackStatus.Failure);
        setResult({
            found: false,
            attempts: 0,
            time: 0,
        });
        return;
    }
    
    for(const char of password) {
        if (!charset.includes(char)) {
             setStatus(AttackStatus.Failure);
             setResult({
                found: false,
                attempts: 0,
                time: 0,
            });
            return;
        }
    }


    setStatus(AttackStatus.Running);
    setResult(null);
    setCurrentAttempt('');
    setRecentAttempts([]);
    setAttemptsPerSecond(0);
    setElapsedTime(0);
    isAttackingRef.current = true;

    const startTime = performance.now();
    let attempts = 0;
    
    const intervalId = setInterval(() => {
        if (isAttackingRef.current) {
            setElapsedTime(performance.now() - startTime);
        }
    }, 100);


    async function* generateCombinations(current = '', depth = 1): AsyncGenerator<string> {
      if (depth > maxLength) return;
      for (let i = 0; i < charset.length; i++) {
        if (!isAttackingRef.current) return;
        const next = current + charset[i];
        yield next;
        if (depth < maxLength) {
          yield* generateCombinations(next, depth + 1);
        }
      }
    }

    let found = false;
    let lastUpdate = performance.now();
    let batch: string[] = [];
    
    for await (const attempt of generateCombinations()) {
        if (!isAttackingRef.current) break;
        attempts++;
        batch.push(attempt);

        if (attempt === password) {
          const endTime = performance.now();
          setStatus(AttackStatus.Success);
          setResult({
            found: true,
            password: attempt,
            attempts,
            time: endTime - startTime,
          });
          found = true;
          setRecentAttempts(prev => [attempt, ...prev].slice(0, 5));
          break;
        }
        
        const now = performance.now();
        if (now - lastUpdate > 20) { 
            setCurrentAttempt(attempt);
            setRecentAttempts(prev => [...batch.reverse(), ...prev].slice(0, 5));
            batch = [];
            const currentElapsedTime = now - startTime;
            setAttemptsPerSecond(Math.round(attempts / (currentElapsedTime / 1000)));
            await sleep(0);
            lastUpdate = now;
        }
    }

    if (!found && isAttackingRef.current) {
      const endTime = performance.now();
      setStatus(AttackStatus.Failure);
      setResult({ found: false, attempts, time: endTime - startTime });
    }
    
    isAttackingRef.current = false;
    clearInterval(intervalId);

  }, [password]);

  const reset = () => {
    isAttackingRef.current = false;
    if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
    }
    setStatus(AttackStatus.Idle);
    setResult(null);
    setCurrentAttempt('');
    setRecentAttempts([]);
    setAttemptsPerSecond(0);
    setElapsedTime(0);
  };

  useEffect(() => {
    // Cleanup on unmount
    return () => { isAttackingRef.current = false; };
  }, []);

  const getStatusColor = () => {
    switch(status) {
        case AttackStatus.Success: return "text-green-400";
        case AttackStatus.Failure: return "text-red-400";
        case AttackStatus.Running: return "text-yellow-400";
        default: return "text-gray-400";
    }
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-cyan-400 mb-4">Brute-Force Attack</h2>
      <div className="bg-gray-900/50 p-4 rounded-md border border-gray-700 mb-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div>
                <p className="text-sm text-gray-400">Status</p>
                <p className={`font-mono text-lg font-bold ${getStatusColor()}`}>{status}</p>
            </div>
            <div>
                <p className="text-sm text-gray-400">Time Elapsed</p>
                <p className="font-mono text-lg text-cyan-300">{(elapsedTime / 1000).toFixed(2)}s</p>
            </div>
            <div>
                <p className="text-sm text-gray-400">Attempts/sec</p>
                <p className="font-mono text-lg text-cyan-300">{attemptsPerSecond.toLocaleString()}</p>
            </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 text-center border-t border-gray-700 pt-4">
            <div>
              <p className="text-sm text-gray-400">Currently Trying</p>
              <p className="font-mono text-lg text-yellow-300 h-6 truncate">{currentAttempt || '...'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Recent Attempts</p>
              <div className="font-mono text-sm text-gray-500 h-[84px] overflow-hidden relative text-left pl-4">
                {recentAttempts.length === 0 && <p className="text-center absolute inset-0 flex items-center justify-center">...</p>}
                {recentAttempts.map((att, i) => (
                    <p key={i} className="truncate">{att}</p>
                ))}
              </div>
            </div>
        </div>
      </div>

      <div className="text-xs p-3 mb-4 bg-yellow-900/30 border border-yellow-500/30 text-yellow-300 rounded-md">
        <strong>Note:</strong> This is a browser-based simulation. For performance reasons, the attack is limited to passwords up to <strong>4 characters</strong> using only <strong>lowercase letters and numbers</strong>.
      </div>
      
      {result && (
        <div className={`p-4 rounded-md mb-4 ${result.found ? 'bg-green-900/30 border-green-500/30' : 'bg-red-900/30 border-red-500/30'}`}>
          <h3 className="font-bold text-lg mb-2">{result.found ? 'Password Cracked!' : 'Attack Failed'}</h3>
          {result.found && <p>Found password: <span className="font-bold text-green-300">{result.password}</span></p>}
          {password.length > 4 && <p>Reason: Password length is greater than the simulation's limit of 4 characters.</p>}
          {!result.found && password.length <=4 && !/^[a-z0-9]+$/.test(password) && <p>Reason: Password contains characters outside the simulation's charset (a-z, 0-9).</p>}
          {!result.found && password.length <=4 && /^[a-z0-9]+$/.test(password) && <p>Reason: Password not found within the limited search space.</p>}

          <p>Total attempts: {result.attempts.toLocaleString()}</p>
          <p>Time taken: {(result.time / 1000).toFixed(4)} seconds</p>
        </div>
      )}
      
      <div className="mt-6">
        {status !== AttackStatus.Running ? (
          <button onClick={status === AttackStatus.Idle ? startAttack : reset} className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-md transition-colors">
            {status === AttackStatus.Idle ? 'Start Attack' : 'Reset'}
          </button>
        ) : (
          <button onClick={reset} className="w-full bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded-md transition-colors">
            Stop Attack
          </button>
        )}
      </div>
    </div>
  );
};

export default BruteForceAttack;