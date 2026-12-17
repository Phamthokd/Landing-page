'use client';

import { useCallback, useState } from 'react';
import { useTranslations } from 'next-intl';
import {
  computePassRate,
  createInitialState,
  DEMO_SCENARIOS,
} from '@/data/demoScenarios';
import type { DemoScenarioDef, DemoState } from '@/types/content';
import { HeroFlowCanvas } from './HeroFlowCanvas';
import { RuleDemo } from './RuleDemo';

export function HeroSection() {
  const t = useTranslations('hero');
  const [liveState, setLiveState] = useState<{
    scenario: DemoScenarioDef;
    state: DemoState;
    passRate: number;
  }>(() => {
    const initialScenario = DEMO_SCENARIOS[0];
    const initialState = createInitialState(initialScenario);
    return {
      scenario: initialScenario,
      state: initialState,
      passRate: 62,
    };
  });

  const handleLiveChange = useCallback(
    (scenario: DemoScenarioDef, state: DemoState) => {
      setLiveState({
        scenario,
        state,
        passRate: computePassRate(scenario, state, 2000),
      });
    },
    []
  );

  return (
    <section className="blue hero" id="trang-chu">
      <div className="w">
        <div className="say">
          <h1>{t('title')}</h1>
          <div>
            <p className="lead">{t('lead')}</p>
            <div className="acts">
              <a className="btn" href="#lien-he">
                {t('primaryCta')}
              </a>
              <a className="btn alt" href="#giai-phap">
                {t('secondaryCta')}
              </a>
            </div>
          </div>
        </div>
      </div>

      <HeroFlowCanvas
        scenario={liveState.scenario}
        state={liveState.state}
        passRate={liveState.passRate}
        flowLabel={t('flowLabel')}
        passLabel={t('passLabel')}
        rejectLabel={t('rejectLabel')}
      />

      <div className="w">
        <RuleDemo id="demo" onLiveChange={handleLiveChange} />
      </div>
    </section>
  );
}
