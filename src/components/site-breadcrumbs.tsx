import { breadcrumbs } from "@/lib/seo";

export function SiteBreadcrumbs({ trail }: { trail: ReturnType<typeof breadcrumbs> }) {
  if (!trail.length) return null;
  return (
    <nav className="page-container pt-4 text-sm text-muted-foreground" aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {trail.map(({ name, url }, index) => (
          <li key={url} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {index === trail.length - 1 ? (
              <span aria-current="page">{name}</span>
            ) : (
              <a className="underline underline-offset-4" href={url}>
                {name}
              </a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
