import { Inngest } from "inngest";

export const inngest = new Inngest({
  name: "sams-app",
  eventKey: process.env.INNGEST_EVENT_KEY,
});
