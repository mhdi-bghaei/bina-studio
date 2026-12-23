import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  className?: string;
  children?: React.ReactNode;
}

export function PageHeader({
  breadcrumbs,
  eyebrow,
  title,
  description,
  className,
  children,
}: PageHeaderProps) {
  return (
    <section
      className={cn(
        "border-b border-sand/70 bg-gradient-to-b from-ice via-ice/60 to-white py-10 lg:py-14",
        className
      )}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="مسیر صفحه" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-muted">
            {breadcrumbs.map((item, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <li key={item.label} className="inline-flex items-center gap-1.5">
                  {index > 0 && (
                    <ChevronLeft
                      className="h-3.5 w-3.5 text-muted/60"
                      aria-hidden="true"
                    />
                  )}
                  {item.href && !isLast ? (
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-navy"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      className={isLast ? "font-semibold text-navy" : undefined}
                    >
                      {item.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-steel/20 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-steel">
            <span className="h-2 w-2 rounded-full bg-sage" aria-hidden="true" />
            {eyebrow}
          </p>
          <h1 className="mt-4 text-3xl font-bold leading-[1.3] tracking-tight text-navy sm:text-4xl lg:text-[2.6rem]">
            {title}
          </h1>
          <p className="mt-3.5 text-sm leading-8 text-muted sm:text-base">
            {description}
          </p>
        </div>

        {children && <div className="mt-7">{children}</div>}
      </div>
    </section>
  );
}