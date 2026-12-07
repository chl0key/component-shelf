var e=`"use client";

import { useState } from 'react';
import { ProgressiveBlur } from './primitives-progressive-blur';
import { motion } from 'motion/react';

const tile = (a: string, b: string) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="\${a}"/><stop offset="1" stop-color="\${b}"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="280" cy="120" r="56" fill="white" fill-opacity="0.35"/></svg>\`)}\`;
const TILES = [tile("#f97316", "#fde68a"), tile("#0ea5e9", "#a7f3d0"), tile("#8b5cf6", "#f9a8d4"), tile("#14b8a6", "#1e3a8a")];


export default function Demo() {
  const [isHover, setIsHover] = useState(false);

  return (
    <div
      className='relative aspect-square h-[180px] overflow-hidden rounded-[4px]'
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      <img
        src={TILES[0]}
        alt='John Martin - Pandemonium'
        className='absolute inset-0'
      />
      <ProgressiveBlur
        className='pointer-events-none absolute bottom-0 left-0 h-[75%] w-full'
        blurIntensity={0.5}
        animate={isHover ? 'visible' : 'hidden'}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1 },
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      />
      <motion.div
        className='absolute bottom-0 left-0'
        animate={isHover ? 'visible' : 'hidden'}
        variants={{
          hidden: { opacity: 0 },
          visible: { opacity: 1 },
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        <div className='flex flex-col items-start gap-0 px-5 py-4'>
          <p className='text-base font-medium text-white'>John Martin</p>
          <span className='text-base text-zinc-300'>Pandemonium</span>
        </div>
      </motion.div>
    </div>
  );
}
`;export{e as default};