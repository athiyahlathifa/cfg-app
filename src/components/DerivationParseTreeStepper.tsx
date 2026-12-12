import React, { useState, useMemo, useEffect } from 'react';
import {
  GitBranch,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
} from 'lucide-react';

type Strategy = 'lm' | 'rm';

interface BlueprintNode {
  id: string;
  symbol: string;
  isNonTerminal: boolean;
  ruleLabel?: string;
  children?: BlueprintNode[];
}

interface GrammarScenario {
  id: string;
  grammarGroup: 'anbn' | 'expr';
  grammarTitle: string;
  grammarRules: string;
  sampleLabel: string;
  targetYield: string;
  ambiguityNote?: string;
  blueprint: BlueprintNode;
}

const SCENARIOS: GrammarScenario[] = [
  {
    id: 'anbn-2',
    grammarGroup: 'anbn',
    grammarTitle: 'Grammar 1: S → aSb | ab',
    grammarRules: 'S → aSb | ab',
    sampleLabel: 'aabb (n = 2)',
    targetYield: 'a a b b',
    blueprint: {
      id: 'n0',
      symbol: 'S',
      isNonTerminal: true,
      ruleLabel: 'S → aSb',
      children: [
        { id: 'n1', symbol: 'a', isNonTerminal: false },
        {
          id: 'n2',
          symbol: 'S',
          isNonTerminal: true,
          ruleLabel: 'S → ab',
          children: [
            { id: 'n3', symbol: 'a', isNonTerminal: false },
            { id: 'n4', symbol: 'b', isNonTerminal: false },
          ],
        },
        { id: 'n5', symbol: 'b', isNonTerminal: false },
      ],
    },
  },
  {
    id: 'anbn-3',
    grammarGroup: 'anbn',
    grammarTitle: 'Grammar 1: S → aSb | ab',
    grammarRules: 'S → aSb | ab',
    sampleLabel: 'aaabbb (n = 3)',
    targetYield: 'a a a b b b',
    blueprint: {
      id: 's0',
      symbol: 'S',
      isNonTerminal: true,
      ruleLabel: 'S → aSb',
      children: [
        { id: 's1', symbol: 'a', isNonTerminal: false },
        {
          id: 's2',
          symbol: 'S',
          isNonTerminal: true,
          ruleLabel: 'S → aSb',
          children: [
            { id: 's3', symbol: 'a', isNonTerminal: false },
            {
              id: 's4',
              symbol: 'S',
              isNonTerminal: true,
              ruleLabel: 'S → ab',
              children: [
                { id: 's5', symbol: 'a', isNonTerminal: false },
                { id: 's6', symbol: 'b', isNonTerminal: false },
              ],
            },
            { id: 's7', symbol: 'b', isNonTerminal: false },
          ],
        },
        { id: 's8', symbol: 'b', isNonTerminal: false },
      ],
    },
  },
  {
    id: 'expr-prec',
    grammarGroup: 'expr',
    grammarTitle: 'Grammar 2: E → E + E | E * E | (E) | id',
    grammarRules: 'E → E + E | E * E | (E) | id',
    sampleLabel: 'id + id * id (Pohon 1: * Lebih Dalam)',
    targetYield: 'id + id * id',
    ambiguityNote:
      'Pohon Penurunan 1 mengelompokkan id + (id * id) sehingga perkalian dievaluasi lebih dahulu.',
    blueprint: {
      id: 'e0',
      symbol: 'E',
      isNonTerminal: true,
      ruleLabel: 'E → E + E',
      children: [
        {
          id: 'e1',
          symbol: 'E',
          isNonTerminal: true,
          ruleLabel: 'E → id',
          children: [{ id: 'e2', symbol: 'id', isNonTerminal: false }],
        },
        { id: 'e3', symbol: '+', isNonTerminal: false },
        {
          id: 'e4',
          symbol: 'E',
          isNonTerminal: true,
          ruleLabel: 'E → E * E',
          children: [
            {
              id: 'e5',
              symbol: 'E',
              isNonTerminal: true,
              ruleLabel: 'E → id',
              children: [{ id: 'e6', symbol: 'id', isNonTerminal: false }],
            },
            { id: 'e7', symbol: '*', isNonTerminal: false },
            {
              id: 'e8',
              symbol: 'E',
              isNonTerminal: true,
              ruleLabel: 'E → id',
              children: [{ id: 'e9', symbol: 'id', isNonTerminal: false }],
            },
          ],
        },
      ],
    },
  },
  {
    id: 'expr-ambig',
    grammarGroup: 'expr',
    grammarTitle: 'Grammar 2: E → E + E | E * E | (E) | id',
    grammarRules: 'E → E + E | E * E | (E) | id',
    sampleLabel: 'id + id * id (Pohon 2: Bukti Ambigu)',
    targetYield: 'id + id * id',
    ambiguityNote:
      'Pohon Penurunan 2 menghasilkan untai identik "id + id * id", namun mengelompokkan (id + id) * id. Adanya 2 Parse Tree berbeda membuktikan grammar ini ambigu.',
    blueprint: {
      id: 'a0',
      symbol: 'E',
      isNonTerminal: true,
      ruleLabel: 'E → E * E',
      children: [
        {
          id: 'a1',
          symbol: 'E',
          isNonTerminal: true,
          ruleLabel: 'E → E + E',
          children: [
            {
              id: 'a2',
              symbol: 'E',
              isNonTerminal: true,
              ruleLabel: 'E → id',
              children: [{ id: 'a3', symbol: 'id', isNonTerminal: false }],
            },
            { id: 'a4', symbol: '+', isNonTerminal: false },
            {
              id: 'a5',
              symbol: 'E',
              isNonTerminal: true,
              ruleLabel: 'E → id',
              children: [{ id: 'a6', symbol: 'id', isNonTerminal: false }],
            },
          ],
        },
        { id: 'a7', symbol: '*', isNonTerminal: false },
        {
          id: 'a8',
          symbol: 'E',
          isNonTerminal: true,
          ruleLabel: 'E → id',
          children: [{ id: 'a9', symbol: 'id', isNonTerminal: false }],
        },
      ],
    },
  },
  {
    id: 'expr-parens',
    grammarGroup: 'expr',
    grammarTitle: 'Grammar 2: E → E + E | E * E | (E) | id',
    grammarRules: 'E → E + E | E * E | (E) | id',
    sampleLabel: '(id + id) * id',
    targetYield: '( id + id ) * id',
    blueprint: {
      id: 'p0',
      symbol: 'E',
      isNonTerminal: true,
      ruleLabel: 'E → E * E',
      children: [
        {
          id: 'p1',
          symbol: 'E',
          isNonTerminal: true,
          ruleLabel: 'E → (E)',
          children: [
            { id: 'p2', symbol: '(', isNonTerminal: false },
            {
              id: 'p3',
              symbol: 'E',
              isNonTerminal: true,
              ruleLabel: 'E → E + E',
              children: [
                {
                  id: 'p4',
                  symbol: 'E',
                  isNonTerminal: true,
                  ruleLabel: 'E → id',
                  children: [{ id: 'p5', symbol: 'id', isNonTerminal: false }],
                },
                { id: 'p6', symbol: '+', isNonTerminal: false },
                {
                  id: 'p7',
                  symbol: 'E',
                  isNonTerminal: true,
                  ruleLabel: 'E → id',
                  children: [{ id: 'p8', symbol: 'id', isNonTerminal: false }],
                },
              ],
            },
            { id: 'p9', symbol: ')', isNonTerminal: false },
          ],
        },
        { id: 'p10', symbol: '*', isNonTerminal: false },
        {
          id: 'p11',
          symbol: 'E',
          isNonTerminal: true,
          ruleLabel: 'E → id',
          children: [{ id: 'p12', symbol: 'id', isNonTerminal: false }],
        },
      ],
    },
  },
];

