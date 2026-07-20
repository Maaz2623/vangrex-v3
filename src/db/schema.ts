import {
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const projectStatusEnum = pgEnum("project_status", [
  "draft",
  "active",
  "completed",
  "archived",
]);

export const projectPhaseEnum = pgEnum("project_phase", [
  "requirements",
  "research",
  "planning",
  "architecture",
  "database",
  "backend",
  "frontend",
  "api",
  "testing",
  "deployment",
  "finished",
]);

export const projects = pgTable("projects", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: varchar("title", {
    length: 255,
  }).notNull(),
  description: text("description"),

  objective: text("objective"),

  status: projectStatusEnum("status").default("draft").notNull(),

  currentPhase: projectPhaseEnum("current_phase")
    .default("requirements")
    .notNull(),

  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true,
  })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const projectRequirements = pgTable("project_requirements", {
  id: uuid("id").defaultRandom().primaryKey(),

  projectId: uuid("project_id")
    .notNull()
    .references(() => projects.id, {
      onDelete: "cascade",
    }),

  projectType: varchar("project_type", {
    length: 100,
  }).notNull(),

  industry: varchar("industry", {
    length: 100,
  }),

  complexity: varchar("complexity", {
    length: 50,
  }),

  summary: text("summary"),

  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true,
  })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const featurePriorityEnum = pgEnum("feature_priority", [
  "low",
  "medium",
  "high",
]);

export const featureStatusEnum = pgEnum("feature_status", [
  "pending",
  "planned",
  "completed",
]);

export const projectFeatures = pgTable("project_features", {
  id: uuid("id").defaultRandom().primaryKey(),

  projectId: uuid("project_id")
    .notNull()
    .references(() => projects.id, {
      onDelete: "cascade",
    }),

  name: varchar("name", { length: 255 }).notNull(),

  description: text("description"),

  priority: featurePriorityEnum("priority").default("medium").notNull(),

  status: featureStatusEnum("status").default("pending").notNull(),

  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true,
  })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});

export const projectTechStack = pgTable("project_tech_stack", {
  id: uuid("id").defaultRandom().primaryKey(),

  projectId: uuid("project_id")
    .notNull()
    .unique()
    .references(() => projects.id, {
      onDelete: "cascade",
    }),

  frontend: varchar("frontend", { length: 100 }),

  backend: varchar("backend", { length: 100 }),

  database: varchar("database", { length: 100 }),

  orm: varchar("orm", { length: 100 }),

  language: varchar("language", { length: 100 }),

  authentication: varchar("authentication", {
    length: 100,
  }),

  hosting: varchar("hosting", {
    length: 100,
  }),

  createdAt: timestamp("created_at", {
    withTimezone: true,
  })
    .defaultNow()
    .notNull(),

  updatedAt: timestamp("updated_at", {
    withTimezone: true,
  })
    .defaultNow()
    .$onUpdate(() => new Date())
    .notNull(),
});
