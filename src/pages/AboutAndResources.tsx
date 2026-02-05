import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Download, FileText, Github, Database, Code, Mail } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
           <Link href="/">
             <div className="flex items-center gap-2 font-bold cursor-pointer hover:text-primary transition-colors">
               <ChevronLeft className="w-4 h-4" /> Back to Home
             </div>
           </Link>
           <div className="flex gap-4">
             <Link href="/resources" className="text-sm font-medium hover:text-primary transition-colors">Resources</Link>
             <Button size="sm">Get the Book</Button>
           </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row gap-12 items-start">
          <div className="w-full md:w-1/3 relative">
             <div className="aspect-[3/4] rounded-2xl bg-muted overflow-hidden relative group">
                {/* Placeholder for Author Image */}
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=1000" 
                  alt="Florent Poux" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
             </div>
             <div className="flex justify-center gap-4 mt-6">
               <Button variant="outline" size="icon" className="rounded-full">
                 <Github className="w-4 h-4" />
               </Button>
               <Button variant="outline" size="icon" className="rounded-full">
                 <Mail className="w-4 h-4" />
               </Button>
             </div>
          </div>
          
          <div className="w-full md:w-2/3">
            <h1 className="text-4xl font-display font-bold mb-6">About the Author</h1>
            <h2 className="text-xl text-primary font-medium mb-6">Dr. Florent Poux</h2>
            
            <div className="prose dark:prose-invert text-muted-foreground leading-relaxed space-y-4">
              <p>
                Florent Poux is an esteemed authority in the field of 3D data science who teaches and conducts research for top European universities. He involves himself deeply in the intersection of 3D technology, automation, and artificial intelligence.
              </p>
              <p>
                As the head professor at the 3D Geodata Academy and innovation director for French Tech 120 companies, Florent has dedicated his career to democratizing 3D data workflows. He bridges the gap between academic research and industrial application, helping engineers and data scientists unlock the value hidden in spatial data.
              </p>
              <p>
                His work has been instrumental for professionals across various sectors, from autonomous driving and robotics to digital heritage and smart cities. Through this book, he aims to provide a comprehensive, hands-on guide that empowers the next generation of spatial computing experts.
              </p>
            </div>

            <div className="mt-12 grid sm:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-muted/50 border border-border">
                <h3 className="font-bold mb-2">3D Geodata Academy</h3>
                <p className="text-sm text-muted-foreground">Founder & Head Professor</p>
              </div>
              <div className="p-6 rounded-xl bg-muted/50 border border-border">
                <h3 className="font-bold mb-2">Scientific Research</h3>
                <p className="text-sm text-muted-foreground">Top European Universities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Resources() {
  const resources = [
    {
      title: "Source Code Repository",
      desc: "Complete Python scripts, notebooks, and examples from every chapter.",
      icon: Code,
      action: "View on GitHub"
    },
    {
      title: "3D Datasets",
      desc: "Sample point clouds, meshes, and semantic datasets used in the tutorials.",
      icon: Database,
      action: "Download Data"
    },
    {
      title: "Cheat Sheets",
      desc: "Quick reference guides for Open3D, PyVista, and essential 3D math.",
      icon: FileText,
      action: "Download PDF"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
           <Link href="/">
             <div className="flex items-center gap-2 font-bold cursor-pointer hover:text-primary transition-colors">
               <ChevronLeft className="w-4 h-4" /> Back to Home
             </div>
           </Link>
           <Button>Get the Book</Button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-6">Resources & Downloads</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to follow along with the book and kickstart your 3D data science projects.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {resources.map((res, i) => (
            <div key={i} className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-lg group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
                <res.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">{res.title}</h3>
              <p className="text-muted-foreground text-sm mb-8 min-h-[3rem]">
                {res.desc}
              </p>
              <Button variant="outline" className="w-full justify-between group-hover:bg-primary group-hover:text-primary-foreground border-primary/20">
                {res.action} <Download className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>

        <div className="bg-muted/30 border border-border rounded-3xl p-8 md:p-12 text-center">
          <h2 className="text-2xl font-bold mb-4">Stay Updated</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Get the latest updates on 3D data science tools, new tutorials, and community events directly to your inbox.
          </p>
          <form className="max-w-md mx-auto flex gap-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-2 rounded-lg bg-background border border-border focus:ring-2 focus:ring-primary outline-none"
            />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </div>
    </div>
  );
}
