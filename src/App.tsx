import { useState } from 'react';
import { HashRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { InputForm } from './components/InputForm';
import { WrappedPresentation } from './components/WrappedPresentation';
import { type WrappedData } from './types';
import { MVRBORGES_DATA } from './data/mvrborges';

function Generator() {
  const [data, setData] = useState<WrappedData | null>(null);
  
  if (data) {
     return <WrappedPresentation data={data} onReset={() => setData(null)} />;
  }
  return <InputForm onSubmit={setData} />;
}

function MvrBorgesWrapped() {
  const navigate = useNavigate();
  return (
    <WrappedPresentation 
      data={MVRBORGES_DATA} 
      onReset={() => navigate('/')} 
    />
  );
}

function App() {
  return (
    <div className="w-full h-screen bg-[#0d1117] text-[#c9d1d9]">
      <HashRouter>
        <Routes>
          <Route path="/" element={<Generator />} />
          <Route path="/me" element={<MvrBorgesWrapped />} />
        </Routes>
      </HashRouter>
    </div>
  );
}

export default App;
