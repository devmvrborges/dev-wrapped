export interface TechItem {
  name: string;
  color: string;
  percent: number;
  label?: string; // Frase de efeito opcional
}

export interface MetricItem {
  id: string;
  label: string;
  value: string;
}

export interface WrappedData {
  // 1. Abertura (Customizável)
  introMessage: string;
  bigNumbers: MetricItem[];
  
  // 2. Tech Stack
  topLanguages: TechItem[];
  
  // 3. Main Project
  topProjectName: string;
  topProjectCommits: number;
  busiestDay: string; // e.g. "14 de Novembro"
  
  // 4. Tools & Libs
  topTools: string[]; // List of strings
  topIDE: string;
  
  // 5. Persona
  persona: 'The Night Owl' | 'The Feature Factory' | 'The Architect' | 'The Automator' | 'The Bug Hunter';
  
  // 6. Bug turned Feature
  hotfixes: HotfixItem;
}

export interface HotfixItem {
  sectionTitle: string; // Título da seção (ex: "O Bug que virou Feature")
  value: string | number; // Valor (ex: 12)
  label: string; // Descrição do valor (ex: "Hotfixes em Produção")
  icon: 'Bug' | 'Zap' | 'Flame' | 'Heart' | 'Trophy' | 'Skull';
}

export const PERSONAS = [
  {
    id: 'The Night Owl',
    description: 'A maioria dos commits foi entre 22h e 02h.',
    icon: 'Moon'
  },
  {
    id: 'The Feature Factory',
    description: 'Muitos PRs pequenos e rápidos.',
    icon: 'Zap'
  },
  {
    id: 'The Architect',
    description: 'Poucos commits, mas com muitas linhas e refatorações complexas.',
    icon: 'Ruler'
  },
  {
    id: 'The Automator',
    description: 'Você escreveu mais scripts de automação do que código de UI.',
    icon: 'Bot'
  },
  {
    id: 'The Bug Hunter',
    description: 'Você passou mais tempo corrigindo erros do que criando features.',
    icon: 'Bug'
  }
] as const;
