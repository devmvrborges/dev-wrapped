import type { WrappedData } from '../types';

export const MVRBORGES_DATA: WrappedData = {
  introMessage: "Olá, eu sou o Mauricio! Confira meu ano em código.",
  bigNumbers: [
    { id: 'commits', label: 'Total Commits', value: '730++' },
    { id: 'langs', label: 'Linguagens', value: '8' },
    { id: 'projects', label: 'Projetos', value: '12' },
    { id: 'time', label: 'Coding Time', value: '3200h++' }
  ],
  topLanguages: [
    { name: 'Python', color: '#3572A5', percent: 80, label: 'um faz quase tudo' },
    { name: 'PostgreSQL', color: '#336791', percent: 60, label: 'o "baixo" que segura toda a banda' },
    { name: 'ReactJS', color: '#61DAFB', percent: 40, label: 'a framework que entrega mais bonito' },
    { name: 'GCP + Azure DevOps', color: '#4285F4', percent: 30, label: 'onde tudo sobe pra produção' },
    { name: 'C#', color: '#178600', percent: 20, label: 'o lado enterprise/robusto da stack' },
    { name: 'Go', color: '#00ADD8', percent: 20, label: 'serviços performáticos e enxutos' }
  ],
  topProjectName: 'CONFIDENCIAL',
  topProjectCommits: 730,
  busiestDay: '27 de Julho',
  topTools: ['pygentic', 'pyautogui', 'selenium', 'alembic', 'Trello', 'miro', 'Cursor', 'Trae'],
  topIDE: 'Trae',
  persona: 'The Automator',
  hotfixes: {
    sectionTitle: 'Deployments',
    value: 730,
    label: 'Commits em Produção',
    icon: 'Zap'
  }
};
