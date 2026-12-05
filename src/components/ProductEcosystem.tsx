'use client';

import { useState } from 'react';
import {
  Cloud,
  Cpu,
  Database,
  Globe,
  Lock,
  MonitorCog,
  PlugZap,
  Server,
  Smartphone,
} from 'lucide-react';
import { ecosystemLayers } from '@/data/ecosystem';
import Reveal from './Reveal';

const nodeIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  'ios-android': Smartphone,
  'web-app': Globe,
  'admin-dashboard': MonitorCog,
  'api-layer': Server,
  database: Database,
  'auth-security': Lock,
  'payments-comms': PlugZap,
  'ai-services': Cpu,
  'cloud-devops': Cloud,
};

export default function ProductEcosystem() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('ios-android');

  const selectedDetail =
    ecosystemLayers
      .flatMap((layer) =>
        layer.nodes.map((node) => ({ ...node, layerTitle: layer.title, layerOrder: layer.layerOrder }))
      )
      .find((n) => n.id === selectedNodeId) ?? {
      ...ecosystemLayers[0].nodes[0],
      layerTitle: ecosystemLayers[0].title,
      layerOrder: ecosystemLayers[0].layerOrder,
    };

  return (
    <section
      id="ecosystem"
      className="relative border-b border-[#263248] bg-[#101A33]/25 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal>
          <div className="max-w-3xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#7DA7FF]">
              Full-Stack Product Architecture
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-[2.75rem]">
              One Connected Digital Product, Not Isolated Screens
            </h2>
            <p className="text-base leading-relaxed text-[#A4ADBD] sm:text-lg">
              Most software projects stall between disconnected frontends, fragile APIs, and
              manual releases. Select any layer below to inspect how every piece works together in
              production.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Interactive 3-Layer System Stack */}
          <div className="min-w-0 lg:col-span-8 space-y-5">
            {ecosystemLayers.map((layer, layerIdx) => (
              <div
                key={layer.id}
                className="rounded-2xl border border-[#263248] bg-[#151B27] p-4 sm:p-6"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7DA7FF]">
                      {layer.layerOrder}
                    </p>
                    <h3 className="text-lg font-semibold text-[#F5F7FA]">{layer.title}</h3>
                  </div>
                  <p className="text-xs text-[#A4ADBD]">{layer.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {layer.nodes.map((node) => {
                    const Icon = nodeIconMap[node.id] ?? Server;
                    const isActive = node.id === selectedNodeId;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`rounded-xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#245BDB] ${
                          isActive
                            ? 'border-[#0A4BF1] bg-[#101A33] shadow-md shadow-[#0A4BF1]/15'
                            : 'border-[#263248] bg-[#0B0E14]/80 hover:border-[#245BDB]/70 hover:bg-[#101A33]/40'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
                              isActive
                                ? 'border-[#0A4BF1] bg-[#0A4BF1]/20 text-[#7DA7FF]'
                                : 'border-[#263248] bg-[#151B27] text-[#A4ADBD]'
                            }`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-[#A4ADBD]">
                            {node.category}
                          </span>
                        </div>
                        <p className="mt-3 text-sm font-semibold text-[#F5F7FA]">{node.name}</p>
                      </button>
                    );
                  })}
                </div>

                {layerIdx < ecosystemLayers.length - 1 && (
                  <div className="mt-4 flex items-center justify-center" aria-hidden="true">
                    <div className="relative overflow-hidden flex items-center gap-2 rounded-full border border-[#263248] bg-[#0B0E14] px-3.5 py-1 font-mono text-[10px] text-[#7DA7FF]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#245BDB] animate-signal-pulse" />
                      <span>Syncs via Typed API &amp; Auth Contracts</span>
                      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px] overflow-hidden">
                        <span className="block h-full w-1/3 bg-gradient-to-r from-transparent via-[#7DA7FF] to-transparent animate-data-flow" />
                      </span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Sticky Inspector Panel */}
          <div className="min-w-0 lg:col-span-4 lg:sticky lg:top-24">
            <div
              key={selectedDetail.id}
              className="animate-panel-swap rounded-2xl border border-[#245BDB]/50 bg-[#151B27] p-6"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7DA7FF]">
                {selectedDetail.layerOrder}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[#F5F7FA]">
                {selectedDetail.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A4ADBD]">
                {selectedDetail.summary}
              </p>

              <div className="mt-5 border-t border-[#263248] pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A4ADBD]">
                  Connects Directly To
                </p>
                <p className="mt-1.5 text-sm font-medium text-[#F5F7FA]">
                  {selectedDetail.connectsTo}
                </p>
              </div>

              <div className="mt-5 border-t border-[#263248] pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A4ADBD]">
                  Core Stack &amp; Tooling
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {selectedDetail.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#263248] bg-[#0B0E14] px-2.5 py-1 font-mono text-xs text-[#F5F7FA]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