interface PartialTreeNode {
  id: string;
  symbol: string;
  isNonTerminal: boolean;
  expanded: boolean;
  children: PartialTreeNode[];
}

interface DerivationSnapshot {
  stepNumber: number;
  ruleApplied: string;
  expandedNodeId: string | null;
  newChildIds: string[];
  nextTargetNodeId: string | null;
  sententialTokens: { id: string; symbol: string; isNonTerminal: boolean }[];
  tree: PartialTreeNode;
}

function clonePartialTree(node: PartialTreeNode): PartialTreeNode {
  return {
    ...node,
    children: node.children.map(clonePartialTree),
  };
}

function findBlueprintById(root: BlueprintNode, id: string): BlueprintNode | null {
  if (root.id === id) return root;
  if (root.children) {
    for (const ch of root.children) {
      const found = findBlueprintById(ch, id);
      if (found) return found;
    }
  }
  return null;
}

function collectLeaves(
  node: PartialTreeNode,
  acc: { id: string; symbol: string; isNonTerminal: boolean; expanded: boolean }[] = []
) {
  if (node.children.length === 0) {
    acc.push({
      id: node.id,
      symbol: node.symbol,
      isNonTerminal: node.isNonTerminal,
      expanded: node.expanded,
    });
  } else {
    for (const ch of node.children) {
      collectLeaves(ch, acc);
    }
  }
  return acc;
}

