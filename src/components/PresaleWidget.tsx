import { useState, useEffect } from 'react';
import { Wallet, DollarSign, ArrowRight } from 'lucide-react';

export default function PresaleWidget() {
  const [amount, setAmount] = useState('');
  const [tokenAmount, setTokenAmount] = useState('0');
  const [progress, setProgress] = useState(45);

  const currentPrice = 0.0001;
  const softCap = 500000;
  const hardCap = 2000000;
  const raised = 900000;

  useEffect(() => {
    const tokens = parseFloat(amount) / currentPrice;
    setTokenAmount(isNaN(tokens) ? '0' : tokens.toLocaleString());
  }, [amount]);

  return (
    <div id="presale" className="py-20 bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Join the Presale
            </h2>
            <p className="text-xl text-gray-400">
              Don't miss your chance to be part of the next big crypto
              revolution
            </p>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-blue-500/30 rounded-2xl p-8 shadow-2xl">
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <div className="text-sm text-gray-400 mb-1">Raised</div>
                  <div className="text-2xl font-bold text-white">
                    ${raised.toLocaleString()}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400 mb-1">Hard Cap</div>
                  <div className="text-2xl font-bold text-white">
                    ${hardCap.toLocaleString()}
                  </div>
                </div>
              </div>

              <div className="relative h-4 bg-slate-700 rounded-full overflow-hidden">
                <div
                  className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500 rounded-full transition-all duration-500"
                  style={{ width: `${progress}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
                </div>
              </div>

              <div className="flex justify-between mt-2 text-sm text-gray-400">
                <span>Soft Cap: ${softCap.toLocaleString()}</span>
                <span>{progress}%</span>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <div className="text-sm text-gray-400 mb-2">Current Stage</div>
                <div className="text-3xl font-bold text-white mb-1">
                  Stage 1
                </div>
                <div className="text-blue-400 font-semibold">
                  1 BNKB = $0.0001
                </div>
              </div>

              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <div className="text-sm text-gray-400 mb-2">Next Stage</div>
                <div className="text-3xl font-bold text-white mb-1">
                  Stage 2
                </div>
                <div className="text-green-400 font-semibold">
                  1 BNKB = $0.00015
                </div>
              </div>
            </div>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Amount (USD)
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="w-full bg-slate-700 border border-slate-600 rounded-lg pl-12 pr-4 py-4 text-white text-lg focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center justify-center">
                <ArrowRight className="text-blue-400 w-6 h-6" />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  You will receive
                </label>
                <div className="bg-slate-700 border border-slate-600 rounded-lg px-4 py-4">
                  <div className="text-2xl font-bold text-white">
                    {tokenAmount} BNKB
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 mb-6">
              {[100, 250, 500, 1000].map((value) => (
                <button
                  key={value}
                  onClick={() => setAmount(value.toString())}
                  className="bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-lg transition-colors font-medium"
                >
                  ${value}
                </button>
              ))}
            </div>

            <button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-[1.02] shadow-lg shadow-blue-500/50 flex items-center justify-center gap-2">
              <Wallet className="w-5 h-5" />
              Connect Wallet
            </button>

            <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <div className="flex items-start gap-3">
                <div className="text-blue-400 mt-1">ℹ️</div>
                <div className="text-sm text-gray-300">
                  <strong className="text-white">How to buy:</strong> Connect
                  your wallet, enter the amount you want to invest, and confirm
                  the transaction. You'll receive your BNKB tokens instantly.
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-blue-400 mb-2">2,847</div>
              <div className="text-gray-400">Total Contributors</div>
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-green-400 mb-2">
                $1.2M
              </div>
              <div className="text-gray-400">Liquidity Locked</div>
            </div>
            <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">50%</div>
              <div className="text-gray-400">Bonus Stage 1</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
