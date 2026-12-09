import { useEffect, useRef, useState, type CSSProperties } from 'react';
import '@/styles/blog.css';

type EventKind =
  | 'packets'
  | 'closed'
  | 'boundary'
  | 'game'
  | 'scheduler'
  | 'ready'
  | 'encode'
  | 'verify'
  | 'send'
  | 'skip';

interface TimelineEvent {
  label: string;
  detail?: string;
  start: number;
  end: number;
  kind: EventKind;
}

interface Lane {
  name: string;
  phases: { label: string; kind: EventKind }[];
  events: TimelineEvent[];
}

interface Scenario {
  id: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  tone: 'safe' | 'warning';
  lanes: Lane[];
}

const packetPhases: Lane['phases'] = [
  { label: 'drain + close', kind: 'closed' },
  { label: 'process packets', kind: 'packets' },
];

const gamePhases: Lane['phases'] = [
  { label: 'handoff', kind: 'boundary' },
  { label: 'game logic', kind: 'game' },
];

const schedulerPhases: Lane['phases'] = [
  { label: 'run epoch', kind: 'scheduler' },
  { label: 'ready', kind: 'ready' },
];

const senderPhases: Lane['phases'] = [
  { label: 'snapshot', kind: 'boundary' },
  { label: 'encode', kind: 'encode' },
  { label: 'verify', kind: 'verify' },
  { label: 'send', kind: 'send' },
];

const packetCadence: TimelineEvent[] = [
  { label: 'Drain + close', start: 0, end: 5.3, kind: 'closed' },
  { label: 'Packets flow continuously', start: 5.3, end: 41.5, kind: 'packets' },
  { label: 'Drain + close', start: 41.7, end: 47, kind: 'closed' },
  { label: 'Packets flow continuously', start: 47, end: 83.1, kind: 'packets' },
  { label: 'Drain + close', start: 83.3, end: 88.6, kind: 'closed' },
  { label: 'Packets flow continuously', start: 88.6, end: 100, kind: 'packets' },
];

const gameCadence: TimelineEvent[] = [
  { label: 'Handoff', start: 0, end: 1.3, kind: 'boundary' },
  { label: 'Game logic', start: 1.3, end: 5.3, kind: 'game' },
  { label: 'Commit + handoff', start: 41.7, end: 43, kind: 'boundary' },
  { label: 'Game logic', start: 43, end: 47, kind: 'game' },
  { label: 'Commit + handoff', start: 83.3, end: 84.6, kind: 'boundary' },
  { label: 'Game logic', start: 84.6, end: 88.6, kind: 'game' },
];

const healthyScheduler: TimelineEvent[] = [
  { label: 'Epoch A', detail: 'running', start: 1.2, end: 10.5, kind: 'scheduler' },
  { label: 'Ready', start: 10.5, end: 41.5, kind: 'ready' },
  { label: 'Epoch B', detail: 'running', start: 42.9, end: 52.2, kind: 'scheduler' },
  { label: 'Ready', start: 52.2, end: 83.1, kind: 'ready' },
  { label: 'Epoch C', detail: 'running', start: 84.5, end: 93.8, kind: 'scheduler' },
  { label: 'Ready', start: 93.8, end: 100, kind: 'ready' },
];

const healthySender: TimelineEvent[] = [
  { label: 'Prep', detail: 'snapshot', start: 0.6, end: 2, kind: 'boundary' },
  { label: 'Encode', start: 2, end: 9, kind: 'encode' },
  { label: 'Verify', start: 9, end: 10.5, kind: 'verify' },
  { label: 'Send', start: 10.5, end: 12, kind: 'send' },
  { label: 'Prep', detail: 'snapshot', start: 42.3, end: 43.7, kind: 'boundary' },
  { label: 'Encode', start: 43.7, end: 50.7, kind: 'encode' },
  { label: 'Verify', start: 50.7, end: 52.2, kind: 'verify' },
  { label: 'Send', start: 52.2, end: 53.7, kind: 'send' },
  { label: 'Prep', start: 84, end: 85.4, kind: 'boundary' },
  { label: 'Encode', start: 85.4, end: 92.4, kind: 'encode' },
  { label: 'Verify', start: 92.4, end: 93.9, kind: 'verify' },
  { label: 'Send', start: 93.9, end: 95.4, kind: 'send' },
];

