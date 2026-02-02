import { inngest } from "@/lib/inngest";
import connectDB from "@/lib/mongodb";
import User from "@/models/User";

export const userCreated = inngest.createFunction(
  { id: "user-created" },
  { event: "clerk/user.created" },
  async ({ event }) => {
    await connectDB();

    const u = event.data;

    await User.create({
      clerkId: u.id,
      email: u.email_addresses?.[0]?.email_address,
      firstName: u.first_name,
      lastName: u.last_name,
      role: "student", // default for SAMS
    });
  }
);


export const userUpdated = inngest.createFunction(
  { id: "user-updated" },
  { event: "clerk/user.updated" },
  async ({ event }) => {
    await connectDB();

    const u = event.data;

    await User.findOneAndUpdate(
      { clerkId: u.id },
      {
        firstName: u.first_name,
        lastName: u.last_name,
      }
    );
  }
);


export const userDeleted = inngest.createFunction(
  { id: "user-deleted" },
  { event: "clerk/user.deleted" },
  async ({ event }) => {
    await connectDB();
    await User.deleteOne({ clerkId: event.data.id });
  }
);
