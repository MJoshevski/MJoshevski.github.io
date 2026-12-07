import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const link = z.object({ label: z.string(), url: z.string() });

// Shipped games, each with its own detail page under /released_games/<id>/
const released_games = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/released_games" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    studio: z.string(),
    role: z.string(),
    years: z.string(),
    platforms: z.array(z.string()),
    tech: z.array(z.string()),
    order: z.number(),
    thumb: z.string().optional(),
    trailer: z.string().optional(),
    award: z.string().optional(),
    links: z.array(link).default([]),
  }),
});

// Personal / side projects. Set `draft: true` to hide one without deleting it.
// Set `page: true` to give it a detail page with its Markdown body.
const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    role: z.string().optional(),
    years: z.string().optional(),
    tech: z.array(z.string()).default([]),
    order: z.number(),
    thumb: z.string().optional(),
    video: z.string().optional(),
    highlights: z.array(z.string()).default([]),
    // Extra clips shown under the main video, e.g. a specific sequence
    extraVideos: z.array(z.object({ src: z.string(), caption: z.string(), poster: z.string().optional() })).default([]),
    // "prototype" = demos and unreleased games (shown with video); "personal" = side projects
    kind: z.enum(["prototype", "personal"]).default("personal"),
    page: z.boolean().default(false),
    draft: z.boolean().default(false),
    links: z.array(link).default([]),
  }),
});

export const collections = {
  projects,
  released_games,
};
