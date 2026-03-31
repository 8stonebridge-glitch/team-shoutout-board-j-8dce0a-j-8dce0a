import { mutation } from "convex/server";
import { Id } from "convex/schema";
import { view_kudos_detail } from "../convex/schema";

export const createKudosDetail = mutation({
  args: {
    orgId: Id,
    kudosId: Id,
    details: String,
  },
  handler: async ({ db }, { orgId, kudosId, details }) => {
    // Verify orgId ownership
    const org = await db.get(orgId);
    if (!org) {
      throw new Error("Organization not found");
    }

    // Create a new kudos detail entry
    const kudosDetailId = await db.insert(view_kudos_detail, {
      orgId,
      kudosId,
      details,
      createdAt: new Date(),
    });

    return kudosDetailId;
  },
});

export const updateKudosDetail = mutation({
  args: {
    orgId: Id,
    kudosDetailId: Id,
    newDetails: String,
  },
  handler: async ({ db }, { orgId, kudosDetailId, newDetails }) => {
    // Verify orgId ownership
    const kudosDetail = await db.get(kudosDetailId);
    if (!kudosDetail || kudosDetail.orgId !== orgId) {
      throw new Error("Unauthorized or kudos detail not found");
    }

    // Update the kudos detail entry
    await db.update(kudosDetailId, {
      details: newDetails,
      updatedAt: new Date(),
    });

    return kudosDetailId;
  },
});

export const deleteKudosDetail = mutation({
  args: {
    orgId: Id,
    kudosDetailId: Id,
  },
  handler: async ({ db }, { orgId, kudosDetailId }) => {
    // Verify orgId ownership
    const kudosDetail = await db.get(kudosDetailId);
    if (!kudosDetail || kudosDetail.orgId !== orgId) {
      throw new Error("Unauthorized or kudos detail not found");
    }

    // Delete the kudos detail entry
    await db.delete(kudosDetailId);

    return kudosDetailId;
  },
});
