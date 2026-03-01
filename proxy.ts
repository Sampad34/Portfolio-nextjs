

import { clerkClient, clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export default clerkMiddleware(async (auth, req) => {
  console.log("🔥 Middleware running");

  const { userId, orgId } = await auth();
  console.log("userId:", userId);
  console.log("orgId:", orgId);

  if (!userId) return NextResponse.next();

  if (!orgId) {
    try {
      const client = await clerkClient();

      const { data: organizations } =
        await client.users.getOrganizationMembershipList({ userId: userId! });

      console.log("Existing orgs:", organizations?.length);

      if (!organizations || organizations.length === 0) {
        const user = await client.users.getUser(userId);

        const orgName =
          user.fullName ||
          user.firstName ||
          user.username ||
          user.primaryEmailAddress?.emailAddress ||
          "My Organization";

        const org = await client.organizations.createOrganization({
          name: `${orgName}'s Organization`,
          createdBy: userId,
        });

        console.log("✅ Auto-created organization:", org.id);
      }
    } catch (err) {
      console.error("❌ Error creating org:", err);
    }
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