const scenarios: Scenario[] = [
  {
    id: 'healthy',
    label: 'Normal cadence',
    eyebrow: 'Normal cadence',
    title: 'Packets keep flowing while background work overlaps',
    description:
      'Packet workers use the whole inter-tick window instead of building one large queue for the next game tick. At the boundary, admission closes briefly while ready scheduler state and gameplay are applied safely.',
    tone: 'safe',
    lanes: [
      { name: 'Packet workers', phases: packetPhases, events: packetCadence },
      { name: 'Game tick', phases: gamePhases, events: gameCadence },
      { name: 'Chunk scheduler', phases: schedulerPhases, events: healthyScheduler },
      { name: 'Chunk sender', phases: senderPhases, events: healthySender },
    ],
  },
  {
    id: 'slow',
    label: 'Slow scheduler',
    eyebrow: 'Scheduler overrun',
    title: 'The game tick skips the handoff instead of waiting',
    description:
      'Epoch A is still running at +50 ms, so the game tick keeps the last committed chunk state and continues. Once the epoch becomes Ready, a later boundary commits it and launches Epoch B.',
    tone: 'warning',
    lanes: [
      {
        name: 'Packet workers',
        phases: packetPhases,
        events: [
          { label: 'Drain + close', start: 0, end: 5.3, kind: 'closed' },
          { label: 'Packets flow continuously', start: 5.3, end: 41.5, kind: 'packets' },
          { label: 'Drain + close', start: 41.7, end: 47.5, kind: 'closed' },
          { label: 'Packets flow continuously', start: 47.5, end: 83.1, kind: 'packets' },
          { label: 'Drain + close', start: 83.3, end: 88.6, kind: 'closed' },
          { label: 'Packets flow continuously', start: 88.6, end: 100, kind: 'packets' },
        ],
      },
      {
        name: 'Game tick',
        phases: [
          { label: 'handoff', kind: 'boundary' },
          { label: 'skip', kind: 'skip' },
          { label: 'game logic', kind: 'game' },
        ],
        events: [
          { label: 'Handoff', start: 0, end: 1.3, kind: 'boundary' },
          { label: 'Game logic', start: 1.3, end: 5.3, kind: 'game' },
          { label: 'Skip', detail: 'still running', start: 41.7, end: 43.5, kind: 'skip' },
          { label: 'Game logic', start: 43.5, end: 47.5, kind: 'game' },
          { label: 'Commit + handoff', start: 83.3, end: 84.6, kind: 'boundary' },
          { label: 'Game logic', start: 84.6, end: 88.6, kind: 'game' },
        ],
      },
      {
        name: 'Chunk scheduler',
        phases: schedulerPhases,
        events: [
          { label: 'Epoch A', detail: 'running late', start: 1.2, end: 55, kind: 'scheduler' },
          { label: 'Ready', detail: 'wait for boundary', start: 55, end: 83.1, kind: 'ready' },
          { label: 'Epoch B', detail: 'running', start: 84.5, end: 93.8, kind: 'scheduler' },
          { label: 'Ready', start: 93.8, end: 100, kind: 'ready' },
        ],
      },
      { name: 'Chunk sender', phases: senderPhases, events: healthySender },
    ],
  },
  {
    id: 'changed',
    label: 'Chunk changed',
    eyebrow: 'Stale encode',
    title: 'A revision check prevents stale chunk data from escaping',
    description:
      'The sender snapshots revision 42, but gameplay changes the chunk to revision 43 while it is being encoded. The old result fails validation, is discarded, and the next pass starts from fresh state.',
    tone: 'warning',
    lanes: [
      { name: 'Packet workers', phases: packetPhases, events: packetCadence },
      {
        name: 'Game tick',
        phases: [
          { label: 'handoff', kind: 'boundary' },
          { label: 'mutate state', kind: 'game' },
        ],
        events: [
          { label: 'Handoff', start: 0, end: 1.3, kind: 'boundary' },
          { label: 'Game logic', detail: 'chunk r42 → r43', start: 1.3, end: 5.3, kind: 'game' },
          { label: 'Commit + handoff', start: 41.7, end: 43, kind: 'boundary' },
          { label: 'Game logic', start: 43, end: 47, kind: 'game' },
          { label: 'Commit + handoff', start: 83.3, end: 84.6, kind: 'boundary' },
          { label: 'Game logic', start: 84.6, end: 88.6, kind: 'game' },
        ],
      },
      { name: 'Chunk scheduler', phases: schedulerPhases, events: healthyScheduler },
      {
        name: 'Chunk sender',
        phases: [
          { label: 'snapshot', kind: 'boundary' },
          { label: 'encode', kind: 'encode' },
          { label: 'discard', kind: 'skip' },
          { label: 'verify', kind: 'verify' },
          { label: 'send', kind: 'send' },
        ],
        events: [
          { label: 'Prep', detail: 'snapshot r42', start: 0.6, end: 2, kind: 'boundary' },
          { label: 'Encode r42', start: 2, end: 9, kind: 'encode' },
          { label: 'Discard', detail: 'revision mismatch', start: 9, end: 13, kind: 'skip' },
          { label: 'Prep', detail: 'snapshot r43', start: 42.3, end: 43.7, kind: 'boundary' },
          { label: 'Encode r43', start: 43.7, end: 50.7, kind: 'encode' },
          { label: 'Verify', detail: 'still r43', start: 50.7, end: 52.2, kind: 'verify' },
          { label: 'Send', start: 52.2, end: 53.7, kind: 'send' },
          { label: 'Prep', start: 84, end: 85.4, kind: 'boundary' },
          { label: 'Encode', start: 85.4, end: 92.4, kind: 'encode' },
          { label: 'Verify', start: 92.4, end: 93.9, kind: 'verify' },
          { label: 'Send', start: 93.9, end: 95.4, kind: 'send' },
        ],
      },
    ],
  },
];

