import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Read-only: case studies are written in the `cases-studies` repo (git submodule).
// Anything the portfolio needs on top (covers, galleries, order) lives in src/data/projects.ts.
const caseStudies = defineCollection({
  loader: glob({
    pattern: '*/*.md',
    base: './content/case-studies',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z.object({
    title: z.string().optional(),
    subtitle: z.string().optional(),
    summary: z.string().optional(),
    role: z.string().optional(),
    type: z.string().optional(),
    tools: z.array(z.string()).default([]),
    tags: z.array(z.string()).default([]),
    status: z.string().optional(),
    date: z.union([z.string(), z.number(), z.date()]).nullish(),
    impact_headline: z.string().optional(),
  }),
});

export const collections = { caseStudies };
