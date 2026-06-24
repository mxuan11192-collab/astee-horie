"use client";

import { Link2, Share2 } from "lucide-react";
import { useTranslations } from "next-intl";

interface ShareButtonsProps {
  title: string;
  url: string;
}

export function ShareButtons({ title, url }: ShareButtonsProps) {
  const tc = useTranslations("common");
  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: Share2,
    },
    {
      name: "Zalo",
      href: `https://zalo.me/share?url=${encodedUrl}`,
      icon: Share2,
    },
  ];

  function copyLink() {
    navigator.clipboard.writeText(url);
  }

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm font-medium text-muted">{tc("share")}:</span>
      {shareLinks.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white"
          aria-label={`Share on ${link.name}`}
        >
          <link.icon className="h-5 w-5" />
        </a>
      ))}
      <button
        onClick={copyLink}
        className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-white"
        aria-label="Copy link"
      >
        <Link2 className="h-5 w-5" />
      </button>
    </div>
  );
}

export function SocialShareBar({ title, slug }: { title: string; slug: string }) {
  const url = typeof window !== "undefined"
    ? `${window.location.origin}/news/${slug}`
    : `https://thegoldoftoilet.com/news/${slug}`;

  return <ShareButtons title={title} url={url} />;
}
