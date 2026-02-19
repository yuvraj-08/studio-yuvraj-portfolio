import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Project Title',
      type: 'string',
    }),
    defineField({
      name: 'status',
      title: 'Project Type',
      type: 'string',
      options: {
        list: [
          { title: 'Personal Project', value: 'personal' },
          { title: 'Professional Contribution', value: 'professional' },
          { title: 'Experimental / Learning', value: 'experimental' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'highlights',
      title: 'What you did',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Be specific, NDA-safe',
    }),
    defineField({
      name: 'techStack',
      title: 'Tech Stack',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'liveUrl',
      title: 'Live URL',
      type: 'url',
    }),
    defineField({
      name: 'repoUrl',
      title: 'Repository URL',
      type: 'url',
    }),
  ],
})