function expandNodeInPlace(
  current: PartialTreeNode,
  targetId: string,
  blueprintRoot: BlueprintNode
): { ruleLabel: string; newChildIds: string[] } | null {
  if (current.id === targetId) {
    const bp = findBlueprintById(blueprintRoot, targetId);
    if (!bp || !bp.children) return null;
    current.expanded = true;
    current.children = bp.children.map((ch) => ({
      id: ch.id,
      symbol: ch.symbol,
      isNonTerminal: ch.isNonTerminal,
      expanded: false,
      children: [],
    }));
    return {
      ruleLabel: bp.ruleLabel ?? `${bp.symbol} → ...`,
      newChildIds: bp.children.map((c) => c.id),
    };
  }
  for (const ch of current.children) {
    const res = expandNodeInPlace(ch, targetId, blueprintRoot);
    if (res) return res;
  }
  return null;
}

function buildSnapshots(blueprint: BlueprintNode, strategy: Strategy): DerivationSnapshot[] {
  const initialTree: PartialTreeNode = {
    id: blueprint.id,
    symbol: blueprint.symbol,
    isNonTerminal: blueprint.isNonTerminal,
    expanded: false,
    children: [],
  };

  const getNextExpandableId = (tree: PartialTreeNode): string | null => {
    const leaves = collectLeaves(tree);
    const candidates = leaves.filter((lf) => {
      if (!lf.isNonTerminal) return false;
      const bp = findBlueprintById(blueprint, lf.id);
      return Boolean(bp && bp.children && bp.children.length > 0);
    });
    if (candidates.length === 0) return null;
    return strategy === 'lm'
      ? candidates[0].id
      : candidates[candidates.length - 1].id;
  };

  const snapshots: DerivationSnapshot[] = [];
  let workingTree = clonePartialTree(initialTree);

  snapshots.push({
    stepNumber: 0,
    ruleApplied: `Simbol Awal (${blueprint.symbol})`,
    expandedNodeId: null,
    newChildIds: [blueprint.id],
    nextTargetNodeId: getNextExpandableId(workingTree),
    sententialTokens: collectLeaves(workingTree).map(({ id, symbol, isNonTerminal }) => ({
      id,
      symbol,
      isNonTerminal,
    })),
    tree: clonePartialTree(workingTree),
  });

  let step = 1;
  while (true) {
    const nextId = getNextExpandableId(workingTree);
    if (!nextId) break;
    workingTree = clonePartialTree(workingTree);
    const expandedInfo = expandNodeInPlace(workingTree, nextId, blueprint);
    if (!expandedInfo) break;

    snapshots.push({
      stepNumber: step,
      ruleApplied: expandedInfo.ruleLabel,
      expandedNodeId: nextId,
      newChildIds: expandedInfo.newChildIds,
      nextTargetNodeId: getNextExpandableId(workingTree),
      sententialTokens: collectLeaves(workingTree).map(({ id, symbol, isNonTerminal }) => ({
        id,
        symbol,
        isNonTerminal,
      })),
      tree: clonePartialTree(workingTree),
    });
    step++;
  }

  return snapshots;
}

