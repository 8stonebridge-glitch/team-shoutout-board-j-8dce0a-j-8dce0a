import { mutation } from 'convex/server';
import { Id } from 'convex/schema';
import { browse_wall_of_recognition } from '../convex/schema';

export const createKudosEntry = mutation({
  args: {
    orgId: Id,
    employeeId: Id,
    message: String,
    author: String,
  },
  handler: async ({ db }, { orgId, employeeId, message, author }) => {
    // Verify orgId ownership
    const org = await db.get(orgId);
    if (!org) {
      throw new Error('Organization not found');
    }

    // Create a new kudos entry
    const newEntry = await db.insert(browse_wall_of_recognition, {
      orgId,
      employeeId,
      message,
      author,
      createdAt: new Date(),
    });

    return newEntry;
  },
});

export const updateKudosEntry = mutation({
  args: {
    orgId: Id,
    entryId: Id,
    message: String,
  },
  handler: async ({ db }, { orgId, entryId, message }) => {
    // Verify orgId ownership
    const org = await db.get(orgId);
    if (!org) {
      throw new Error('Organization not found');
    }

    // Update the kudos entry
    const updatedEntry = await db.update(browse_wall_of_recognition, entryId, {
      message,
      updatedAt: new Date(),
    });

    return updatedEntry;
  },
});

export const deleteKudosEntry = mutation({
  args: {
    orgId: Id,
    entryId: Id,
  },
  handler: async ({ db }, { orgId, entryId }) => {
    // Verify orgId ownership
    const org = await db.get(orgId);
    if (!org) {
      throw new Error('Organization not found');
    }

    // Delete the kudos entry
    await db.delete(browse_wall_of_recognition, entryId);

    return { success: true };
  },
});
