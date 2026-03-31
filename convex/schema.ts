import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  post_kudos: defineTable({
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
    recipient: v.string(),
    message: v.string(),
  }).index("by_org", ["orgId"]),

  browse_wall_of_recognition: defineTable({
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
    kudosId: v.id(),
  }).index("by_org", ["orgId"]),

  view_kudos_detail: defineTable({
    createdBy: v.string(),
    orgId: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
    kudosId: v.id(),
    details: v.optional(v.string()),
  }).index("by_org", ["orgId"]),

  audit_logs: defineTable({
    action: v.string(),
    userId: v.string(),
    orgId: v.string(),
    resourceType: v.string(),
    resourceId: v.id(),
    details: v.optional(v.string()),
    createdAt: v.number(),
  }).index("by_org", ["orgId"]),
});
