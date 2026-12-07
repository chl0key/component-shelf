var e=`import GitHubStarsAnimation, { type Stargazer } from "./smooth-github-stars-animation";

// Static data so the gallery never calls the GitHub API. Pass owner/repo
// without these props to fetch live numbers.
const avatar = (color: string, letter: string) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(\`<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64"><rect width="64" height="64" fill="\${color}"/><text x="32" y="42" fill="white" font-family="sans-serif" font-size="28" text-anchor="middle">\${letter}</text></svg>\`)}\`;

const STARGAZERS: Stargazer[] = [
  ["#f97316", "M"],
  ["#0ea5e9", "L"],
  ["#8b5cf6", "A"],
  ["#14b8a6", "S"],
  ["#ef4444", "J"],
].map(([color, letter]) => ({ avatar_url: avatar(color, letter), html_url: "https://example.com", login: \`user-\${letter.toLowerCase()}\` }));

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <GitHubStarsAnimation maxAvatars={5} owner="educlopez" repo="smoothui" showAvatars starCount={1287} stargazers={STARGAZERS} />
    </div>
  );
}
`;export{e as default};