import type { AppLocale } from '@/i18n/routing';
import type {
  DemoFieldDef,
  DemoLeafDef,
  DemoNodeDef,
  DemoScenarioDef,
  DemoState,
  SolutionId,
} from '@/types/content';

export function formatLocaleNumber(
  value: number | string,
  locale: AppLocale
): string {
  const str = String(value);
  return locale === 'vi' ? str.replace('.', ',') : str;
}

export function calcPren(state: DemoState): string {
  const cr = Number(state.cr ?? 0);
  const mo = Number(state.mo ?? 0);
  const n = Number(state.n ?? 0);
  return (cr + 3.3 * mo + 16 * n).toFixed(1);
}

export function createInitialState(scenario: DemoScenarioDef): DemoState {
  const state: DemoState = {};
  for (const field of scenario.fields) {
    state[field.id] = field.defaultValue;
  }
  return state;
}

export function evaluateNode(node: DemoNodeDef, state: DemoState): boolean {
  if (node.children) {
    return node.children.some((child) => child.evaluate(state));
  }
  return node.evaluate ? node.evaluate(state) : false;
}

export function evaluateScenario(
  scenario: DemoScenarioDef,
  state: DemoState
): boolean {
  return scenario.tree.every((node) => evaluateNode(node, state));
}

export function varyState(
  scenario: DemoScenarioDef,
  state: DemoState
): DemoState {
  const next: DemoState = {};
  for (const field of scenario.fields) {
    const val = state[field.id];
    if (field.isLaw) {
      next[field.id] = val;
    } else if (field.isToggle) {
      const boolVal = Boolean(val);
      next[field.id] = Math.random() < 0.85 ? boolVal : !boolVal;
    } else {
      const min = field.min ?? 0;
      const max = field.max ?? 100;
      const numVal = Number(val);
      next[field.id] = Math.min(
        max,
        Math.max(min, numVal + (Math.random() - 0.5) * 0.5 * (max - min))
      );
    }
  }
  return next;
}

export function computePassRate(
  scenario: DemoScenarioDef,
  state: DemoState,
  iterations: number
): number {
  let passed = 0;
  for (let i = 0; i < iterations; i += 1) {
    if (evaluateScenario(scenario, varyState(scenario, state))) {
      passed += 1;
    }
  }
  return Math.round((passed / iterations) * 100);
}

export function getSliderPercent(field: DemoFieldDef, value: number): string {
  const min = field.min ?? 0;
  const max = field.max ?? 100;
  if (max === min) return '0%';
  return `${((value - min) / (max - min)) * 100}%`;
}

export function getTemplateVars(
  scenarioId: SolutionId,
  state: DemoState,
  locale: AppLocale
): Record<string, string> {
  if (scenarioId === 'xep-lich') {
    const clearance = (Number(state.muc) - Number(state.mon)).toFixed(1);
    return {
      clearance: formatLocaleNumber(clearance, locale),
      minUkc: formatLocaleNumber(Number(state.ukc), locale),
      bao: String(state.bao),
    };
  }
  if (scenarioId === 'giao-duc') {
    return {
      tc: String(state.tc),
      max: String(state.max),
    };
  }
  if (scenarioId === 'mang-6g') {
    return {
      tre: String(state.tre),
      ng: String(state.ng),
    };
  }
  if (scenarioId === 'gateway') {
    return {
      rq: String(state.rq),
      lim: String(state.lim),
    };
  }
  if (scenarioId === 'nha-may') {
    return {
      ap: String(state.ap),
      ng: String(state.ng),
      ket: String(state.ket),
    };
  }
  return {
    pren: formatLocaleNumber(calcPren(state), locale),
    pr: String(state.pr),
  };
}

export function flattenLeaves(scenario: DemoScenarioDef): DemoLeafDef[] {
  return scenario.tree.flatMap((node) =>
    node.children
      ? node.children
      : [
          {
            key: node.key,
            evaluate: node.evaluate ?? (() => false),
          },
        ]
  );
}

