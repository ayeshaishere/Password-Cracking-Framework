import React, { useState, useCallback, useRef, useEffect } from 'react';
import { AttackStatus, AttackResult } from '../types';
import { dictionary, sleep } from '../services/passwordService';

interface DictionaryAttackProps {
  password: string;
}

const DictionaryAttack: React.FC<DictionaryAttackProps> = ({ password }) => {
  const [status, setStatus] = useState<AttackStatus>(AttackStatus.Idle);
  const [result, setResult] = useState<AttackResult | null>(null);
  const [currentWord, setCurrentWord] = useState('');
  const [recentAttempts, setRecentAttempts] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  const isAttackingRef = useRef(false);

  const startAttack = useCallback(async () => {
    if (!password) {
      alert("Please enter a password to attack.");
      return;
    }

    setStatus(AttackStatus.Running);
    setResult(null);
    setCurrentWord('');
    setRecentAttempts([]);
    setProgress(0);
    isAttackingRef.current = true;

    const startTime = performance.now();
    let attempts = 0;
    let found = false;
    let batch: string[] = [];

    for (const word of dictionary) {
      if (!isAttackingRef.current) break;
      
      attempts++;
      setCurrentWord(word);
      batch.push(word);
      setProgress(Math.round((attempts / dictionary.length) * 100));

      if (word === password) {
        const endTime = performance.now();
        setStatus(AttackStatus.Success);
        setResult({
          found: true,
          password: word,
          attempts,
          time: endTime - startTime,
        });
        found = true;
        setRecentAttempts(prev => [word, ...prev].slice(0, 5));
        break;
      }
      
      if (attempts % 50 === 0) {
        if (!isAttackingRef.current) break;
        // avoid mutating `batch` with reverse(); use a shallow copy then reverse
        setRecentAttempts(prev => ([...batch].reverse().concat(prev)).slice(0, 5));
        batch = [];
        await sleep(1);
      }
    }
    
    if (!found && isAttackingRef.current) {
      // avoid mutating `batch` with reverse(); use a shallow copy then reverse
      setRecentAttempts(prev => ([...batch].reverse().concat(prev)).slice(0, 5));
      const endTime = performance.now();
      setStatus(AttackStatus.Failure);
      setResult({ found: false, attempts, time: endTime - startTime });
    }

    isAttackingRef.current = false;
  }, [password]);

  const reset = () => {
    isAttackingRef.current = false;
    setStatus(AttackStatus.Idle);
    setResult(null);
    setCurrentWord('');
    setRecentAttempts([]);
    setProgress(0);
  };

  useEffect(() => {
    // Cleanup on unmount
    return () => { isAttackingRef.current = false; };
  }, []);

  return (
    <div>
      <h2 className="text-xl font-bold text-cyan-400 mb-4">Dictionary Attack</h2>
      <p className="text-sm text-gray-400 mb-4">Testing against a dictionary of 500 common passwords.The passowrd should be number or small case Alphabet.</p>

      <div className="bg-gray-900/50 p-4 rounded-md border border-gray-700 mb-4">
        <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-cyan-400">{status}</span>
            <span className="text-sm font-medium text-gray-400">{progress}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2.5">
            <div className="bg-cyan-600 h-2.5 rounded-full" style={{ width: `${progress}%`, transition: 'width 0.1s linear' }}></div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4 text-center border-t border-gray-700 pt-4">
            <div>
              <p className="text-sm text-gray-400">Checking Word</p>
              <p className="font-mono text-lg text-yellow-300 h-6 truncate">{currentWord || '...'}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Recent Checks</p>
              <div className="font-mono text-sm text-gray-500 h-[84px] overflow-hidden relative text-left pl-4">
                 {recentAttempts.length === 0 && <p className="text-center absolute inset-0 flex items-center justify-center">...</p>}
                 {recentAttempts.map((att, i) => (
                    <p key={i} className="truncate">{att}</p>
                 ))}
              </div>
            </div>
        </div>
      </div>

      {result && (
        <div className={`p-4 rounded-md mb-4 ${result.found ? 'bg-green-900/30 border-green-500/30' : 'bg-red-900/30 border-red-500/30'}`}>
          <h3 className="font-bold text-lg mb-2">{result.found ? 'Password Found in Dictionary!' : 'Password Not Found'}</h3>
          {result.found && <p>Found password: <span className="font-bold text-green-300">{result.password}</span></p>}
          {!result.found && <p>The password is not one of the {dictionary.length.toLocaleString()} most common passwords in our list.</p>}
          <p>Total words checked: {result.attempts.toLocaleString()}</p>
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

export default DictionaryAttack;