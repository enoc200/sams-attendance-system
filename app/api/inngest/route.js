import { serve } from "inngest/next";
import { inngest } from "@/lib/inngest";
import {
  userCreated,
  userUpdated,
  userDeleted,
} from "@/inngest/user.lifecycle";

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [userCreated, userUpdated, userDeleted],
});
