import { query } from 'convex/server';
import { Id } from 'convex/schema';

// List all kudos for a specific organization
export const listKudos = query(async ({ db }, orgId: string) => {
  return await db.query('post_kudos')
    .withIndex('by_orgId', q => q.eq('orgId', orgId))
    .collect();
});

// Get a specific kudo by its ID and organization ID
export const getKudoById = query(async ({ db }, orgId: string, kudoId: Id<'post_kudos'>) => {
  return await db.query('post_kudos')
    .withIndex('by_orgId', q => q.eq('orgId', orgId).eq('id', kudoId))
    .first();
});

// List kudos for a specific user within an organization
export const listKudosByUser = query(async ({ db }, orgId: string, userId: string) => {
  return await db.query('post_kudos')
    .withIndex('by_orgId', q => q.eq('orgId', orgId).eq('userId', userId))
    .collect();
});

// Count the number of kudos given in an organization
export const countKudosInOrg = query(async ({ db }, orgId: string) => {
  const kudos = await db.query('post_kudos')
    .withIndex('by_orgId', q => q.eq('orgId', orgId))
    .collect();
  return kudos.length;
});
