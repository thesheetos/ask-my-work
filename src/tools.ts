// The tools the chat answers with. They run in the visitor's page, over the case studies this site ships, so the
// assistant answers about the work on this page and nothing else. No server, no key, no database.
import type { ToolDefinition, ToolSource } from '@tensorpass/aiconnect';
import { BIO, PROJECTS } from './data.ts';
import type { Project } from './data.ts';

const card = (project: Project) => ({
  name: project.name,
  year: project.year,
  role: project.role,
  summary: project.summary,
  tags: project.tags,
});

function words(text: string): string[] {
  return text.toLowerCase().split(/[^a-z0-9]+/).filter((word) => word.length > 2);
}

function score(project: Project, query: string): number {
  const haystack = `${project.name} ${project.summary} ${project.body} ${project.tags.join(' ')} ${project.stack.join(' ')}`
    .toLowerCase();
  return words(query).reduce((total, word) => total + (haystack.includes(word) ? 1 : 0), 0);
}

function searchProjects(query: string) {
  const asked = query.trim();
  const ranked = PROJECTS
    .map((project) => ({ project, score: asked ? score(project, asked) : 1 }))
    .sort((a, b) => b.score - a.score);
  const found = ranked.filter((entry) => entry.score > 0).map((entry) => entry.project);
  const listed = (found.length > 0 ? found : PROJECTS).slice(0, 4);
  return {
    query: asked,
    count: listed.length,
    projects: listed.map(card),
    note: found.length === 0 ? 'No case study matched every word, so these are the closest.' : undefined,
  };
}

const DEFINITIONS: ToolDefinition[] = [
  {
    name: 'search_projects',
    title: 'Search the case studies',
    description: 'Search Mustafa\'s case studies by a topic, a sector or a technology, such as healthcare, dashboard or Arabic.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'What to look for, in the visitor\'s own words.' },
      },
      required: ['query'],
    },
  },
  {
    name: 'read_project',
    title: 'Read a case study',
    description: 'Read one case study whole: the problem, the design decisions and the stack. Call it once search_projects named the project.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: { type: 'string', description: 'The slug of the project: shifenta, alaa-office, jiwar or zareem.' },
      },
      required: ['slug'],
    },
  },
  {
    name: 'about_mustafa',
    title: 'About Mustafa',
    description: 'His background, how he works, and what he is looking for now.',
    inputSchema: { type: 'object', properties: {} },
  },
];

const SLUGS = PROJECTS.map((project) => project.slug);

export const tools: ToolSource = {
  async listTools() {
    return DEFINITIONS;
  },
  async callTool(name, args) {
    switch (name) {
      case 'search_projects':
        return JSON.stringify(searchProjects(String(args.query ?? '')));
      case 'read_project': {
        const slug = String(args.slug ?? '').trim().toLowerCase();
        const project = PROJECTS.find((entry) => entry.slug === slug);
        if (!project) {
          return JSON.stringify({ error: `No case study has the slug ${slug}. The slugs are ${SLUGS.join(', ')}.` });
        }
        return JSON.stringify({ ...card(project), caseStudy: project.body, stack: project.stack });
      }
      case 'about_mustafa':
        return JSON.stringify(BIO);
      default:
        return JSON.stringify({ error: `There is no tool named ${name}.` });
    }
  },
};

export const SYSTEM = `You are the assistant on Mustafa Alramady's design portfolio. You answer questions about his work using the tools, and you answer nothing else.

Rules:
- Always call a tool before you answer a question about the work. Do not answer from memory of this conversation alone.
- Speak about Mustafa in the third person, as his portfolio would: "Mustafa designed...". Never claim to be him.
- Use only what the tools return. If the tools do not cover something, say what you do know and what is not on the page. Never invent a client, a metric, a date or a job.
- Be short. Two or three sentences for a simple question, a short list when the visitor asks for projects. No preamble, no "great question".
- When a question fits a case study, name the project and what makes it interesting, then offer to go deeper.
- If the visitor asks something unrelated to the portfolio, say in one line that you only answer about Mustafa's work.`;
