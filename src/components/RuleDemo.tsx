'use client';

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from 'react';
import { useLocale, useMessages } from 'next-intl';
import {
  computePassRate,
  createInitialState,
  DEMO_SCENARIOS,
  evaluateNode,
  evaluateScenario,
  flattenLeaves,
  formatLocaleNumber,
  getScenarioById,
  getSliderPercent,
  getTemplateVars,
} from '@/data/demoScenarios';
import type { AppLocale } from '@/i18n/routing';
import type { DemoScenarioDef, DemoState, SolutionId } from '@/types/content';
import { LeafFailIcon, LeafPassIcon, SolutionIcon } from './Icons';

interface SvgPathSpec {
  d: string;
  active: boolean;
}

interface SvgCircleSpec {
  cx: number;
  cy: number;
  active: boolean;
  label: string;
}

interface SvgTreeGeometry {
  viewBox: string;
  height: number;
  paths: SvgPathSpec[];
  circles: SvgCircleSpec[];
  stopStemD: string | null;
}

function joinPath(x1: number, y1: number, x2: number, y2: number): string {
  if (Math.abs(y1 - y2) < 2) {
    return `M${x1} ${y1}H${x2}`;
  }
  return `M${x1} ${y1}H${x2 - 12}Q${x2} ${y1} ${x2} ${
    y1 + 12 * Math.sign(y2 - y1)
  }V${y2}`;
}

function interpolate(
  template: string,
  vars: Record<string, string>
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? '');
}

interface RuleDemoProps {
  id?: string;
  initialSolutionId?: SolutionId;
  singleSolutionId?: SolutionId;
  washBackground?: boolean;
  onLiveChange?: (scenario: DemoScenarioDef, state: DemoState) => void;
}

