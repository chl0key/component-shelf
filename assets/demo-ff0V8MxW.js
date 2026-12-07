var e=`import { Tilt } from './primitives-tilt';

const tile = (a: string, b: string) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="\${a}"/><stop offset="1" stop-color="\${b}"/></linearGradient></defs><rect width="400" height="400" fill="url(#g)"/><circle cx="280" cy="120" r="56" fill="white" fill-opacity="0.35"/></svg>\`)}\`;
const TILES = [tile("#f97316", "#fde68a"), tile("#0ea5e9", "#a7f3d0"), tile("#8b5cf6", "#f9a8d4"), tile("#14b8a6", "#1e3a8a")];


export default function Demo() {
  return (
    <Tilt rotationFactor={8} isRevese>
      <div
        style={{
          borderRadius: '12px',
        }}
        className='flex max-w-[270px] flex-col overflow-hidden border border-zinc-950/10 bg-white dark:border-zinc-50/10 dark:bg-zinc-900'
      >
        <img
          src={TILES[0]}
          alt='Ghost in the shell - Kôkaku kidôtai'
          className='h-48 w-full object-cover'
        />
        <div className='p-2'>
          <h1 className='font-mono leading-snug text-zinc-950 dark:text-zinc-50'>
            Ghost in the Shell
          </h1>
          <p className='text-zinc-700 dark:text-zinc-400'>Kôkaku kidôtai</p>
        </div>
      </div>
    </Tilt>
  );
}
`;export{e as default};