interface PositionedNode {
  id: string;
  symbol: string;
  isNonTerminal: boolean;
  x: number;
  y: number;
  isLeaf: boolean;
}

interface TreeEdge {
  fromId: string;
  toId: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

function layoutParseTree(root: PartialTreeNode): {
  nodes: PositionedNode[];
  edges: TreeEdge[];
  width: number;
  height: number;
} {
  let leafIndex = 0;
  const xSpacing = 62;
  const ySpacing = 64;
  const padX = 48;
  const padY = 38;

  const nodes: PositionedNode[] = [];
  const edges: TreeEdge[] = [];
  let maxDepth = 0;

  function traverse(node: PartialTreeNode, depth: number): { x: number; y: number } {
    maxDepth = Math.max(maxDepth, depth);
    const y = padY + depth * ySpacing;

    if (node.children.length === 0) {
      const x = padX + leafIndex * xSpacing;
      leafIndex++;
      nodes.push({
        id: node.id,
        symbol: node.symbol,
        isNonTerminal: node.isNonTerminal,
        x,
        y,
        isLeaf: true,
      });
      return { x, y };
    }

    const childCoords = node.children.map((ch) => {
      const coord = traverse(ch, depth + 1);
      return { child: ch, ...coord };
    });

    const x =
      (childCoords[0].x + childCoords[childCoords.length - 1].x) / 2;

    nodes.push({
      id: node.id,
      symbol: node.symbol,
      isNonTerminal: node.isNonTerminal,
      x,
      y,
      isLeaf: false,
    });

    for (const cc of childCoords) {
      edges.push({
        fromId: node.id,
        toId: cc.child.id,
        x1: x,
        y1: y,
        x2: cc.x,
        y2: cc.y,
      });
    }

    return { x, y };
  }

  traverse(root, 0);

  const width = Math.max(320, padX * 2 + Math.max(0, leafIndex - 1) * xSpacing);
  const height = Math.max(170, padY * 2 + maxDepth * ySpacing + 18);

  return { nodes, edges, width, height };
}

export const DerivationParseTreeStepper: React.FC = () => {
  const [scenarioId, setScenarioId] = useState<string>('expr-prec');
  const [strategy, setStrategy] = useState<Strategy>('lm');
  const [stepIdx, setStepIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);

  const scenario =
    SCENARIOS.find((sc) => sc.id === scenarioId) ?? SCENARIOS[0];

  const snapshots = useMemo(
    () => buildSnapshots(scenario.blueprint, strategy),
    [scenario, strategy]
  );

  const safeStepIdx = Math.min(stepIdx, snapshots.length - 1);
  const current = snapshots[safeStepIdx];
  const isFinished = safeStepIdx === snapshots.length - 1;

  useEffect(() => {
    if (!isPlaying) return;
    if (safeStepIdx >= snapshots.length - 1) {
      setIsPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setStepIdx((prev) => Math.min(prev + 1, snapshots.length - 1));
    }, 1050);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeStepIdx, snapshots.length]);

  const handleSelectScenario = (newId: string) => {
    setIsPlaying(false);
    setScenarioId(newId);
    setStepIdx(0);
  };

