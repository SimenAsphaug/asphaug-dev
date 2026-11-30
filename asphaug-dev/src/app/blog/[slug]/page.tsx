import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { notFound } from 'next/navigation'
import { remark } from 'remark'
import html from 'remark-html'
import TableOfContents from './TableOfContents'
import type { Metadata } from 'next'
import { formatDate } from '../../lib/formatDate'

// Function to extract headings from markdown content
function extractHeadings(content: string) {
  const headingRegex = /^(#{1,3})\s+(.+)$/gm;
  const headings = [];
  let match;
  
  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length;
    const text = match[2].trim();
    const id = text.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
    
    headings.push({
      level,
      text,
      id
    });
  }
  
  return headings;
}

// Adjust path to where your markdown files actually are
const postsDirectory = path.join(process.cwd(), 'src', 'app', 'blog', 'posts')

// Used by Next.js to statically generate pages for each blog post
export function generateStaticParams() {
  const files = fs.readdirSync(postsDirectory)
  // Generate pages for every post – including drafts.
  const paths: Array<{ slug: string }> = files.map(file => ({
    slug: file.replace('.md', '')
  }))
  return paths
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const { data } = matter(fs.readFileSync(path.join(postsDirectory, `${slug}.md`), 'utf-8'));
  return { title: data.title, description: data.summary };
}

// Note the type below: params is a Promise that resolves to an object with a slug.
export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; // Now we await before using its properties.
  const filePath = path.join(postsDirectory, `${slug}.md`);

  if (!fs.existsSync(filePath)) return notFound();

  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = matter(fileContent);

  // Extract headings for table of contents
  const headings = extractHeadings(content);

  const processedContent = await remark().use(html).process(content);
  let contentHtml = processedContent.toString();
  
  // Add IDs to headings for table of contents navigation
  headings.forEach(heading => {
    const headingRegex = new RegExp(`<h${heading.level}>(${heading.text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})</h${heading.level}>`, 'g');
    contentHtml = contentHtml.replace(headingRegex, `<h${heading.level} id="${heading.id}">$1</h${heading.level}>`);
  });

  const isDraft =
    data.draft ||
    (data.tags && data.tags.some((tag: string) => tag.toLowerCase() === 'draft'));

  return (
    <div className="grid gap-x-8 lg:grid-cols-12">
      <div className="min-w-0 lg:col-span-9">
        <h1 className="pt-12 font-mono text-[clamp(2rem,5vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.04em] text-balance sm:pt-20">
          {data.title}
        </h1>
        <time dateTime={data.date} className="mt-6 block font-mono text-sm text-muted">
          {formatDate(data.date)}
        </time>
        {isDraft && (
          <p className="mt-6 border-l-4 border-accent pl-4 font-medium">
            This is a draft post.
          </p>
        )}
        <article
          className="prose prose-lg prose-site mt-10 max-w-[68ch] border-t border-ink pt-10 [&>:first-child]:mt-0"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </div>
      <TableOfContents headings={headings} />
    </div>
  )
}
