import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export interface ServiceItem {
  num: string;
  title: string;
  desc: string;
  color: string;
}

export interface PromoReelProps {
  hookTop: string;
  hookAccent: string;
  hookBottom: string;
  studioName: string;
  clientName: string;
  tagline: string;
  storeUrl: string;
  ctaUrl: string;
  socialHandle: string;
  services: ServiceItem[];
}

const GOLD = '#F2C65C';
const CYAN = '#00E5FF';
const CORAL = '#FF5670';
const BG = '#07090F';

const Backdrop: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(circle at 20% 20%, rgba(242,198,92,0.14), transparent 45%),
                   radial-gradient(circle at 80% 78%, rgba(0,229,255,0.12), transparent 45%),
                   ${BG}`,
      backgroundImage:
        'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
      backgroundSize: '90px 90px',
    }}
  />
);

const HookScene: React.FC<PromoReelProps> = ({ hookTop, hookAccent, hookBottom, studioName }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s1 = spring({ frame, fps, config: { damping: 14 } });
  const s2 = spring({ frame: frame - 10, fps, config: { damping: 14 } });
  const s3 = spring({ frame: frame - 20, fps, config: { damping: 14 } });

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: 72, textAlign: 'center' }}>
      <div style={{ border: `2px solid ${CORAL}`, borderRadius: 999, padding: '12px 32px', color: CORAL, fontSize: 24, fontWeight: 700, letterSpacing: 3, marginBottom: 54 }}>
        STOP SCROLLING • REAL TALK
      </div>
      <div style={{ fontSize: 118, fontWeight: 900, color: '#F8FAFC', lineHeight: 1.05, transform: `translateY(${(1 - s1) * 50}px)`, opacity: s1 }}>
        {hookTop}
      </div>
      <div style={{ fontSize: 122, fontWeight: 900, color: CORAL, lineHeight: 1.05, transform: `translateY(${(1 - s2) * 50}px)`, opacity: s2 }}>
        {hookAccent}
      </div>
      <div style={{ fontSize: 122, fontWeight: 900, color: CYAN, lineHeight: 1.05, transform: `translateY(${(1 - s3) * 50}px)`, opacity: s3 }}>
        {hookBottom}
      </div>
      <div style={{ marginTop: 72, padding: '28px 48px', borderRadius: 24, border: `2px solid ${GOLD}`, background: 'rgba(16,20,34,0.85)' }}>
        <div style={{ color: GOLD, fontSize: 20, letterSpacing: 4, marginBottom: 8 }}>PRESENTED BY</div>
        <div style={{ color: '#FFFFFF', fontSize: 42, fontWeight: 800, letterSpacing: 3 }}>{studioName}</div>
      </div>
    </AbsoluteFill>
  );
};

const ProjectScene: React.FC<PromoReelProps> = ({ clientName, tagline, storeUrl, studioName }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cardIn = spring({ frame: frame - 8, fps, config: { damping: 15 } });

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', padding: 64 }}>
      <div style={{ border: `2px solid ${GOLD}`, borderRadius: 999, padding: '10px 28px', color: GOLD, fontSize: 22, letterSpacing: 3, marginBottom: 24 }}>
        CLIENT PROJECT 01 • WEB DESIGN
      </div>
      <div style={{ fontSize: 112, fontWeight: 900, color: '#FFFFFF', letterSpacing: 2 }}>{clientName}</div>
      <div style={{ fontSize: 44, fontStyle: 'italic', color: GOLD, marginBottom: 42 }}>{tagline}</div>

      <div
        style={{
          width: '100%',
          borderRadius: 28,
          border: `3px solid ${GOLD}`,
          background: '#0D0F16',
          overflow: 'hidden',
          transform: `translateY(${(1 - cardIn) * 80}px)`,
          opacity: cardIn,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', padding: '18px 24px', background: '#161A26', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: '#FF5F56' }} />
            <div style={{ width: 14, height: 14, borderRadius: 7, background: '#FFBD2E' }} />
            <div style={{ width: 14, height: 14, borderRadius: 7, background: '#27C93F' }} />
          </div>
          <div style={{ margin: '0 auto', color: '#CBD5E1', fontSize: 20, fontFamily: 'monospace' }}>
            {storeUrl} • LIVE
          </div>
        </div>
        <div style={{ padding: 36 }}>
          <div style={{ borderRadius: 20, border: `2px solid rgba(242,198,92,0.5)`, background: '#181412', padding: 36, marginBottom: 28 }}>
            <div style={{ color: GOLD, fontSize: 18, letterSpacing: 3 }}>EXCLUSIVE DROP</div>
            <div style={{ color: '#FFFFFF', fontSize: 78, fontWeight: 900, lineHeight: 1.05, marginTop: 8 }}>REDEFINE</div>
            <div style={{ color: GOLD, fontSize: 40, fontStyle: 'italic', marginBottom: 24 }}>Your Style</div>
            <div style={{ display: 'inline-block', background: GOLD, color: '#0B0D12', fontWeight: 800, fontSize: 22, padding: '14px 36px', borderRadius: 999 }}>
              SHOP NOW
            </div>
          </div>
          <div style={{ display: 'flex', gap: 18 }}>
            {[
              { name: 'NOIR BLAZER', price: '₹3,499' },
              { name: 'SILK DRAPE SET', price: '₹4,299' },
              { name: 'GOLD TRIM COAT', price: '₹5,199' },
            ].map((p) => (
              <div key={p.name} style={{ flex: 1, background: '#141722', borderRadius: 16, padding: 20, border: '1px solid rgba(255,255,255,0.12)' }}>
                <div style={{ height: 120, borderRadius: 12, background: 'rgba(242,198,92,0.12)', marginBottom: 16 }} />
                <div style={{ color: '#FFFFFF', fontSize: 20, fontWeight: 800 }}>{p.name}</div>
                <div style={{ color: GOLD, fontSize: 24, fontWeight: 800, marginTop: 6 }}>{p.price}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 20, marginTop: 42 }}>
        {['FAST LOAD UI', 'MOBILE-FIRST', 'BUILT TO SELL'].map((pill) => (
          <div key={pill} style={{ padding: '14px 26px', borderRadius: 999, border: `2px solid ${GOLD}`, color: '#FFFFFF', fontSize: 22, fontWeight: 700, background: 'rgba(18,22,36,0.9)' }}>
            {pill}
          </div>
        ))}
      </div>
      <div style={{ color: '#9CA8BE', fontSize: 24, letterSpacing: 3, marginTop: 32 }}>ENGINEERED BY {studioName}</div>
    </AbsoluteFill>
  );
};

const ServicesScene: React.FC<PromoReelProps> = ({ services }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ justifyContent: 'center', padding: 72 }}>
      <div style={{ textAlign: 'center', marginBottom: 48 }}>
        <div style={{ color: CYAN, fontSize: 24, letterSpacing: 4, fontWeight: 700 }}>FULL-STACK AI AGENCY</div>
        <div style={{ color: '#FFFFFF', fontSize: 108, fontWeight: 900, lineHeight: 1.0 }}>WHAT ELSE</div>
        <div style={{ color: GOLD, fontSize: 108, fontWeight: 900, lineHeight: 1.0 }}>WE BUILD</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
        {services.map((s, idx) => {
          const p = spring({ frame: frame - idx * 14, fps, config: { damping: 14 } });
          return (
            <div
              key={s.num}
              style={{
                padding: 36,
                borderRadius: 24,
                border: `3px solid ${s.color}`,
                background: 'rgba(16,20,34,0.92)',
                transform: `translateX(${(1 - p) * (idx % 2 === 0 ? 120 : -120)}px)`,
                opacity: p,
              }}
            >
              <div style={{ color: s.color, fontSize: 20, fontFamily: 'monospace', letterSpacing: 3 }}>PROJECT TRACK {s.num}</div>
              <div style={{ color: '#FFFFFF', fontSize: 42, fontWeight: 900, marginTop: 8 }}>{s.title}</div>
              <div style={{ color: '#9CA8BE', fontSize: 26, marginTop: 10 }}>{s.desc}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const CtaScene: React.FC<PromoReelProps> = ({ studioName, ctaUrl, socialHandle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: frame - 10, fps, config: { damping: 12 } });

  return (
    <AbsoluteFill style={{ justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 72 }}>
      <div style={{ fontSize: 112, fontWeight: 900, color: '#FFFFFF', lineHeight: 1.0 }}>READY TO</div>
      <div style={{ fontSize: 132, fontWeight: 900, color: GOLD, lineHeight: 1.05, marginBottom: 42 }}>BUILD YOURS?</div>
      <div style={{ fontSize: 42, fontWeight: 800, color: '#FFFFFF', letterSpacing: 3 }}>{studioName}</div>
      <div style={{ fontSize: 28, color: '#9CA8BE', marginTop: 12, marginBottom: 56 }}>
        Websites • AI Automation • 3D • Games
      </div>
      <div
        style={{
          background: GOLD,
          color: '#0A0C12',
          fontSize: 40,
          fontWeight: 900,
          padding: '28px 72px',
          borderRadius: 999,
          transform: `scale(${0.85 + 0.15 * pop})`,
          border: '3px solid #FFFFFF',
        }}
      >
        {ctaUrl}
      </div>
      <div style={{ marginTop: 42, border: `2px solid ${CYAN}`, borderRadius: 999, padding: '18px 44px', color: '#FFFFFF', fontSize: 30, fontWeight: 700 }}>
        DM {socialHandle}
      </div>
    </AbsoluteFill>
  );
};

export const PromoReel: React.FC<PromoReelProps> = (props) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = interpolate(frame, [0, durationInFrames], [0, 100]);

  return (
    <AbsoluteFill style={{ backgroundColor: BG, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Backdrop />
      <Sequence from={0} durationInFrames={93}>
        <HookScene {...props} />
      </Sequence>
      <Sequence from={93} durationInFrames={225}>
        <ProjectScene {...props} />
      </Sequence>
      <Sequence from={318} durationInFrames={105}>
        <ServicesScene {...props} />
      </Sequence>
      <Sequence from={423} durationInFrames={117}>
        <CtaScene {...props} />
      </Sequence>
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: `${progress}%`, height: 10, background: GOLD }} />
    </AbsoluteFill>
  );
};
