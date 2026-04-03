"use client";

import React, { useMemo } from 'react';
import {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  Position,
  Handle,
  MarkerType
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { motion } from 'framer-motion';

const GlowingNode = ({ data, selected }: any) => {
  return (
    <div 
      className={`px-5 py-3 rounded-2xl glass border ${selected ? 'bg-white/10 scale-110 z-50' : 'border-white/10'} transition-all duration-300 transform-gpu relative group`}
      style={{ 
        borderColor: selected ? `rgb(${data.glowColor})` : 'rgba(255,255,255,0.1)',
        boxShadow: selected ? `0 0 30px rgba(${data.glowColor}, 0.4)` : `0 0 15px rgba(${data.glowColor}, 0.1)` 
      }}
    >
      <Handle type="target" position={Position.Top} id="top" className="opacity-0" />
      <Handle type="target" position={Position.Left} id="left" className="opacity-0" />
      <Handle type="source" position={Position.Right} id="right" className="opacity-0" />
      <Handle type="source" position={Position.Bottom} id="bottom" className="opacity-0" />
      
      <div className="flex items-center gap-3">
        {data.icon && (
          <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 border" style={{ borderColor: `rgba(${data.glowColor}, 0.3)`, background: `rgba(${data.glowColor}, 0.1)` }}>
             {data.icon}
          </div>
        )}
        <div className="flex flex-col">
          <span className="font-black uppercase tracking-widest text-[11px]" style={{ color: `rgb(${data.glowColor})` }}>{data.label}</span>
          {data.sublabel && <span className="text-[9px] text-white/50 uppercase tracking-wider font-bold">{data.sublabel}</span>}
        </div>
      </div>

      {/* Tooltip on hover */}
      <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-max px-4 py-2 bg-black/80 backdrop-blur border border-white/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-[100]">
        <p className="text-[10px] text-white">{data.tooltip || 'View node connections'}</p>
      </div>
    </div>
  );
};

const INITIAL_NODES = [
  { 
    id: 'creator', 
    type: 'glowing', 
    position: { x: 350, y: 250 }, 
    data: { 
      label: 'ALEX FITNESS', 
      sublabel: 'Creator Hub',
      glowColor: '0, 245, 255',
      icon: <span className="text-[10px]">✨</span>,
      tooltip: 'Strongest conversion node in network'
    } 
  },
  { 
    id: 'brand', 
    type: 'glowing', 
    position: { x: 50, y: 100 }, 
    data: { 
      label: 'NIKE', 
      sublabel: 'Source',
      glowColor: '168, 85, 247',
      tooltip: 'Brand Origin'
    } 
  },
  { 
    id: 'product', 
    type: 'glowing', 
    position: { x: 650, y: 100 }, 
    data: { 
      label: 'PROTEIN POWDER', 
      sublabel: 'Target Asset',
      glowColor: '255, 45, 149',
      tooltip: 'High relevance product'
    } 
  },
  { 
    id: 'audience1', 
    type: 'glowing', 
    position: { x: 50, y: 400 }, 
    data: { 
      label: 'FITNESS ENTHUSIASTS', 
      sublabel: 'Core Audience',
      glowColor: '239, 255, 0',
      icon: <span className="text-[10px]">👥</span>,
      tooltip: '78% purchase probability overlap'
    } 
  },
  { 
    id: 'audience2', 
    type: 'glowing', 
    position: { x: 650, y: 400 }, 
    data: { 
      label: 'CASUAL BUYERS', 
      sublabel: 'Secondary',
      glowColor: '255, 255, 255',
      tooltip: 'Moderate engagement cluster'
    } 
  },
];

const INITIAL_EDGES = [
  { 
    id: 'e-brand-creator', 
    source: 'brand', 
    sourceHandle: 'bottom',
    target: 'creator', 
    targetHandle: 'left',
    animated: true, 
    style: { stroke: 'rgba(168, 85, 247, 0.8)', strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: 'rgba(168, 85, 247, 0.8)' }
  },
  { 
    id: 'e-creator-product', 
    source: 'creator', 
    sourceHandle: 'right',
    target: 'product', 
    targetHandle: 'bottom',
    animated: true, 
    style: { stroke: 'rgba(0, 245, 255, 0.8)', strokeWidth: 3 },
    markerEnd: { type: MarkerType.ArrowClosed, color: 'rgba(0, 245, 255, 0.8)' }
  },
  { 
    id: 'e-aud1-creator', 
    source: 'audience1', 
    sourceHandle: 'right',
    target: 'creator', 
    targetHandle: 'bottom',
    animated: true, 
    style: { stroke: 'rgba(239, 255, 0, 0.8)', strokeWidth: 3 },
    markerEnd: { type: MarkerType.ArrowClosed, color: 'rgba(239, 255, 0, 0.8)' }
  },
  { 
    id: 'e-aud2-creator', 
    source: 'audience2',
    sourceHandle: 'left', 
    target: 'creator',
    targetHandle: 'bottom', 
    animated: true, 
    style: { stroke: 'rgba(255, 255, 255, 0.3)', strokeWidth: 1, strokeDasharray: '5 5' } 
  },
  { 
    id: 'e-brand-product', 
    source: 'brand',
    sourceHandle: 'right', 
    target: 'product',
    targetHandle: 'left', 
    animated: false, 
    style: { stroke: 'rgba(255, 45, 149, 0.2)', strokeWidth: 1 } 
  },
];

export const InfluenceGraph = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(INITIAL_NODES);
  const [edges, setEdges, onEdgesChange] = useEdgesState(INITIAL_EDGES);

  const nodeTypes = useMemo(() => ({ glowing: GlowingNode }), []);

  return (
    <div className="w-full h-full relative group/graph">
      {/* Decorative gradient canvas bg */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-cyan/5 via-background to-background pointer-events-none z-0" />
      
      <div className="w-full h-full z-10 relative">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.5}
          maxZoom={1.5}
          className="bg-transparent"
        >
          <Background color="rgba(255,255,255,0.02)" gap={20} size={1} />
          <Controls className="!bg-black/50 !border-white/10 !fill-white absolute bottom-4 right-4 backdrop-blur-xl rounded-xl overflow-hidden glass shadow-[0_0_20px_rgba(0,0,0,0.5)]" />
        </ReactFlow>
      </div>

      <div className="absolute top-4 left-6 pointer-events-none z-20">
         <h3 className="text-white font-black uppercase tracking-widest text-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse glow-cyan" />
            Active Influence Flow
         </h3>
         <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mt-1">
            Real-time clustering & mapping
         </p>
      </div>
    </div>
  );
};
