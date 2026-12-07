var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Ticket, TicketBody, TicketDescription, TicketNumber, TicketStub, TicketTitle } from "../ll-ticket/ll-ticket"

function Example() {
  return (
    <Ticket role="group" aria-label="Ticket 0042">
      <TicketBody>
        <TicketTitle>Admit one</TicketTitle>
        <TicketDescription>Le Grand Jardin</TicketDescription>
      </TicketBody>
      <TicketStub><TicketNumber>No. 0042</TicketNumber></TicketStub>
    </Ticket>
  )
}

export default function Demo() {
  return (
    <div className="ll-scope min-w-[360px] rounded-xl p-6">
      <Example />
    </div>
  )
}
`;export{e as default};