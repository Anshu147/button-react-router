import {
  mysqlTable,
  varchar,
  boolean,
  timestamp,
  decimal,
  int,
  text,
  json,
  serial,
  mysqlEnum,
} from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";

const positions = ['top-left', 'top-right', 'bottom-left', 'bottom-right'] as const;
export const sessions = mysqlTable("shopify_sessions", {
  id: varchar("id", { length: 256 }).primaryKey(),
  shop: varchar("shop", { length: 256 }).notNull(),
  state: varchar("state", { length: 256 }).notNull(),
  isOnline: boolean("is_online").default(false),
  scope: varchar("scope", { length: 1024 }),
  expires: timestamp("expires"),
  accessToken: varchar("access_token", { length: 1024 }).notNull(),
  userId: varchar("user_id", { length: 256 }),
  firstName: varchar("first_name", { length: 256 }),
  lastName: varchar("last_name", { length: 256 }),
  email: varchar("email", { length: 256 }),
  accountOwner: boolean("account_owner").default(false),
  locale: varchar("locale", { length: 256 }),
  collaborator: boolean("collaborator").default(false),
  emailVerified: boolean("email_verified").default(false),
});
export const settings = mysqlTable('settings', {
  id: serial('id').primaryKey(), // auto-incrementing primary key
  shop: varchar('shop', { length: 255 }).notNull().unique(),

  status: mysqlEnum('status', ['on', 'off']).notNull().default('off'),

  color: varchar('color', { length: 10 }).notNull(), // store hex like "#00ff00"
  
  position: mysqlEnum('position', positions).notNull().default('bottom-right'),
});