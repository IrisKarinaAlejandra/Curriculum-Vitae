import { useState } from 'react';
export default function Counter() {
  const [n, setN] = useState(0);
  return (
    <div className="inline-flex items-center gap-3 bg-white/80 rounded-lg px-4 py-3 shadow">
      <span className="font-semibold text-iris-800">Contador:</span>
      <span className="px-3 py-1 bg-iris-200 rounded font-bold text-iris-900">{n}</span>
      <button className="btn-primary" onClick={() => setN(n + 1)}>+1</button>
    </div>
  );
}
