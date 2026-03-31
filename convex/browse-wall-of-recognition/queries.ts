import { query } from 'convex/server';
import { Id } from 'convex/schema';

// Query to list all kudos entries for a specific organization
export const listKudosEntries = query(async ({ db }, orgId: string) => {
  return await db.query('browse_wall_of_recognition')
    .withIndex('by_orgId', q => q.eq('orgId', orgId))
    .collect();
});

// Query to get a specific kudos entry by its ID and organization ID
export const getKudosEntryById = query(async ({ db }, orgId: string, kudosId: Id<'browse_wall_of_recognition'>) => {
  return await db.query('browse_wall_of_recognition')
    .withIndex('by_orgId', q => q.eq('orgId', orgId).eq('_id', kudosId))
    .first();
});

// Query to count the number of kudos entries for a specific organization
export const countKudosEntries = query(async ({ db }, orgId: string) => {
  return await db.query('browse_wall_of_recognition')
    .withIndex('by_orgId', q => q.eq('orgId', orgId))
    .count();
});
