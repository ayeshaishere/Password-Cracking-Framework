
import React, { useState } from 'react';
import { AttackType } from './types';
import BruteForceAttack from './components/BruteForceAttack';
import DictionaryAttack from './components/DictionaryAttack';
import RainbowTableAttack from './components/RainbowTableAttack';
import { LockIcon } from './components/icons/LockIcon';
import { KeyIcon } from './components/icons/KeyIcon';
import { TableIcon } from './components/icons/TableIcon';
import { SkullIcon } from './components/icons/SkullIcon';

const App: React.FC = () => {
  const [activeAttack, setActiveAttack] = useState<AttackType>(AttackType.BruteForce);
  const [password, setPassword] = useState<string>('pass');

  const renderAttackComponent = () => {
    switch (activeAttack) {
      case AttackType.BruteForce:
        return <BruteForceAttack password={password} />;
      case AttackType.Dictionary:
        return <DictionaryAttack password={password} />;
      case AttackType.RainbowTable:
        return <RainbowTableAttack password={password} />;
      default:
        return null;
    }
  };

  const NavButton = ({ attackType, label, children }: { attackType: AttackType; label: string; children: React.ReactNode }) => (
    <button
      onClick={() => setActiveAttack(attackType)}
      className={`flex items-center justify-center sm:justify-start gap-3 w-full px-4 py-3 rounded-lg transition-colors duration-200 ${
        activeAttack === attackType ? 'bg-cyan-500/20 text-cyan-400' : 'bg-gray-800 hover:bg-gray-700'
      }`}
    >
      {children}
      <span className="hidden sm:inline">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl mx-auto">
        <header className="text-center mb-8 border-b-2 border-cyan-500/30 pb-4">
          <div className="flex items-center justify-center gap-4">
            <SkullIcon className="w-10 h-10 text-cyan-400" />
            <h1 className="text-3xl sm:text-4xl font-bold text-cyan-400 tracking-wider">
              Password Cracking Framework
            </h1>
          </div>
          <p className="text-gray-400 mt-2">An educational simulation of password attack vectors.</p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <nav className="lg:col-span-3 flex lg:flex-col gap-2">
            <NavButton attackType={AttackType.BruteForce} label="Brute-Force">
              <KeyIcon className="w-6 h-6" />
            </NavButton>
            <NavButton attackType={AttackType.Dictionary} label="Dictionary">
              <LockIcon className="w-6 h-6" />
            </NavButton>
            <NavButton attackType={AttackType.RainbowTable} label="Rainbow Table">
              <TableIcon className="w-6 h-6" />
            </NavButton>
          </nav>

          <div className="lg:col-span-9">
            <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 shadow-2xl shadow-cyan-500/10">
              <div className="mb-6">
                <label htmlFor="password-input" className="block text-sm font-medium text-gray-400 mb-2">
                  Target Password to Crack
                </label>
                <input
                  id="password-input"
                  type="text"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter a password..."
                  className="w-full bg-gray-900 border border-gray-600 rounded-md px-4 py-2 text-cyan-300 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition"
                />
              </div>
              {renderAttackComponent()}
            </div>
          </div>
        </main>
        <footer className="text-center mt-12 text-gray-500 text-sm">
          <p>Disclaimer: This tool is for educational purposes only. Do not use it for any malicious activities.</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
