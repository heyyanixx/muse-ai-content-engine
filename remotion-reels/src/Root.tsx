import React from 'react';
import { Composition } from 'remotion';
import { PromoReel, PromoReelProps } from './PromoReel';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PromoReel"
        component={PromoReel}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{
          hookTop: 'YOUR BRAND IS',
          hookAccent: 'LOSING CLIENTS',
          hookBottom: 'WITHOUT THIS.',
          studioName: 'HEYYANIXX AI STUDIO',
          clientName: 'LSP FASHION',
          tagline: 'Luxury E-Commerce Experience',
          storeUrl: 'lspfashion.store',
          ctaUrl: 'heyyanixx.de5.net',
          socialHandle: '@heyyy.anixx_',
          services: [
            { num: '01', title: 'AI CONTENT ENGINES', desc: 'Automated UGC Ads, YouTube SEO & n8n Pipelines', color: '#00E5FF' },
            { num: '02', title: '3D WEB EXPERIENCES', desc: 'Interactive WebGL Showcases & Luxury Brand Sites', color: '#8B5CF6' },
            { num: '03', title: 'INDIE GAMES & APPS', desc: 'Custom Interactive Worlds & Full-Stack Products', color: '#F2C65C' },
          ],
        } satisfies PromoReelProps}
      />
    </>
  );
};
