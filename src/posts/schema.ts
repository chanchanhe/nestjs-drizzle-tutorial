import { relations } from 'drizzle-orm';
import {
  text,
  timestamp,
  boolean,
  serial,
  pgTable,
  integer,
} from 'drizzle-orm/pg-core';
import { postsToCategories } from 'src/categories/schema';
import { users } from 'src/users/schema';

export const posts = pgTable('posts', {
  id: serial('id').primaryKey(),
  content: text('content'),
  published: boolean('published').default(false),
  timestamp: timestamp('timestamp').defaultNow(),
  userId: integer('user_id').references(() => users.id),
});

export const postRelations = relations(posts, ({ one, many }) => ({
  user: one(users, {
    fields: [posts.userId],
    references: [users.id],
  }),
  postsToCategories: many(postsToCategories),
}));
