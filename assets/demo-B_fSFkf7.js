var e=`import ParticleCard from "./rare-particle-card";

// Inline portrait so the demo needs no outside image host.
const PORTRAIT =
  "data:image/svg+xml," +
  encodeURIComponent(
    \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 250"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6d6c8"/><stop offset="1" stop-color="#8fa3c7"/></linearGradient></defs><rect width="210" height="250" fill="url(#g)"/><circle cx="105" cy="98" r="42" fill="#3b3f52" opacity=".85"/><path d="M28 250c8-58 42-86 77-86s69 28 77 86z" fill="#3b3f52" opacity=".85"/></svg>\`,
  );

export default function Demo() {
  return (
    <ParticleCard
      width={210}
      height={250}
      cols={12}
      rows={14}
      img={PORTRAIT}
      name="Sam Jenkins"
      role="Product Designer"
      bio="Designs calm, accessible interfaces and the motion between them."
      tags={["UI/UX", "Motion"]}
    />
  );
}
`;export{e as default};