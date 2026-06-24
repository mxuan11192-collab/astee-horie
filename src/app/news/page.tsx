import { NewsList } from "@/components/news/NewsList";
import { TranslatedPageHero } from "@/components/ui/TranslatedPageHero";

export default function NewsPage() {
  return (
    <>
      <TranslatedPageHero
        pageKey="news"
        image="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=600&fit=crop"
      />
      <section className="py-20">
        <div className="container mx-auto px-4">
          <NewsList />
        </div>
      </section>
    </>
  );
}
