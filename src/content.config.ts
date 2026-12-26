import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const metricSchema = z.object({
  label: z.string(),
  value: z.string(),
});

const projectsCollection = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    role: z.string(),
    year: z.number(),
    duration: z.string().optional(),
    outcomeSummary: z.string(),
    cover: z.object({ src: z.string(), alt: z.string() }).optional(),
    ogImage: z.string().optional(),

    metricsGroups: z
      .array(
        z.object({
          title: z.string(),
          asOf: z.string().optional(),
          metrics: z.array(metricSchema),
        }),
      )
      .optional(),

    timeline: z
      .array(
        z.object({
          year: z.string(),
          title: z.string(),
          summary: z.string(),
          metrics: z.array(metricSchema).optional(),
        }),
      )
      .optional(),

    screenshots: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string().optional(),
        }),
      )
      .optional(),

    evidenceSections: z
      .array(
        z.object({
          title: z.string(),
          description: z.string().optional(),
          items: z.array(
            z.object({
              kind: z.enum(['image', 'file']),
              src: z.string(),
              preview: z.string().optional(),
              label: z.string(),
              alt: z.string().optional(),
              caption: z.string().optional(),
              display: z.enum(['standard', 'wide', 'document']).optional(),
            }),
          ),
          galleries: z
            .array(
              z.object({
                title: z.string(),
                description: z.string().optional(),
                items: z.array(
                  z.object({
                    src: z.string(),
                    preview: z.string().optional(),
                    label: z.string(),
                    alt: z.string().optional(),
                    caption: z.string().optional(),
                    orientation: z.enum(['landscape', 'portrait', 'square']).default('landscape'),
                  }),
                ),
              }),
            )
            .optional(),
        }),
      )
      .optional(),
    techStack: z.array(z.string()).optional(),
    learnings: z.array(z.string()).optional(),

    featured: z.boolean().default(false),
    status: z.enum(['completed', 'ongoing', 'archived']).default('completed'),
    stageLabel: z.string().optional(),
    order: z.number().optional(),
    showcaseCommit: z.string().optional(),

    links: z
      .object({
        live: z.url().optional(),
        github: z.url().optional(),
        release: z.url().optional(),
      })
      .optional(),

    relatedProjects: z.array(z.string()).optional(),
  }),
});

export const collections = {
  projects: projectsCollection,
};
