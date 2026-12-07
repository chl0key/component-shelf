var e=`import { PollVote } from "./beui-poll-vote";

const OPTIONS = [
  { id: "springs", label: "Springs", votes: 42 },
  { id: "curves", label: "Easing curves", votes: 27 },
  { id: "both", label: "Both, it depends", votes: 31 },
];

export default function Demo() {
  return (
    <div className="w-72">
      <PollVote options={OPTIONS} />
    </div>
  );
}
`;export{e as default};