export const DEMO_SCENARIOS: readonly DemoScenarioDef[] = [
  {
    id: 'xep-lich',
    icon: 'port',
    fields: [
      { id: 'muc', min: 10, max: 18, step: 0.1, defaultValue: 14.2 },
      { id: 'mon', min: 8, max: 16, step: 0.1, defaultValue: 12.4 },
      { id: 'haz', defaultValue: true, isToggle: true },
      { id: 'bai', defaultValue: true, isToggle: true },
      { id: 'bao', min: 0, max: 15, step: 1, defaultValue: 4 },
      { id: 'ukc', min: 0.5, max: 3, step: 0.1, defaultValue: 1.5, isLaw: true },
    ],
    tree: [
      {
        key: 'ukc',
        evaluate: (s) => Number(s.muc) - Number(s.mon) >= Number(s.ukc) - 1e-6,
      },
      {
        key: 'hazOrBai',
        opKey: 'OR',
        children: [
          { key: 'noHaz', evaluate: (s) => !s.haz },
          { key: 'inBai', evaluate: (s) => Boolean(s.bai) },
        ],
      },
      {
        key: 'storm',
        evaluate: (s) => Number(s.bao) < 12,
      },
    ],
  },
  {
    id: 'giao-duc',
    icon: 'cap',
    fields: [
      { id: 'tq', defaultValue: false, isToggle: true },
      { id: 'mien', defaultValue: false, isToggle: true },
      { id: 'tc', min: 3, max: 30, step: 1, defaultValue: 21 },
      { id: 'trung', defaultValue: false, isToggle: true },
      { id: 'max', min: 12, max: 30, step: 1, defaultValue: 24, isLaw: true },
    ],
    tree: [
      {
        key: 'prereq',
        opKey: 'OR',
        children: [
          { key: 'tq', evaluate: (s) => Boolean(s.tq) },
          { key: 'mien', evaluate: (s) => Boolean(s.mien) },
        ],
      },
      {
        key: 'tc',
        evaluate: (s) => Number(s.tc) <= Number(s.max),
      },
      {
        key: 'conflict',
        evaluate: (s) => !s.trung,
      },
    ],
  },
  {
    id: 'mang-6g',
    icon: 'tower',
    fields: [
      { id: 'xe', defaultValue: true, isToggle: true },
      { id: 'mo', defaultValue: false, isToggle: true },
      { id: 'tre', min: 1, max: 50, step: 1, defaultValue: 2 },
      { id: 'khoa', defaultValue: false, isToggle: true },
      { id: 'ng', min: 1, max: 50, step: 1, defaultValue: 5, isLaw: true },
    ],
    tree: [
      {
        key: 'service',
        opKey: 'OR',
        children: [
          { key: 'xe', evaluate: (s) => Boolean(s.xe) },
          { key: 'mo', evaluate: (s) => Boolean(s.mo) },
        ],
      },
      {
        key: 'tre',
        evaluate: (s) => Number(s.tre) <= Number(s.ng),
      },
      {
        key: 'blocked',
        evaluate: (s) => !s.khoa,
      },
    ],
  },
  {
    id: 'gateway',
    icon: 'gate',
    fields: [
      { id: 'ip', defaultValue: true, isToggle: true },
      { id: 'ad', defaultValue: false, isToggle: true },
      { id: 'or', defaultValue: true, isToggle: true },
      { id: 'rq', min: 0, max: 200, step: 5, defaultValue: 60 },
      { id: 'lim', min: 10, max: 200, step: 5, defaultValue: 100, isLaw: true },
    ],
    tree: [
      {
        key: 'ip',
        evaluate: (s) => Boolean(s.ip),
      },
      {
        key: 'auth',
        opKey: 'OR',
        children: [
          { key: 'ad', evaluate: (s) => Boolean(s.ad) },
          { key: 'or', evaluate: (s) => Boolean(s.or) },
        ],
      },
      {
        key: 'rq',
        evaluate: (s) => Number(s.rq) <= Number(s.lim),
      },
    ],
  },
  {
    id: 'nha-may',
    icon: 'plant',
    fields: [
      { id: 'ap', min: 2500, max: 3000, step: 10, defaultValue: 2710 },
      { id: 'ket', min: 0, max: 8, step: 1, defaultValue: 0 },
      { id: 'song', defaultValue: false, isToggle: true },
      { id: 'ke', defaultValue: true, isToggle: true },
      { id: 'ng', min: 2600, max: 3000, step: 10, defaultValue: 2850, isLaw: true },
    ],
    tree: [
      {
        key: 'ap',
        evaluate: (s) => Number(s.ap) <= Number(s.ng),
      },
      {
        key: 'agent',
        opKey: 'OR',
        children: [
          { key: 'song', evaluate: (s) => Boolean(s.song) },
          { key: 'ke', evaluate: (s) => Boolean(s.ke) },
        ],
      },
      {
        key: 'ket',
        evaluate: (s) => Number(s.ket) <= 3,
      },
    ],
  },
  {
    id: 'vat-lieu',
    icon: 'atom',
    fields: [
      { id: 'cr', min: 16, max: 28, step: 0.1, defaultValue: 22 },
      { id: 'mo', min: 0, max: 5, step: 0.1, defaultValue: 3.1 },
      { id: 'n', min: 0, max: 0.4, step: 0.01, defaultValue: 0.17 },
      { id: 'aod', defaultValue: true, isToggle: true },
      { id: 'ck', defaultValue: false, isToggle: true },
      { id: 'pr', min: 20, max: 45, step: 1, defaultValue: 34, isLaw: true },
    ],
    tree: [
      {
        key: 'pren',
        evaluate: (s) => Number(calcPren(s)) >= Number(s.pr),
      },
      {
        key: 'furnace',
        opKey: 'OR',
        children: [
          { key: 'aod', evaluate: (s) => Boolean(s.aod) },
          { key: 'ck', evaluate: (s) => Boolean(s.ck) },
        ],
      },
    ],
  },
];

export function getScenarioById(id: SolutionId): DemoScenarioDef {
  return DEMO_SCENARIOS.find((s) => s.id === id) ?? DEMO_SCENARIOS[0];
}
