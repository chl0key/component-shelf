var e=`import { TextResponse } from "./aicss-text-response";

export default function Demo() {
  return (
    <div className="w-full max-w-[340px]">
      <TextResponse>
        <p>
          The middleware calls <code>jwt.verify</code> without an algorithms list, so it will accept tokens it
          shouldn't.
        </p>
        <p>
          Pin it to <code>HS256</code> and check the issuer and audience on every request.
        </p>
      </TextResponse>
    </div>
  );
}
`;export{e as default};