import { Truck, Gauge, Snowflake, Tractor } from 'lucide-react';

interface PartnershipCard {
  icon: React.ReactNode;
  category: string;
  description: string;
  capabilities: string[];
  badge: string;
}

const cards: PartnershipCard[] = [
  {
    icon: <Gauge size={22} />,
    category: 'Light Duty',
    description:
      'Embedded telematics and safety integrations for passenger-commercial crossover vehicles, enabling real-time fleet visibility from the factory floor.',
    capabilities: ['Telematics', 'Safety', 'Remote Diagnostics'],
    badge: 'Active',
  },
  {
    icon: <Truck size={22} />,
    category: 'Heavy & Medium Duty',
    description:
      'Deep integrations with Class 6–8 commercial truck platforms, covering ELD compliance, driver coaching, and predictive maintenance pipelines.',
    capabilities: ['ELD Compliance', 'Driver Coaching', 'Maintenance'],
    badge: 'Active',
  },
  {
    icon: <Tractor size={22} />,
    category: 'OPEQ',
    description:
      'Off-road and powered equipment telematics partnerships delivering utilization tracking, geofencing, and safety event detection at the OEM level.',
    capabilities: ['Utilization', 'Geofencing', 'Safety Detection'],
    badge: 'Active',
  },
  {
    icon: <Snowflake size={22} />,
    category: 'Reefer & Trailer',
    description:
      'Connected trailer and refrigerated transport integrations enabling cargo monitoring, temperature tracking, and door event visibility across fleets.',
    capabilities: ['Cargo Monitoring', 'Temp Tracking', 'Door Events'],
    badge: 'Active',
  },
];

export default function Partnerships() {
  return (
    <section
      id="partnerships"
      className="py-28 px-6"
      style={{ backgroundColor: '#0d1b30' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-14 text-center">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: '#0066FF' }}
          >
            OEM Partnerships
          </p>
          <h2
            className="text-4xl font-bold tracking-tight"
            style={{ color: '#ffffff' }}
          >
            Integrations Built Across Segments
          </h2>
          <p
            className="mt-4 text-base max-w-xl mx-auto"
            style={{ color: 'rgba(255,255,255,0.5)' }}
          >
            From light duty to heavy iron — embedded intelligence across the full commercial
            vehicle spectrum.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map((card) => (
            <div
              key={card.category}
              className="rounded-2xl p-6 flex flex-col gap-4 group transition-all duration-300 hover:-translate-y-1"
              style={{
                backgroundColor: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(0,102,255,0.4)';
                (e.currentTarget as HTMLDivElement).style.backgroundColor = 'rgba(0,102,255,0.06)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(255,255,255,0.08)';
                (e.currentTarget as HTMLDivElement).style.backgroundColor = 'rgba(255,255,255,0.04)';
              }}
            >
              {/* Icon */}
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: 'rgba(0,102,255,0.15)', color: '#0066FF' }}
              >
                {card.icon}
              </div>

              {/* Header */}
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-base" style={{ color: '#ffffff' }}>
                  {card.category}
                </h3>
                <span
                  className="text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ backgroundColor: 'rgba(0,102,255,0.15)', color: '#3385ff' }}
                >
                  {card.badge}
                </span>
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.55)' }}>
                {card.description}
              </p>

              {/* Capabilities */}
              <div className="flex flex-wrap gap-1.5 mt-auto pt-2">
                {card.capabilities.map((cap) => (
                  <span
                    key={cap}
                    className="text-xs px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: 'rgba(255,255,255,0.06)',
                      color: 'rgba(255,255,255,0.55)',
                      border: '1px solid rgba(255,255,255,0.08)',
                    }}
                  >
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
