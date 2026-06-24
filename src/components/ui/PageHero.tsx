import { cn } from "@/lib/utils";
import Image from "next/image";

interface PageHeroProps {
  title: string;
  description?: string;
  image?: string;
  breadcrumb?: { label: string; href?: string }[];
}

export function PageHero({ title, description, image, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[320px] items-center overflow-hidden bg-primary md:min-h-[400px]">
      {image && (
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover opacity-20"
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/70" />
      <div className="container relative z-10 mx-auto px-4 py-16">
        {breadcrumb && (
          <nav className="mb-4 flex flex-wrap gap-2 text-sm text-white/70">
            {breadcrumb.map((item, i) => (
              <span key={item.label} className="flex items-center gap-2">
                {i > 0 && <span>/</span>}
                {item.href ? (
                  <a href={item.href} className="hover:text-white">
                    {item.label}
                  </a>
                ) : (
                  <span className="text-white">{item.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="text-4xl font-bold text-white md:text-5xl">{title}</h1>
        {description && (
          <p className={cn("mt-4 max-w-2xl text-lg text-white/80")}>
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