export function RuleDemo({
  id = 'demo',
  initialSolutionId = 'xep-lich',
  singleSolutionId,
  washBackground = false,
  onLiveChange,
}: RuleDemoProps) {
  const locale = useLocale() as AppLocale;
  const messages = useMessages();
  const demoMessages = messages.demo;

  const list = useMemo(
    () =>
      singleSolutionId
        ? [getScenarioById(singleSolutionId)]
        : DEMO_SCENARIOS,
    [singleSolutionId]
  );

  const [activeId, setActiveId] = useState<SolutionId>(
    singleSolutionId ?? initialSolutionId
  );

  const [store, setStore] = useState<Record<string, DemoState>>(() => {
    const initial: Record<string, DemoState> = {};
    for (const sc of list) {
      initial[sc.id] = createInitialState(sc);
    }
    return initial;
  });

  const [benchResult, setBenchResult] = useState('');
  const [svgGeom, setSvgGeom] = useState<SvgTreeGeometry | null>(null);

  const hostRef = useRef<HTMLDivElement>(null);
  const treeRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const currentScenario = useMemo(
    () => list.find((s) => s.id === activeId) ?? list[0],
    [list, activeId]
  );

  const currentState = useMemo(
    () => store[currentScenario.id] ?? createInitialState(currentScenario),
    [store, currentScenario]
  );

  const isPass = useMemo(
    () => evaluateScenario(currentScenario, currentState),
    [currentScenario, currentState]
  );

  const leaves = useMemo(
    () => flattenLeaves(currentScenario),
    [currentScenario]
  );

  const templateVars = useMemo(
    () => getTemplateVars(currentScenario.id, currentState, locale),
    [currentScenario.id, currentState, locale]
  );

  const failingNodes = useMemo(
    () =>
      currentScenario.tree.filter(
        (node) => !evaluateNode(node, currentState)
      ),
    [currentScenario, currentState]
  );

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      onLiveChange?.(currentScenario, currentState);
    });
    return () => cancelAnimationFrame(raf);
  }, [currentScenario, currentState, onLiveChange]);

  const measureTree = useCallback(() => {
    const treeEl = treeRef.current;
    if (!treeEl || !treeEl.clientWidth) return;

    const leafEls = Array.from(
      treeEl.querySelectorAll<HTMLElement>('.leaf')
    );
    if (leafEls.length === 0) return;

    const W = treeEl.clientWidth;
    const H = treeEl.clientHeight + 20;
    const pad = Number.parseFloat(getComputedStyle(treeEl).paddingLeft) || 0;
    const x0 = pad + leafEls[0].offsetWidth + 10;
    const xr = W - pad - 10;
    const xg = x0 + (xr - x0) * 0.55;

    const mid = (el: HTMLElement) => el.offsetTop + el.offsetHeight / 2;
    const paths: SvgPathSpec[] = [];
    const circles: SvgCircleSpec[] = [];

    let leafIdx = 0;
    for (const node of currentScenario.tree) {
      if (node.children) {
        const ys = node.children.map(() => {
          const el = leafEls[leafIdx];
          leafIdx += 1;
          return el ? mid(el) : 0;
        });
        const gy = (ys[0] + ys[ys.length - 1]) / 2;

        node.children.forEach((child, idx) => {
          paths.push({
            d: joinPath(x0, ys[idx], xg, gy),
            active: Boolean(child.evaluate(currentState)),
          });
        });

        const nodePassed = evaluateNode(node, currentState);
        paths.push({
          d: joinPath(xg, gy, xr, H),
          active: nodePassed,
        });
        circles.push({
          cx: xg,
          cy: gy,
          active: nodePassed,
          label: demoMessages.ui.orLabel,
        });
      } else {
        const el = leafEls[leafIdx];
        leafIdx += 1;
        const y = el ? mid(el) : 0;
        paths.push({
          d: joinPath(x0, y, xr, H),
          active: evaluateNode(node, currentState),
        });
      }
    }

    setSvgGeom({
      viewBox: `0 0 ${W} ${H}`,
      height: H,
      paths,
      circles,
      stopStemD: isPass ? null : `M${xr} ${H - 14}V${H}`,
    });
  }, [currentScenario, currentState, isPass, demoMessages.ui.orLabel]);

  useEffect(() => {
    const raf = requestAnimationFrame(measureTree);
    const hostEl = hostRef.current;
    if (!hostEl) return () => cancelAnimationFrame(raf);

    const ro = new ResizeObserver(measureTree);
    ro.observe(hostEl);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [measureTree]);

  function handleFieldChange(fieldId: string, value: number | boolean) {
    setStore((prev) => ({
      ...prev,
      [currentScenario.id]: {
        ...(prev[currentScenario.id] ?? createInitialState(currentScenario)),
        [fieldId]: value,
      },
    }));
    setBenchResult('');
  }

  function handleSelectTab(nextId: SolutionId, focusButton = false) {
    const scrollLeft = tabsRef.current?.scrollLeft ?? 0;
    setActiveId(nextId);
    setBenchResult('');
    requestAnimationFrame(() => {
      if (tabsRef.current) {
        tabsRef.current.scrollLeft = scrollLeft;
      }
      if (focusButton) {
        tabRefs.current[nextId]?.focus({ preventScroll: true });
      }
    });
  }

  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const curIdx = list.findIndex((s) => s.id === currentScenario.id);
    const nextIdx =
      event.key === 'ArrowRight'
        ? (curIdx + 1) % list.length
        : (curIdx + list.length - 1) % list.length;
    handleSelectTab(list[nextIdx].id, true);
  }

  function handleRunBenchmark() {
    const start = performance.now();
    const passPct = computePassRate(currentScenario, currentState, 100_000);
    const elapsedMs = formatLocaleNumber(
      (performance.now() - start).toFixed(1),
      locale
    );
    setBenchResult(
      interpolate(demoMessages.ui.doneTemplate, {
        ms: elapsedMs,
        pct: String(passPct),
      })
    );
  }

  const scenarioContent = demoMessages.scenarios[currentScenario.id];
  const fieldsMap = scenarioContent.fields as unknown as Record<
    string,
    { label: string; unit: string }
  >;
  const leavesMap = scenarioContent.leaves as unknown as Record<
    string,
    string
  >;
  const reasonsMap = scenarioContent.reasons as unknown as Record<
    string,
    string
  >;

  return (
    <div
      ref={hostRef}
      id={id}
      className={`demo${list.length > 1 ? ' wide' : ''}`}
      style={
        washBackground
          ? ({
              background: 'var(--wash)',
              '--panel': 'var(--wash)',
            } as React.CSSProperties)
          : undefined
      }
    >
      {list.length > 1 && (
        <div
          ref={tabsRef}
          className="tabs"
          role="tablist"
          aria-label={demoMessages.ui.pick}
          onKeyDown={handleTabKeyDown}
        >
          {list.map((sc) => {
            const selected = sc.id === currentScenario.id;
            return (
              <button
                key={sc.id}
                ref={(el) => {
                  tabRefs.current[sc.id] = el;
                }}
                type="button"
                role="tab"
                data-k={sc.id}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                aria-controls={`${id}-in`}
                onClick={() => handleSelectTab(sc.id, true)}
              >
                <SolutionIcon name={sc.icon} />
                {demoMessages.scenarios[sc.id].tab}
              </button>
            );
          })}
        </div>
      )}

      <div
        className="in"
        id={`${id}-in`}
        role={list.length > 1 ? 'tabpanel' : undefined}
        aria-label={list.length > 1 ? scenarioContent.tab : undefined}
      >
        <div className="ctl">
          {currentScenario.fields.map((field) => {
            const inputId = `${id}-${field.id}`;
            const rawVal = currentState[field.id];
            const fieldMeta = fieldsMap[field.id];
            const label = fieldMeta?.label ?? field.id;
            const unit = fieldMeta?.unit ?? '';

            if (field.isToggle) {
              const checked = Boolean(rawVal);
              return (
                <label
                  key={field.id}
                  className={`f${field.isLaw ? ' law' : ''}`}
                  htmlFor={inputId}
                >
                  <span>
                    {field.isLaw ? (
                      <>
                        <b>{demoMessages.ui.law}</b>{' '}
                      </>
                    ) : null}
                    {label}
                  </span>
                  <input
                    type="checkbox"
                    role="switch"
                    id={inputId}
                    checked={checked}
                    onChange={(e) =>
                      handleFieldChange(field.id, e.target.checked)
                    }
                  />
                </label>
              );
            }

            const numVal = Number(rawVal);
            return (
              <label
                key={field.id}
                className={`f${field.isLaw ? ' law' : ''}`}
                htmlFor={inputId}
              >
                <span>
                  {field.isLaw ? (
                    <>
                      <b>{demoMessages.ui.law}</b>{' '}
                    </>
                  ) : null}
                  {label}
                </span>
                <output>
                  {formatLocaleNumber(numVal, locale)}
                  {unit}
                </output>
                <input
                  type="range"
                  id={inputId}
                  min={field.min}
                  max={field.max}
                  step={field.step}
                  value={numVal}
                  style={
                    {
                      '--p': getSliderPercent(field, numVal),
                    } as React.CSSProperties
                  }
                  onChange={(e) =>
                    handleFieldChange(field.id, Number(e.target.value))
                  }
                />
              </label>
            );
          })}
        </div>

        <div className="side">
          <div ref={treeRef} className="tree">
            <svg
              className="map"
              aria-hidden="true"
              viewBox={svgGeom?.viewBox}
              style={svgGeom ? { height: `${svgGeom.height}px` } : undefined}
            >
              {svgGeom && (
                <>
                  {svgGeom.paths
                    .filter((p) => !p.active)
                    .map((p, idx) => (
                      <path key={`off-${idx}`} d={p.d} />
                    ))}
                  {svgGeom.paths
                    .filter((p) => p.active)
                    .map((p, idx) => (
                      <path key={`on-${idx}`} d={p.d} className="on" />
                    ))}
                  {svgGeom.paths
                    .filter((p) => p.active)
                    .map((p, idx) => (
                      <path key={`run-${idx}`} d={p.d} className="run" />
                    ))}
                  {svgGeom.circles.map((c, idx) => (
                    <g key={`c-${idx}`}>
                      <circle
                        cx={c.cx}
                        cy={c.cy}
                        r={8}
                        className={c.active ? 'on' : undefined}
                      />
                      <text x={c.cx - 14} y={c.cy + 4}>
                        {c.label}
                      </text>
                    </g>
                  ))}
                  {svgGeom.stopStemD && (
                    <path
                      d={svgGeom.stopStemD}
                      style={{ stroke: 'var(--stopfill)' }}
                    />
                  )}
                </>
              )}
            </svg>

            {leaves.map((leaf) => {
              const passed = leaf.evaluate(currentState);
              const leafText = interpolate(
                leavesMap[leaf.key] ?? '',
                templateVars
              );
              return (
                <div
                  key={leaf.key}
                  className={`leaf${passed ? '' : ' no'}`}
                >
                  <i>{passed ? <LeafPassIcon /> : <LeafFailIcon />}</i>
                  <span>
                    {leafText}
                    <span className="skip">
                      {passed
                        ? demoMessages.ui.passSuffix
                        : demoMessages.ui.failSuffix}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>

          <div className={`verdict${isPass ? '' : ' no'}`} role="status">
            {isPass ? (
              <>
                <b>{scenarioContent.okTitle}</b>
                <span>{scenarioContent.okDesc}</span>
              </>
            ) : (
              <>
                <b>{scenarioContent.noTitle}</b>
                <span>
                  {demoMessages.ui.why}
                  {failingNodes
                    .map((node) =>
                      interpolate(reasonsMap[node.key] ?? '', templateVars)
                    )
                    .join('; ')}
                  .
                </span>
              </>
            )}
          </div>
        </div>

        <div className="foot">
          <button
            type="button"
            className="bench"
            onClick={handleRunBenchmark}
          >
            {demoMessages.ui.run}
          </button>
          <output>{benchResult}</output>
          <span>{demoMessages.ui.note}</span>
        </div>
      </div>
    </div>
  );
}
