import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Layers, Zap, Box, Cpu, Codepen as Cube } from "lucide-react";
import heroBg from "@/assets/hero-bg.jpg";
import bookCover from "@/assets/book-cover.jpg";
import { chapters } from "@/lib/content";

export default function Home({ targetSection }: { targetSection?: string }) {
  // Simple scroll effect for hero parallax or fade could be added here

  return (
    <div className="w-full flex flex-col items-center overflow-x-hidden">
      
      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b border-white/10 px-6 py-4 flex justify-between items-center animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="flex items-center gap-2 font-display font-bold text-xl tracking-tight">
          <Box className="w-6 h-6 text-primary" />
          <span>3D Data Science</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="/about" className="hover:text-primary transition-colors">About</Link>
          <Link href="/chapters" className="hover:text-primary transition-colors">Chapters</Link>
          <Link href="/resources" className="hover:text-primary transition-colors">Resources</Link>
        </div>
        <Button variant="default" className="shadow-lg shadow-primary/20">
          Get the Book
        </Button>
      </nav>

      {/* Hero Section */}
      <header className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-center px-6 pt-24 md:pt-0 gap-12 md:gap-24 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 z-0">
          <img src={heroBg} alt="Background" className="w-full h-full object-cover opacity-20 dark:opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-2xl flex flex-col gap-6 text-center md:text-left animate-in slide-in-from-bottom-8 fade-in duration-1000">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider w-fit mx-auto md:mx-0 border border-primary/20">
            <Zap className="w-3 h-3" /> Just Released
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[1.1] tracking-tight text-foreground">
            Master the <span className="text-gradient">3rd Dimension</span> of Data
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-lg mx-auto md:mx-0">
            The comprehensive guide to building accurate digital environments with Python. From point clouds to deep learning, unlock the potential of spatial AI.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto mt-4">
            <Button size="lg" className="text-base h-12 px-8 shadow-xl shadow-primary/20 hover:scale-105 transition-transform">
              Buy the Book <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Link href="/chapters">
              <Button size="lg" variant="outline" className="text-base h-12 px-8 bg-background/50 backdrop-blur-sm hover:bg-background/80">
                Explore Chapters
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground mt-8 justify-center md:justify-start">
            <div className="flex -space-x-2">
              {[1,2,3].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-muted border-2 border-background flex items-center justify-center overflow-hidden">
                   <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="reader" />
                </div>
              ))}
            </div>
            <p>Trusted by engineers at Ford, Zeta, & Unstructured</p>
          </div>
        </div>

        {/* Book Visual */}
        <div className="relative z-10 animate-float">
          <div className="relative w-[280px] md:w-[360px] aspect-[1/1.5] rounded-r-2xl rounded-l-sm shadow-2xl shadow-black/50 perspective-1000 group">
             <img 
               src={bookCover} 
               alt="3D Data Science with Python Book Cover" 
               className="w-full h-full object-cover rounded-r-2xl rounded-l-sm transition-transform duration-500 group-hover:rotate-y-6"
             />
             {/* Reflection/Sheen */}
             <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none rounded-r-2xl rounded-l-sm" />
          </div>
        </div>
      </header>

      {/* Value Proposition Section */}
      <section className="w-full py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why This Book?</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our physical world is 3D. Your data should be too. This book bridges the gap between raw 3D data and actionable insights.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Layers,
              title: "End-to-End Workflow",
              desc: "Master the complete pipeline: acquisition, preprocessing, analysis, and visualization of massive 3D datasets."
            },
            {
              icon: Box,
              title: "Modern Tech Stack",
              desc: "Leverage cutting-edge Python libraries and tools like Open3D, PyTorch, and foundation models for spatial AI."
            },
            {
              icon: Cpu,
              title: "Production Ready",
              desc: "Focus on automation and scalability. Build systems that can handle real-world scale and complexity."
            }
          ].map((feature, idx) => (
            <div key={idx} className="p-8 rounded-2xl bg-muted/30 border border-border hover:border-primary/50 transition-colors group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Chapters Preview */}
      <section className="w-full py-24 bg-muted/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What You'll Learn</h2>
              <p className="text-muted-foreground max-w-xl">
                A structured journey from fundamentals to advanced Deep Learning applications in 3D.
              </p>
            </div>
            <Link href="/chapters">
              <Button variant="outline" className="group">
                View All Chapters <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {chapters.slice(0, 6).map((chapter) => (
              <Link key={chapter.number} href={`/chapters/${chapter.number}`}>
                <div className="group h-full p-6 bg-background rounded-xl border border-border hover:border-primary transition-all hover:shadow-lg cursor-pointer flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-4xl font-display font-bold text-muted-foreground/20 group-hover:text-primary/20 transition-colors">
                      {String(chapter.number).padStart(2, '0')}
                    </span>
                    <div className="p-2 rounded-full bg-muted group-hover:bg-primary/10 transition-colors">
                      <BookOpen className="w-4 h-4 text-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                    {chapter.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-3 mb-4 flex-grow">
                    {chapter.description}
                  </p>
                  <div className="flex items-center text-xs font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300">
                    Read Overview <ArrowRight className="ml-1 w-3 h-3" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 dark:bg-primary/10 -skew-y-3 transform origin-top-left scale-110" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to think in 3D?</h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Join thousands of engineers and researchers transforming how machines perceive the world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Button size="lg" className="h-14 px-10 text-lg shadow-xl shadow-primary/25">
               Get Your Copy Now
             </Button>
             <Button size="lg" variant="outline" className="h-14 px-10 text-lg bg-background">
               Download Sample Chapter
             </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-12 px-6 border-t border-border bg-background">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-display font-bold text-lg">
            <Box className="w-5 h-5 text-primary" />
            <span>3D Data Science</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2025 Florent Poux. Published by O'Reilly Media.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Twitter</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">LinkedIn</a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">GitHub</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