const CYCLE_DURATION = 8_000;

export default function TickArchitecture() {
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const elapsedRef = useRef(0);
  const prevFrameRef = useRef(0);

  useEffect(() => {
    if (!running) return;
    prevFrameRef.current = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      elapsedRef.current = (elapsedRef.current + (now - prevFrameRef.current)) % CYCLE_DURATION;
      prevFrameRef.current = now;
      setProgress(elapsedRef.current / CYCLE_DURATION);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [running]);

  const selectScenario = (id: string) => {
    setActiveId(id);
    elapsedRef.current = 0;
    setProgress(0);
  };

  return (
    <figure className="tick-architecture" aria-labelledby="tick-architecture-title">
      <div className="tick-architecture__glow" aria-hidden="true" />

      <header className="tick-architecture__header">
        <div>
          <p className="tick-architecture__kicker">Steel&apos;s runtime architecture</p>
          <h3 id="tick-architecture-title">Continuous work, one safe boundary</h3>
        </div>

        <button
          className="tick-architecture__play"
          type="button"
          data-paused={running ? 'false' : 'true'}
          aria-pressed={!running}
          aria-label={running ? 'Pause timeline animation' : 'Play timeline animation'}
          onClick={() => setRunning((r) => !r)}
        >
          <svg className="tick-architecture__pause-icon" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M4 3.25h2.5v9.5H4zm5.5 0H12v9.5H9.5z" />
          </svg>
          <svg className="tick-architecture__play-icon" viewBox="0 0 16 16" aria-hidden="true">
            <path d="m4.75 2.75 8 5.25-8 5.25z" />
          </svg>
          <span>{running ? 'Pause' : 'Play'}</span>
        </button>
      </header>

      <div className="tick-architecture__scenario-picker" aria-label="Timeline scenario">
        {scenarios.map((scenario) => (
          <button
            key={scenario.id}
            type="button"
            aria-pressed={activeId === scenario.id}
            onClick={() => selectScenario(scenario.id)}
          >
            {scenario.label}
          </button>
        ))}
      </div>

      {scenarios.map((scenario) => {
        const isActive = scenario.id === activeId;
        return (
          <section
            key={scenario.id}
            className="tick-architecture__scenario"
            hidden={!isActive}
            aria-hidden={!isActive}
            style={{ '--playhead-position': `${progress * 100}%` } as CSSProperties}
          >
            <div className="tick-architecture__axis" aria-hidden="true">
              <span>Tick N</span>
              <span>+50 ms</span>
              <span>+100 ms</span>
            </div>

            <div className="tick-architecture__lanes">
              <div className="tick-architecture__boundaries" aria-hidden="true">
                <i />
                <i />
                <i />
                <span className="tick-architecture__playhead" />
              </div>

              {scenario.lanes.map((lane) => (
                <div key={lane.name} className="tick-architecture__lane">
                  <div className="tick-architecture__lane-label">
                    <strong>{lane.name}</strong>
                    <span className="tick-architecture__lane-phases">
                      {lane.phases.map((phase) => (
                        <span
                          key={phase.label}
                          className={`tick-architecture__lane-phase tick-architecture__lane-phase--${phase.kind}`}
                        >
                          {phase.label}
                        </span>
                      ))}
                    </span>
                  </div>
                  <div className="tick-architecture__track">
                    {lane.events.map((event, idx) => {
                      const start = event.start / 100;
                      const end = event.end / 100;
                      let eventProgress = 0;
                      let state = 'upcoming';
                      if (progress >= end) {
                        eventProgress = 1;
                        state = 'past';
                      } else if (progress >= start) {
                        eventProgress = (progress - start) / (end - start);
                        state = 'active';
                      }
                      return (
                        <div
                          key={`${event.label}-${idx}`}
                          className={`tick-architecture__event tick-architecture__event--${event.kind}`}
                          data-state={state}
                          style={
                            {
                              '--event-left': `${event.start}%`,
                              '--event-end': `${event.end}%`,
                              '--event-progress': `${Math.max(0, Math.min(1, eventProgress)) * 100}%`,
                            } as CSSProperties
                          }
                          title={event.detail ? `${event.label}: ${event.detail}` : event.label}
                        >
                          <span className="tick-architecture__event-label">{event.label}</span>
                          {event.detail && (
                            <span className="tick-architecture__event-detail">{event.detail}</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className={`tick-architecture__explanation tick-architecture__explanation--${scenario.tone}`}>
              <span className="tick-architecture__status-dot" aria-hidden="true" />
              <div>
                <p>{scenario.eyebrow}</p>
                <strong>{scenario.title}</strong>
                <span>{scenario.description}</span>
              </div>
            </div>
          </section>
        );
      })}

      <figcaption>
        Conceptual timing, expanded for clarity rather than measured to scale. Chunk
        sending validates the player send epoch, holder identity, ticking-readiness
        generation, and packet-content revision before committing a packet.
      </figcaption>
    </figure>
  );
}
