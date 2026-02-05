import { Link, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ChevronLeft, ChevronRight, BookOpen, List, ArrowRight, Share2, Printer } from "lucide-react";
import { chapters } from "@/lib/content";
import { useEffect } from "react";

export default function ChapterLayout() {
  const [match, params] = useRoute("/chapters/:id?");
  const chapterId = params?.id ? parseInt(params.id) : null;
  const currentChapter = chapterId ? chapters.find(c => c.number === chapterId) : null;
  
  // Scroll to top when changing chapters
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [chapterId]);

  // If no specific chapter selected, show overview
  if (!chapterId || !currentChapter) {
    return <ChaptersOverview />;
  }

  const nextChapter = chapters.find(c => c.number === chapterId + 1);
  const prevChapter = chapters.find(c => c.number === chapterId - 1);

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar Navigation */}
      <aside className="hidden lg:flex flex-col w-80 border-r border-border h-screen sticky top-0 bg-sidebar">
        <div className="p-6 border-b border-border">
          <Link href="/">
             <Button variant="ghost" className="-ml-2 mb-4 text-muted-foreground hover:text-foreground">
               <ChevronLeft className="w-4 h-4 mr-2" /> Back to Home
             </Button>
          </Link>
          <h2 className="text-xl font-bold">Table of Contents</h2>
          <p className="text-xs text-muted-foreground mt-1">18 Chapters • 600+ Pages</p>
        </div>
        
        <ScrollArea className="flex-1">
          <div className="p-4 flex flex-col gap-1">
            {chapters.map((chapter) => (
              <Link key={chapter.number} href={`/chapters/${chapter.number}`}>
                <div className={`p-3 rounded-md text-sm transition-colors cursor-pointer flex gap-3 ${
                  chapter.number === chapterId 
                    ? "bg-primary/10 text-primary font-medium" 
                    : "hover:bg-muted text-muted-foreground hover:text-foreground"
                }`}>
                  <span className="opacity-50 w-5">{chapter.number}.</span>
                  <span className="line-clamp-1">{chapter.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </ScrollArea>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Mobile Header */}
        <div className="lg:hidden p-4 border-b border-border flex items-center justify-between sticky top-0 bg-background/80 backdrop-blur-md z-40">
           <Link href="/chapters">
             <Button variant="ghost" size="sm">
               <List className="w-4 h-4 mr-2" /> All Chapters
             </Button>
           </Link>
           <span className="font-bold text-sm">Chapter {currentChapter.number}</span>
        </div>

        <div className="max-w-3xl mx-auto px-6 py-12 md:py-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="mb-2 text-primary font-semibold tracking-wide uppercase text-sm">
            Chapter {currentChapter.number}
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-foreground leading-tight">
            {currentChapter.title}
          </h1>
          <p className="text-2xl text-muted-foreground mb-8 font-light">
            {currentChapter.subtitle}
          </p>

          <div className="flex gap-2 mb-12">
            <Button variant="outline" size="sm" className="gap-2">
              <Share2 className="w-4 h-4" /> Share
            </Button>
            <Button variant="outline" size="sm" className="gap-2">
              <Printer className="w-4 h-4" /> Print Summary
            </Button>
          </div>

          <div className="prose prose-lg dark:prose-invert max-w-none">
            <p className="lead text-xl leading-relaxed text-foreground/80">
              {currentChapter.description}
            </p>

            <div className="my-12 p-8 bg-muted/30 rounded-2xl border border-border">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                What You'll Learn
              </h3>
              <ul className="grid gap-4">
                {currentChapter.keyPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-12 space-y-8">
              <div className="aspect-video w-full rounded-xl bg-gradient-to-br from-muted to-muted/50 border border-border flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070')] opacity-10 bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700" />
                <div className="text-center relative z-10">
                   <div className="w-16 h-16 rounded-full bg-background/80 backdrop-blur flex items-center justify-center mx-auto mb-4 shadow-lg">
                     <BookOpen className="w-6 h-6 text-primary" />
                   </div>
                   <p className="text-sm font-medium text-muted-foreground">Detailed visuals and code examples <br/>available in the full book</p>
                </div>
              </div>
            </div>
          </div>

          <hr className="my-16 border-border" />

          {/* Navigation Footer */}
          <div className="flex flex-col sm:flex-row justify-between gap-6">
            {prevChapter ? (
              <Link href={`/chapters/${prevChapter.number}`}>
                <div className="group text-left cursor-pointer">
                  <div className="text-xs text-muted-foreground mb-1 group-hover:text-primary transition-colors flex items-center gap-1">
                    <ChevronLeft className="w-3 h-3" /> Previous
                  </div>
                  <div className="font-bold text-lg">{prevChapter.title}</div>
                </div>
              </Link>
            ) : <div />}

            {nextChapter ? (
              <Link href={`/chapters/${nextChapter.number}`}>
                <div className="group text-right cursor-pointer">
                  <div className="text-xs text-muted-foreground mb-1 group-hover:text-primary transition-colors flex items-center justify-end gap-1">
                    Next <ChevronRight className="w-3 h-3" />
                  </div>
                  <div className="font-bold text-lg">{nextChapter.title}</div>
                </div>
              </Link>
            ) : (
               <div className="text-right">
                 <div className="text-xs text-muted-foreground mb-1">Finished</div>
                 <div className="font-bold text-lg text-primary">Get the Full Book</div>
               </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

function ChaptersOverview() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
           <Link href="/">
             <div className="flex items-center gap-2 font-bold cursor-pointer">
               <ChevronLeft className="w-4 h-4" /> Back to Home
             </div>
           </Link>
           <Button>Get the Book</Button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Table of Contents</h1>
          <p className="text-xl text-muted-foreground">
            A comprehensive roadmap to mastering 3D data science, structured to take you from foundational concepts to advanced AI applications.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chapters.map((chapter) => (
            <Link key={chapter.number} href={`/chapters/${chapter.number}`}>
              <div className="group h-full p-8 bg-card rounded-2xl border border-border hover:border-primary/50 hover:shadow-xl hover:shadow-primary/5 transition-all cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 font-display font-bold text-6xl text-primary group-hover:scale-110 transition-transform duration-500 select-none">
                  {chapter.number}
                </div>
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="mb-4">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-3">
                      Chapter {chapter.number}
                    </span>
                    <h3 className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
                      {chapter.title}
                    </h3>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-3 flex-grow">
                    {chapter.description}
                  </p>
                  
                  <div className="flex items-center text-sm font-medium text-foreground group-hover:translate-x-1 transition-transform">
                    Read Summary <ArrowRight className="ml-2 w-4 h-4 text-primary" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
