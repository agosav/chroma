import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const tracks = sqliteTable("tracks", {
  id: text("id").primaryKey(),

  spotifyId: text("spotify_id").notNull().unique(),

  title: text("title").notNull(),
  artist: text("artist").notNull(),

  album: text("album").notNull(),

  albumImageUrl: text("album_image_url").notNull(),

  spotifyUrl: text("spotify_url").notNull(),

  year: integer("year").notNull(),

  popularity: integer("popularity").notNull(),

  r: integer("r").notNull(),
  g: integer("g").notNull(),
  b: integer("b").notNull(),
});