  const handleSelectStrategy = (newStrat: Strategy) => {
    setIsPlaying(false);
    setStrategy(newStrat);
    setStepIdx(0);
  };

  const treeLayout = useMemo(() => layoutParseTree(current.tree), [current.tree]);

  return (
    <div id="sim-derivation" className="editorial-card p-5 sm:p-7 scroll-mt-24">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-blush-border">
        <div className="flex items-center gap-2">
          <span className="meta-tag bg-blush border border-blush-border px-2.5 py-1 rounded-full">
            SIMULATOR INTERAKTIF 03
          </span>
          <span className="meta-tag">DERIVASI &amp; PARSE TREE</span>
        </div>
        <span className="font-mono text-xs font-semibold text-rose-dusty bg-blush border border-blush-border px-2.5 py-1 rounded-md">
          {scenario.grammarRules}
        </span>
      </div>

      <div className="mt-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <h3 className="font-serif text-xl sm:text-2xl font-semibold text-charcoal flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-rose-dusty shrink-0" />
          <span>CFG Derivation &amp; Visual Parse Tree Stepper</span>
        </h3>

        {/* Leftmost vs Rightmost switch */}
        <div className="inline-flex rounded-lg border border-blush-border bg-alabaster p-1 self-start">
          <button
            type="button"
            onClick={() => handleSelectStrategy('lm')}
            className={`px-3 py-1 rounded-md text-xs font-mono font-semibold transition-all ${
              strategy === 'lm'
                ? 'bg-rose-dusty text-white'
                : 'text-charcoal hover:bg-blush'
            }`}
          >
            Leftmost (⇒lm)
          </button>
          <button
            type="button"
            onClick={() => handleSelectStrategy('rm')}
            className={`px-3 py-1 rounded-md text-xs font-mono font-semibold transition-all ${
              strategy === 'rm'
                ? 'bg-rose-dusty text-white'
                : 'text-charcoal hover:bg-blush'
            }`}
          >
            Rightmost (⇒rm)
          </button>
        </div>
      </div>

      {/* Scenario Selector Pills */}
      <div className="mt-4 bg-alabaster border border-blush-border rounded-xl p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="meta-tag mr-1">PILIH GRAMMAR &amp; UNTAI:</span>
          {SCENARIOS.map((sc) => {
            const active = sc.id === scenario.id;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleSelectScenario(sc.id)}
                className={`px-3 py-1.5 rounded-lg font-mono text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-rose-dusty text-white border-rose-dusty'
                    : 'bg-white text-charcoal border-blush-border hover:bg-blush hover:border-rose-soft'
                }`}
              >
                {sc.sampleLabel}
              </button>
            );
          })}
        </div>

        {scenario.ambiguityNote && (
          <p className="mt-3 text-xs sm:text-sm text-charcoal-body bg-blush border border-blush-border rounded-lg px-3.5 py-2 leading-relaxed">
            <strong className="font-semibold text-rose-dusty">Catatan Ambiguitas: </strong>
            {scenario.ambiguityNote}
          </p>
        )}
      </div>

      {/* Stepper Transport Controls */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 bg-white border border-blush-border rounded-xl p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={safeStepIdx === 0}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((prev) => Math.max(0, prev - 1));
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-blush-border bg-alabaster text-charcoal hover:bg-blush disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <button
            type="button"
            disabled={isFinished}
            onClick={() => {
              setIsPlaying(false);
              setStepIdx((prev) => Math.min(snapshots.length - 1, prev + 1));
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold bg-rose-dusty text-white hover:bg-charcoal disabled:opacity-40 disabled:pointer-events-none transition-colors"
          >
            <span>Langkah Berikutnya</span>
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (isFinished) {
                setStepIdx(0);
                setIsPlaying(true);
              } else {
                setIsPlaying((prev) => !prev);
              }
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-rose-soft bg-blush text-rose-dusty hover:border-rose-dusty transition-colors"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Jeda Otomatis' : 'Putar Otomatis'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setStepIdx(0);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-blush-border bg-white text-charcoal hover:bg-alabaster transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>

        <div className="font-mono text-xs font-semibold text-charcoal bg-alabaster border border-blush-border px-3 py-1.5 rounded-lg">
          Langkah {safeStepIdx} / {snapshots.length - 1} •{' '}
          <span className="text-rose-dusty">{current.ruleApplied}</span>
        </div>
      </div>

      {/* Main Split View: Sentential Form History + Live SVG Parse Tree */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Sentential Form & Derivation Trace */}
        <div className="lg:col-span-5 bg-alabaster border border-blush-border rounded-xl p-4 flex flex-col justify-between">
          <div>
            <span className="meta-tag">BENTUK SENTENSIAL SAAT INI (SENTENTIAL FORM)</span>
            <div className="mt-2.5 bg-white border border-blush-border rounded-xl p-3.5 flex flex-wrap items-center gap-1.5 min-h-[56px]">
              {current.sententialTokens.map((tok) => {
                const isNextToExpand = tok.id === current.nextTargetNodeId;
                return (
                  <span
                    key={tok.id}
                    className={`px-2.5 py-1 rounded-md font-mono text-sm font-semibold border transition-all ${
                      isNextToExpand
                        ? 'bg-rose-dusty text-white border-rose-dusty ring-2 ring-rose-soft/50'
                        : tok.isNonTerminal
                        ? 'bg-blush text-rose-dusty border-rose-soft'
                        : 'bg-alabaster text-charcoal border-blush-border'
                    }`}
                  >
                    {tok.symbol}
                  </span>
                );
              })}
            </div>

            <div className="mt-4">
              <span className="meta-tag">
                RIWAYAT PENURUNAN ({strategy === 'lm' ? 'LEFTMOST ⇒lm' : 'RIGHTMOST ⇒rm'})
              </span>
              <ol className="mt-2 space-y-1.5 max-h-64 overflow-y-auto pr-1">
                {snapshots.slice(0, safeStepIdx + 1).map((snap) => {
                  const isCurrentStep = snap.stepNumber === safeStepIdx;
                  const formStr = snap.sententialTokens.map((t) => t.symbol).join(' ');
                  return (
                    <li
                      key={snap.stepNumber}
                      onClick={() => {
                        setIsPlaying(false);
                        setStepIdx(snap.stepNumber);
                      }}
                      className={`cursor-pointer rounded-lg px-3 py-2 border font-mono text-xs flex items-center justify-between gap-2 transition-colors ${
                        isCurrentStep
                          ? 'bg-blush border-rose-dusty text-charcoal font-semibold'
                          : 'bg-white border-blush-border text-charcoal hover:bg-blush/50'
                      }`}
                    >
                      <span className="truncate">
                        {snap.stepNumber === 0
                          ? formStr
                          : `${strategy === 'lm' ? '⇒lm' : '⇒rm'} ${formStr}`}
                      </span>
                      <span className="text-[11px] text-rose-dusty shrink-0">
                        [{snap.ruleApplied}]
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-blush-border text-xs text-charcoal leading-relaxed">
            {isFinished ? (
              <span>
                <strong className="text-emerald-800 font-semibold">Derivasi Selesai:</strong>{' '}
                seluruh daun merupakan simbol terminal dengan hasil baca (<em>yield</em>){' '}
                <span className="font-mono font-semibold text-rose-dusty">
                  {scenario.targetYield}
                </span>
                .
              </span>
            ) : (
              <span>
                Simbol variabel berwarna merah muda pekat adalah target ekspansi pada langkah
                berikutnya.
              </span>
            )}
          </div>
        </div>

        {/* Right: Visual SVG Parse Tree */}
        <div className="lg:col-span-7 bg-white border border-blush-border rounded-xl p-4 flex flex-col justify-between overflow-x-auto">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span className="meta-tag">VISUALISASI POHON PENURUNAN (SVG PARSE TREE)</span>
            <div className="flex items-center gap-3 text-xs font-medium text-charcoal">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-blush border-2 border-rose-dusty inline-block" />
                Variabel (V)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded bg-charcoal inline-block" />
                Terminal (Σ)
              </span>
            </div>
          </div>

          <div className="w-full overflow-x-auto py-2 flex items-center justify-center min-h-[250px] bg-alabaster/70 rounded-xl border border-blush-border">
            <svg
              viewBox={`0 0 ${treeLayout.width} ${treeLayout.height}`}
              className="w-full max-w-full h-auto"
              style={{ minWidth: `${Math.min(treeLayout.width, 340)}px`, maxHeight: '340px' }}
              role="img"
              aria-label="Visual SVG Parse Tree"
            >
              {/* Tree Edges */}
              {treeLayout.edges.map((edge) => {
                const isNewEdge =
                  edge.fromId === current.expandedNodeId &&
                  current.newChildIds.includes(edge.toId);
                return (
                  <line
                    key={`${edge.fromId}-${edge.toId}`}
                    x1={edge.x1}
                    y1={edge.y1 + 16}
                    x2={edge.x2}
                    y2={edge.y2 - 16}
                    stroke={isNewEdge ? '#BE4B6E' : '#D97793'}
                    strokeWidth={isNewEdge ? '2.6' : '1.8'}
                    strokeLinecap="round"
                  />
                );
              })}

              {/* Tree Nodes */}
              {treeLayout.nodes.map((nd) => {
                const isJustExpanded = nd.id === current.expandedNodeId;
                const isNewlySpawned = current.newChildIds.includes(nd.id);
                const isNextTarget = nd.id === current.nextTargetNodeId;

                if (nd.isNonTerminal) {
                  return (
                    <g key={nd.id}>
                      {isNextTarget && (
                        <circle
                          cx={nd.x}
                          cy={nd.y}
                          r="22"
                          fill="none"
                          stroke="#BE4B6E"
                          strokeWidth="1.5"
                          strokeDasharray="3 3"
                        />
                      )}
                      <circle
                        cx={nd.x}
                        cy={nd.y}
                        r="17"
                        fill={
                          isNextTarget
                            ? '#BE4B6E'
                            : isJustExpanded || isNewlySpawned
                            ? '#FBE5EC'
                            : '#FDF2F5'
                        }
                        stroke="#BE4B6E"
                        strokeWidth={isJustExpanded || isNextTarget ? '2.5' : '1.75'}
                      />
                      <text
                        x={nd.x}
                        y={nd.y + 4.5}
                        textAnchor="middle"
                        className="font-mono text-[13px] font-bold"
                        fill={isNextTarget ? '#FFFFFF' : '#1E1A1B'}
                      >
                        {nd.symbol}
                      </text>
                    </g>
                  );
                }

                // Terminal leaf box
                const boxW = nd.symbol.length > 1 ? 36 : 28;
                return (
                  <g key={nd.id}>
                    <rect
                      x={nd.x - boxW / 2}
                      y={nd.y - 14}
                      width={boxW}
                      height="28"
                      rx="7"
                      fill={isNewlySpawned ? '#1E1A1B' : '#FFFFFF'}
                      stroke={isNewlySpawned ? '#BE4B6E' : '#1E1A1B'}
                      strokeWidth="1.75"
                    />
                    <text
                      x={nd.x}
                      y={nd.y + 4.5}
                      textAnchor="middle"
                      className="font-mono text-[12.5px] font-bold"
                      fill={isNewlySpawned ? '#FFFFFF' : '#1E1A1B'}
                    >
                      {nd.symbol}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-charcoal">
            <span>Akar Pohon: {scenario.blueprint.symbol}</span>
            <span>
              Yield Saat Ini:{' '}
              <strong className="text-rose-dusty">
                {current.sententialTokens.map((t) => t.symbol).join(' ')}
              </strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
