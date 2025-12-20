import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Terminal, Flame, Zap, Bug, ArrowRight, Plus, Trash2, ChevronUp, ChevronDown, Heart, Trophy, Skull, Cpu } from 'lucide-react';
import { type WrappedData, PERSONAS, type TechItem } from '../types';
import { cn } from '../lib/utils';

interface InputFormProps {
  onSubmit: (data: WrappedData) => void;
}

export function InputForm({ onSubmit }: InputFormProps) {
  const [formData, setFormData] = useState<WrappedData>({
    introMessage: "Você passou mais tempo no VS Code do que dormindo.",
    bigNumbers: [
      { id: '1', label: "Total Commits", value: "1240" },
      { id: '2', label: "Total PRs", value: "85" },
      { id: '3', label: "Linhas de Código", value: "50000" },
      { id: '4', label: "Coding Time", value: "850h" },
    ],
    topLanguages: [
      { name: "TypeScript", percent: 45, color: "#3178C6" },
      { name: "Python", percent: 30, color: "#3776AB" },
      { name: "React", percent: 25, color: "#61DAFB" }
    ],
    topProjectName: "Super App 2025",
    topProjectCommits: 300,
    busiestDay: "2025-11-12",
    topTools: ["VS Code", "Docker", "Postman", "Figma"],
    persona: "The Architect",
    hotfixes: {
        sectionTitle: "O Bug que virou Feature",
        value: 12,
        label: "Hotfixes em Produção",
        icon: "Bug"
    },
    topIDE: "VS Code" // Default value
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleBigNumberChange = (index: number, field: 'label' | 'value', val: string) => {
    const newBigNumbers = [...formData.bigNumbers];
    newBigNumbers[index] = { ...newBigNumbers[index], [field]: val };
    setFormData({ ...formData, bigNumbers: newBigNumbers });
  };

  const handleLanguageChange = (index: number, field: keyof TechItem, value: string | number) => {
    const newLangs = [...formData.topLanguages];
    newLangs[index] = { ...newLangs[index], [field]: value };
    setFormData({ ...formData, topLanguages: newLangs });
  };

  const addLanguage = () => {
    if (formData.topLanguages.length < 10) {
      // Tons de azul variados para novos itens
      const blueShades = [
        "#3b82f6", // blue-500
        "#60a5fa", // blue-400
        "#2563eb", // blue-600
        "#93c5fd", // blue-300
        "#1d4ed8", // blue-700
        "#bfdbfe", // blue-200
        "#1e40af", // blue-800
        "#0ea5e9", // sky-500
        "#38bdf8", // sky-400
        "#0284c7"  // sky-600
      ];
      // Escolhe uma cor baseada no índice para garantir variedade
      const nextColor = blueShades[formData.topLanguages.length % blueShades.length];
      
      setFormData({
        ...formData,
        topLanguages: [...formData.topLanguages, { name: "", percent: 10, color: nextColor }]
      });
    }
  };

  const removeLanguage = (index: number) => {
    if (formData.topLanguages.length > 3) {
      const newLangs = formData.topLanguages.filter((_, i) => i !== index);
      setFormData({ ...formData, topLanguages: newLangs });
    }
  };

  const moveLanguage = (index: number, direction: 'up' | 'down') => {
    const newLangs = [...formData.topLanguages];
    if (direction === 'up' && index > 0) {
      [newLangs[index], newLangs[index - 1]] = [newLangs[index - 1], newLangs[index]];
    } else if (direction === 'down' && index < newLangs.length - 1) {
      [newLangs[index], newLangs[index + 1]] = [newLangs[index + 1], newLangs[index]];
    }
    setFormData({ ...formData, topLanguages: newLangs });
  };

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#c9d1d9] p-6 md:p-12 flex justify-center items-start overflow-y-auto font-mono">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl w-full bg-[#161b22] border border-[#30363d] rounded-md p-8 shadow-2xl"
      >
        <div className="text-center mb-10 border-b border-[#30363d] pb-6">
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
            Developer Wrapped <span className="text-[#2f81f7]">2025</span>
          </h1>
          <p className="text-[#8b949e]">Configuração do ambiente de retrospectiva</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-12">
          {/* Section 0: Intro Message */}
          <section className="space-y-4">
             <h2 className="text-lg font-semibold flex items-center gap-2 text-[#7ee787]">
              <Terminal className="w-5 h-5" /> Mensagem de Abertura
            </h2>
            <div className="bg-[#0d1117] p-3 rounded-sm border border-[#30363d]">
                <div className="space-y-1">
                <label className="text-xs text-[#8b949e] uppercase tracking-wider">Frase de Impacto</label>
                <input 
                    type="text" 
                    value={formData.introMessage}
                    onChange={(e) => setFormData({...formData, introMessage: e.target.value})}
                    className="bg-[#21262d] border-[#30363d] rounded-sm p-2 w-full focus:ring-1 focus:ring-[#2f81f7] outline-none text-sm text-[#c9d1d9]"
                    placeholder="Ex: Você passou mais tempo no VS Code do que dormindo."
                />
                </div>
            </div>
          </section>

          {/* Section 1: Big Numbers */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-[#7ee787]">
              <Terminal className="w-5 h-5" /> The Big Numbers
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {formData.bigNumbers.map((item, idx) => (
                <div key={item.id} className="space-y-2 bg-[#0d1117] p-3 rounded-sm border border-[#30363d]">
                  <div className="space-y-1">
                    <label className="text-xs text-[#8b949e] uppercase tracking-wider">Rótulo</label>
                    <input 
                      type="text" 
                      value={item.label}
                      onChange={(e) => handleBigNumberChange(idx, 'label', e.target.value)}
                      className="bg-[#21262d] border-[#30363d] rounded-sm p-2 w-full focus:ring-1 focus:ring-[#2f81f7] outline-none text-sm text-[#c9d1d9]"
                      placeholder="Ex: Total Commits"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-[#8b949e] uppercase tracking-wider">Valor</label>
                    <input 
                      type="text" 
                      value={item.value}
                      onChange={(e) => handleBigNumberChange(idx, 'value', e.target.value)}
                      className="bg-[#21262d] border-[#30363d] rounded-sm p-2 w-full focus:ring-1 focus:ring-[#2f81f7] outline-none font-bold text-[#c9d1d9]"
                      placeholder="Ex: 1240"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Tech Stack */}
          <section className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-lg font-semibold flex items-center gap-2 text-[#a371f7]">
                <Cpu className="w-5 h-5" /> Top Tech Stack
              </h2>
              <button
                type="button"
                onClick={addLanguage}
                disabled={formData.topLanguages.length >= 10}
                className="text-xs bg-[#2f81f7]/10 text-[#2f81f7] px-3 py-1 rounded-sm border border-[#2f81f7]/20 hover:bg-[#2f81f7]/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 transition-colors"
              >
                <Plus className="w-3 h-3" /> Adicionar
              </button>
            </div>
            <div className="space-y-4 bg-[#0d1117] p-4 rounded-sm border border-[#30363d]">
              {formData.topLanguages.map((lang, idx) => (
                <div key={idx} className="flex flex-col gap-3 group bg-[#161b22] p-3 rounded-sm border border-[#30363d] hover:border-[#8b949e] transition-colors">
                  <div className="flex flex-col md:flex-row gap-3 items-center">
                    <div className="flex flex-col gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        type="button" 
                        onClick={() => moveLanguage(idx, 'up')} 
                        disabled={idx === 0}
                        className="p-1 hover:bg-[#30363d] rounded-sm disabled:opacity-30"
                      >
                        <ChevronUp className="w-3 h-3 text-[#8b949e]" />
                      </button>
                      <button 
                        type="button" 
                        onClick={() => moveLanguage(idx, 'down')} 
                        disabled={idx === formData.topLanguages.length - 1}
                        className="p-1 hover:bg-[#30363d] rounded-sm disabled:opacity-30"
                      >
                        <ChevronDown className="w-3 h-3 text-[#8b949e]" />
                      </button>
                    </div>
                    <span className="w-8 h-8 rounded-sm bg-[#30363d] flex items-center justify-center font-bold text-sm shrink-0 text-[#c9d1d9]">
                      #{idx + 1}
                    </span>
                    <input 
                      placeholder="Linguagem"
                      value={lang.name}
                      onChange={(e) => handleLanguageChange(idx, 'name', e.target.value)}
                      className="flex-1 bg-[#21262d] border-[#30363d] rounded-sm p-2 focus:ring-1 focus:ring-[#a371f7] outline-none w-full text-[#c9d1d9]"
                    />
                    <div className="flex gap-2 w-full md:w-auto">
                      <input 
                        type="number"
                        placeholder="%"
                        value={lang.percent}
                        onChange={(e) => handleLanguageChange(idx, 'percent', Number(e.target.value))}
                        className="w-20 bg-[#21262d] border-[#30363d] rounded-sm p-2 focus:ring-1 focus:ring-[#a371f7] outline-none text-[#c9d1d9]"
                      />
                      {/* Cor fixa (hidden visualmente, mas mantida no state) */}
                      <div 
                        className="w-10 h-10 rounded-sm shrink-0 border border-[#30363d]"
                        style={{ backgroundColor: lang.color }}
                        title="Cor gerada automaticamente (Tons de Azul)"
                      />
                      <button
                        type="button"
                        onClick={() => removeLanguage(idx)}
                        disabled={formData.topLanguages.length <= 3}
                        className="p-2 hover:bg-red-500/20 text-red-400 rounded-sm disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                        title="Remover"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <input 
                    placeholder="Frase de efeito (ex: O seu clássico)"
                    value={lang.label || ''}
                    onChange={(e) => handleLanguageChange(idx, 'label', e.target.value)}
                    className="w-full bg-[#0d1117] border-[#30363d] text-sm text-[#8b949e] rounded-sm p-2 focus:ring-1 focus:ring-[#a371f7] outline-none placeholder:text-[#484f58]"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Section 3: Main Project */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-[#2f81f7]">
              <Flame className="w-5 h-5" /> O Repositório Principal
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputGroup label="Nome do Projeto">
                <input 
                  value={formData.topProjectName}
                  onChange={(e) => setFormData({...formData, topProjectName: e.target.value})}
                  className="bg-[#21262d] border-[#30363d] rounded-sm p-3 w-full focus:ring-1 focus:ring-[#2f81f7] outline-none text-[#c9d1d9]"
                />
              </InputGroup>
              <InputGroup label="Commits neste projeto">
                <input 
                  type="number"
                  value={formData.topProjectCommits}
                  onChange={(e) => setFormData({...formData, topProjectCommits: Number(e.target.value)})}
                  className="bg-[#21262d] border-[#30363d] rounded-sm p-3 w-full focus:ring-1 focus:ring-[#2f81f7] outline-none text-[#c9d1d9]"
                />
              </InputGroup>
              <InputGroup label="Dia mais produtivo">
                <input 
                  type="date"
                  min="2025-01-01"
                  max={new Date().toISOString().split('T')[0]}
                  value={formData.busiestDay}
                  onChange={(e) => setFormData({...formData, busiestDay: e.target.value})}
                  className="bg-[#21262d] border-[#30363d] rounded-sm p-3 w-full focus:ring-1 focus:ring-[#2f81f7] outline-none text-[#c9d1d9]"
                />
              </InputGroup>
            </div>
          </section>

          {/* Section 4: Tools */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-[#f778ba]">
              <Zap className="w-5 h-5" /> Ferramentas & Libs
            </h2>
            <div className="bg-[#0d1117] p-4 rounded-sm border border-[#30363d] space-y-4">
              <div>
                <p className="text-sm text-[#8b949e] mb-2 font-mono">Separe por vírgula</p>
                <input 
                  value={formData.topTools.join(", ")}
                  onChange={(e) => setFormData({...formData, topTools: e.target.value.split(",").map(s => s.trim())})}
                  className="bg-[#21262d] border-[#30363d] rounded-sm p-3 w-full focus:ring-1 focus:ring-[#f778ba] outline-none text-[#c9d1d9]"
                  placeholder="React, Tailwind, Docker, ..."
                />
              </div>
              <div>
                <p className="text-sm text-[#8b949e] mb-2 font-mono">Top IDE</p>
                <input 
                  value={formData.topIDE}
                  onChange={(e) => setFormData({...formData, topIDE: e.target.value})}
                  className="bg-[#21262d] border-[#30363d] rounded-sm p-3 w-full focus:ring-1 focus:ring-[#f778ba] outline-none text-[#c9d1d9]"
                  placeholder="VS Code, IntelliJ, Neovim..."
                />
              </div>
            </div>
          </section>

          {/* Section 5: Persona */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-[#d2a8ff]">
              <Code className="w-5 h-5" /> Sua Vibe de 2025
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {PERSONAS.map((p) => (
                <div 
                  key={p.id}
                  onClick={() => setFormData({...formData, persona: p.id as any})}
                  className={cn(
                    "cursor-pointer p-4 rounded-sm border transition-all",
                    formData.persona === p.id 
                      ? "bg-[#d2a8ff]/10 border-[#d2a8ff]" 
                      : "bg-[#0d1117] border-[#30363d] hover:bg-[#161b22]"
                  )}
                >
                  <div className="font-bold mb-1 flex items-center gap-2 text-[#c9d1d9]">
                     {p.id}
                  </div>
                  <div className="text-xs text-[#8b949e]">{p.description}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Section 6: Hotfixes / Custom Slide */}
          <section className="space-y-4">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-[#ff7b72]">
              <Bug className="w-5 h-5" /> Slide Final (Customizável)
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputGroup label="Título da Seção">
                <input 
                  value={formData.hotfixes.sectionTitle}
                  onChange={(e) => setFormData({...formData, hotfixes: { ...formData.hotfixes, sectionTitle: e.target.value }})}
                  className="bg-[#21262d] border-[#30363d] rounded-sm p-3 w-full focus:ring-1 focus:ring-[#ff7b72] outline-none text-[#c9d1d9]"
                  placeholder="Ex: O Bug que virou Feature"
                />
              </InputGroup>

              <InputGroup label="Ícone de Destaque">
                <div className="flex gap-2 flex-wrap">
                  {[
                    { id: 'Bug', Icon: Bug },
                    { id: 'Zap', Icon: Zap },
                    { id: 'Flame', Icon: Flame },
                    { id: 'Heart', Icon: Heart },
                    { id: 'Trophy', Icon: Trophy },
                    { id: 'Skull', Icon: Skull }
                  ].map(({ id, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setFormData({...formData, hotfixes: { ...formData.hotfixes, icon: id as any }})}
                      className={cn(
                        "p-3 rounded-sm border transition-all",
                        formData.hotfixes.icon === id
                          ? "bg-[#ff7b72]/20 border-[#ff7b72] text-[#ff7b72]"
                          : "bg-[#21262d] border-[#30363d] text-[#8b949e] hover:bg-[#30363d]"
                      )}
                      title={id}
                    >
                      <Icon className="w-5 h-5" />
                    </button>
                  ))}
                </div>
              </InputGroup>

              <InputGroup label="Valor Principal">
                <input 
                  type="text"
                  value={formData.hotfixes.value}
                  onChange={(e) => setFormData({...formData, hotfixes: { ...formData.hotfixes, value: e.target.value }})}
                  className="bg-[#21262d] border-[#30363d] rounded-sm p-3 w-full focus:ring-1 focus:ring-[#ff7b72] outline-none text-[#c9d1d9]"
                  placeholder="Ex: 12"
                />
              </InputGroup>

              <InputGroup label="Descrição do Valor">
                <input 
                  value={formData.hotfixes.label}
                  onChange={(e) => setFormData({...formData, hotfixes: { ...formData.hotfixes, label: e.target.value }})}
                  className="bg-[#21262d] border-[#30363d] rounded-sm p-3 w-full focus:ring-1 focus:ring-[#ff7b72] outline-none text-[#c9d1d9]"
                  placeholder="Ex: Hotfixes em Produção"
                />
              </InputGroup>
            </div>
          </section>

          <button 
            type="submit"
            className="w-full bg-[#238636] hover:bg-[#2ea043] text-white font-bold py-4 rounded-sm text-lg shadow-sm border border-[rgba(240,246,252,0.1)] transition-all flex items-center justify-center gap-2"
          >
            Gerar Retrospectiva <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        <footer className="mt-8 text-center text-xs text-[#8b949e]">
          <p>
            Created with ❤️ by <a href="https://github.com/devmvrborges" target="_blank" rel="noopener noreferrer" className="text-[#2f81f7] hover:underline">@devmvrborges</a>
          </p>
        </footer>
      </motion.div>
    </div>
  );
}

function InputGroup({ label, icon, children }: { label: string, icon?: React.ReactNode, children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <label className="text-sm text-zinc-400 flex items-center gap-2">
        {icon} {label}
      </label>
      {children}
    </div>
  );
}
