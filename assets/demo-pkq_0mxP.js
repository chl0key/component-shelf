var e=`import { SkeumorphicMusicCard } from "./skeuomorphic-music-card";

const cover =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbbf24"/><stop offset=".5" stop-color="#f472b6"/><stop offset="1" stop-color="#6366f1"/></linearGradient></defs><rect width="160" height="160" fill="url(#g)"/><circle cx="80" cy="80" r="36" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/><circle cx="80" cy="80" r="6" fill="#fff" fill-opacity=".8"/></svg>',
  );

export default function Demo() {
  return (
    <div style={{ zoom: 0.48 }}>
      <SkeumorphicMusicCard title="Golden Hour" artist="The Late Trains" cover={cover} />
    </div>
  );
}
`;export{e as default};