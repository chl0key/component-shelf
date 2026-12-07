var e=`import { CodeBlock } from "./aicss-code-block";

const CODE = \`jwt.verify(token, secret, {
  algorithms: ["HS256"],
  issuer: "api.example.com",
  audience: "web",
});\`;

export default function Demo() {
  return (
    <div className="w-full max-w-[340px]">
      <CodeBlock lang="auth.ts" code={CODE} />
    </div>
  );
}
`;export{e as default};