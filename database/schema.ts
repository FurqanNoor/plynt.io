import {
    boolean,
    date,
    integer,
    pgTable,
    text,
    timestamp,
    uuid,
    varchar,
  } from "drizzle-orm/pg-core";
  
  // Users table (Google/GitHub auth integration)
  export const users = pgTable("users", {
    id: uuid("id").notNull().primaryKey().defaultRandom().unique(),
    name: varchar("name", { length: 255 }).notNull(),
    email: text("email").notNull().unique(),
    password: text("password").notNull(),
    profilePicture: text("profile_picture"),
    provider: varchar("provider", { length: 50 }).notNull(),
    lastActivityDate: date("last_activity_date").defaultNow(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  });
  
  // Habits table
  export const habits = pgTable("habits", {
    id: uuid("id").notNull().primaryKey().defaultRandom().unique(),
    userId: uuid("user_id").notNull().references(() => users.id),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    isPublic: boolean("is_public").default(false),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  });
  
  // Habit Tracking table
  export const habitTracking = pgTable("habit_tracking", {
    id: uuid("id").notNull().primaryKey().defaultRandom().unique(),
    habitId: uuid("habit_id").notNull().references(() => habits.id),
    userId: uuid("user_id").notNull().references(() => users.id),
    date: date("date").notNull(),
    completed: boolean("completed").notNull().default(false),
  });
  
  // Followers table
  export const followers = pgTable("followers", {
    id: uuid("id").notNull().primaryKey().defaultRandom().unique(),
    userId: uuid("user_id").notNull().references(() => users.id),
    followerId: uuid("follower_id").notNull().references(() => users.id),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  });
  
  // Leaderboard Points table
  export const leaderboardPoints = pgTable("leaderboard_points", {
    id: uuid("id").notNull().primaryKey().defaultRandom().unique(),
    userId: uuid("user_id").notNull().references(() => users.id),
    points: integer("points").notNull().default(0),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  });
  
  // Upvotes/Downvotes table
  export const votes = pgTable("votes", {
    id: uuid("id").notNull().primaryKey().defaultRandom().unique(),
    habitId: uuid("habit_id").notNull().references(() => habits.id),
    userId: uuid("user_id").notNull().references(() => users.id),
    voteType: boolean("vote_type").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  });
  