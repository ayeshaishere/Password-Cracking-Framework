import React, { useState, useCallback, useEffect } from 'react';
import { AttackStatus, AttackResult } from '../types';
import { rainbowTable, simpleHash } from '../services/passwordService';

interface RainbowTableAttackProps {
  password: string;
}

const RainbowTableAttack: React.FC<RainbowTableAttackProps> = ({ password }) => {
  const [status, setStatus] = useState<AttackStatus>(AttackStatus.Idle);
  const [result, setResult] = useState<AttackResult | null>(null);
  const [computedHash, setComputedHash] = useState('');
  const [tableSample, setTableSample] = useState<[string, string][]>([]);

  useEffect(() => {
    const tableEntries = Array.from(rainbowTable.entries());
    const sample: [string, string][] = [];
    if (tableEntries.length > 5) {
      const usedIndices = new Set<number>();
      while (sample.length < 5) {
        const randomIndex = Math.floor(Math.random() * tableEntries.length);
        if (!usedIndices.has(randomIndex)) {
          sample.push(tableEntries[randomIndex]);
          usedIndices.add(randomIndex);
        }
      }
    } else {
      sample.push(...tableEntries);
    }
    setTableSample(sample);
  }, []);

  const startAttack = useCallback(() => {
    if (!password) {
      alert("Please enter a password to attack.");
      return;
    }

    setStatus(AttackStatus.Running);
    const startTime = performance.now();
    const hash = simpleHash(password);
    setComputedHash(hash);
    
    // Simulate a slight delay for effect
    setTimeout(() => {
      const foundPassword = rainbowTable.get(hash);
      const endTime = performance.now();

      if (foundPassword) {
        setStatus(AttackStatus.Success);
        setResult({
          found: true,
          password: foundPassword,
          attempts: 1, // Only one lookup
          time: endTime - startTime,
          hash: hash,
        });
      } else {
        setStatus(AttackStatus.Failure);
        setResult({
          found: false,
          attempts: 1,
          time: endTime - startTime,
          hash: hash,
        });
      }
    }, 500);
  }, [password]);
  
  const reset = () => {
    setStatus(AttackStatus.Idle);
    setResult(null);
    setComputedHash('');
  };

  return (
    <div>
      <h2 className="text-xl font-bold text-cyan-400 mb-4">Rainbow Table Attack</h2>
      <p className="text-sm text-gray-400 mb-4">
        Simulating a hash lookup against a pre-computed table of 500 hashes.
      </p>

      <div className="bg-gray-900/50 p-4 rounded-md border border-gray-700 mb-4">
        <p className="text-sm text-gray-400">Target Hash (using cryptographic djb2-style hash function):</p>
        <p className="font-mono text-lg text-yellow-300 break-all h-6">
          {computedHash || '...'}
        </p>
      </div>

      <div className="text-xs p-3 mb-4 bg-gray-900/30 border border-gray-700 text-gray-400 rounded-md">
        <strong className="text-gray-300 block mb-2">Rainbow Table Sample:</strong>
        <div className="font-mono space-y-1 text-cyan-400">
            {tableSample.map(([hash, pass], i) => (
                <div key={i} className="flex justify-between items-center gap-2">
                    <span className="truncate">{hash}</span>
                    <span>&rarr;</span>
                    <span className="text-yellow-400 font-semibold">{pass}</span>
                </div>
            ))}
        </div>
      </div>

      {result && (
        <div className={`p-4 rounded-md mb-4 ${result.found ? 'bg-green-900/30 border-green-500/30' : 'bg-red-900/30 border-red-500/30'}`}>
          <h3 className="font-bold text-lg mb-2">{result.found ? 'Hash Found in Table!' : 'Hash Not Found'}</h3>
          {result.found && <p>Cracked password: <span className="font-bold text-green-300">{result.password}</span></p>}
          {!result.found && <p>The computed hash for the password was not found in our pre-computed table.</p>}
          <p>Lookup operations: {result.attempts.toLocaleString()}</p>
          <p>Time taken: {(result.time / 1000).toFixed(4)} seconds</p>
        </div>
      )}

      <div className="mt-6">
        <button onClick={status === AttackStatus.Idle || status === AttackStatus.Running ? startAttack : reset} className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-md transition-colors">
          {status === AttackStatus.Idle ? 'Start Attack' : 'Reset'}
        </button>
      </div>
    </div>
  );
};

export default RainbowTableAttack;