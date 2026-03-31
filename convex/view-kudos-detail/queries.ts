import { query } from 'convex-dev/server';
import { Id } from 'convex-dev/schema';

// List all kudos details for a specific organization
export const listKudosDetails = query(async ({ db }, orgId: string) => {
  return await db.query('view_kudos_detail')
    .withIndex('by_orgId', q => q.eq('orgId', orgId))
    .collect();
});

// Get a specific kudos detail by its ID and organization ID
export const getKudosDetailById = query(async ({ db }, orgId: string, kudosId: Id<'view_kudos_detail'>) => {
  return await db.query('view_kudos_detail')
    .withIndex('by_orgId', q => q.eq('orgId', orgId).eq('id', kudosId))
    .first();
});

// List kudos details for a specific organization with pagination
export const listKudosDetailsPaginated = query(async ({ db }, orgId: string, limit: number, cursor?: string) => {
  let query = db.query('view_kudos_detail')
    .withIndex('by_orgId', q => q.eq('orgId', orgId))
    .order('desc')
    .limit(limit);

  if (cursor) {
    query = query.after(cursor);
  }

  return await query.collect();
});
