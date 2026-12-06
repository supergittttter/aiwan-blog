import { company, stageLabel, type ProjectStage } from "../lib/company.ts";
import { ChatPanel } from "./chat-panel.tsx";

const stageClass: Record<ProjectStage, string> = {
  shipping: "border-green/40 text-green",
  building: "border-line text-muted",
};

export default function Home() {
  return (
    <main className="mx-auto flex max-w-2xl flex-col gap-12 px-5 py-12 sm:py-16">
      <header className="flex flex-col gap-3">
        <p className="text-sm text-muted">{company.form}</p>
        <h1 className="text-3xl font-semibold tracking-tight">
          {company.name}
        </h1>
        <nav className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a className="text-accent hover:underline" href={company.site}>
            aiwan.games
          </a>
          <a className="text-accent hover:underline" href={company.github}>
            GitHub
          </a>
          <a
            className="text-accent hover:underline"
            href={`mailto:${company.email}`}
          >
            {company.email}
          </a>
        </nav>
      </header>

      <section aria-labelledby="intro" className="flex flex-col gap-3">
        <h2 id="intro" className="text-sm font-medium text-muted">
          工作室
        </h2>
        <p className="leading-7">{company.intro}</p>
      </section>

      <section aria-labelledby="projects" className="flex flex-col gap-4">
        <h2 id="projects" className="text-sm font-medium text-muted">
          项目
        </h2>
        <ul className="flex flex-col divide-y divide-line rounded-lg border border-line bg-panel">
          {company.projects.map((project) => (
            <li key={project.id} className="flex flex-col gap-2 p-4">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-medium">
                  {project.href ? (
                    <a className="hover:text-accent" href={project.href}>
                      {project.name}
                    </a>
                  ) : (
                    project.name
                  )}
                </h3>
                <span
                  className={`rounded-full border px-2 py-0.5 text-xs ${stageClass[project.stage]}`}
                >
                  {stageLabel[project.stage]}
                </span>
              </div>
              <p className="text-sm leading-6 text-muted">{project.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="posts" className="flex flex-col gap-4">
        <h2 id="posts" className="text-sm font-medium text-muted">
          文章
        </h2>
        <div className="flex flex-col gap-8">
          {company.posts.map((post) => (
            <article key={post.slug} id={post.slug} className="flex flex-col gap-2">
              <time dateTime={post.date} className="text-xs text-muted">
                {post.date}
              </time>
              <h3 className="text-lg font-medium">{post.title}</h3>
              <p className="leading-7">{post.body}</p>
            </article>
          ))}
        </div>
      </section>

      <ChatPanel />
    </main>
  );
}
