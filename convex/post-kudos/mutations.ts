import { mutation } from 'convex/server';
import { v } from 'convex/values';
import { Database } from '../convex/schema';

export const createKudos = mutation({
  args: {
    orgId: v.string(),
    authorId: v.string(),
    recipientId: v.string(),
    message: v.string(),
  },
  handler: async ({ db }, { orgId, authorId, recipientId, message }) => {
    // Verify orgId ownership
    const org = await db.table('organizations').get(orgId);
    if (!org) {
      throw new Error('Organization not found');
    }

    // Create kudos entry
    const kudosId = await db.table('post_kudos').insert({
      orgId,
      authorId,
      recipientId,
      message,
      createdAt: new Date(),
    });

    // Audit log
    await db.table('audit_logs').insert({
      orgId,
      action: 'createKudos',
      details: { kudosId, authorId, recipientId },
      timestamp: new Date(),
    });

    return kudosId;
  },
});

export const updateKudosMessage = mutation({
  args: {
    orgId: v.string(),
    kudosId: v.string(),
    newMessage: v.string(),
  },
  handler: async ({ db }, { orgId, kudosId, newMessage }) => {
    // Verify orgId ownership
    const org = await db.table('organizations').get(orgId);
    if (!org) {
      throw new Error('Organization not found');
    }

    // Update kudos message
    const kudos = await db.table('post_kudos').get(kudosId);
    if (!kudos || kudos.orgId !== orgId) {
      throw new Error('Kudos not found or access denied');
    }

    await db.table('post_kudos').update(kudosId, {
      message: newMessage,
    });

    // Audit log
    await db.table('audit_logs').insert({
      orgId,
      action: 'updateKudosMessage',
      details: { kudosId, newMessage },
      timestamp: new Date(),
    });
  },
});

export const deleteKudos = mutation({
  args: {
    orgId: v.string(),
    kudosId: v.string(),
  },
  handler: async ({ db }, { orgId, kudosId }) => {
    // Verify orgId ownership
    const org = await db.table('organizations').get(orgId);
    if (!org) {
      throw new Error('Organization not found');
    }

    // Delete kudos entry
    const kudos = await db.table('post_kudos').get(kudosId);
    if (!kudos || kudos.orgId !== orgId) {
      throw new Error('Kudos not found or access denied');
    }

    await db.table('post_kudos').delete(kudosId);

    // Audit log
    await db.table('audit_logs').insert({
      orgId,
      action: 'deleteKudos',
      details: { kudosId },
      timestamp: new Date(),
    });
  },
});
