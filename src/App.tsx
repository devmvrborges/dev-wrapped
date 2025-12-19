import { useState } from 'react';
import { InputForm } from './components/InputForm';
import { WrappedPresentation } from './components/WrappedPresentation';
import { type WrappedData } from './types';

function App() {
  const [data, setData] = useState<WrappedData | null>(null);

  return (
    <div className="w-full h-screen bg-[#0d1117] text-[#c9d1d9]">
      {!data ? (
        <InputForm onSubmit={setData} />
      ) : (
        <WrappedPresentation data={data} onReset={() => setData(null)} />
      )}
    </div>
  );
}

export default App;
