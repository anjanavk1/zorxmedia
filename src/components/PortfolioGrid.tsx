import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";

const projects = [
    {
        id: 1,
        title: "Style For Less - Dubai",
        category: "E-commerce",
        description: "A premium fashion storefront for the Dubai market, featuring advanced product filtering and lightning-fast checkout.",
        image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800",
        stats: "+156% Sales Growth"
    },
    {
        id: 2,
        title: "Petnation - UAE",
        category: "Retail & Pet Supplies",
        description: "Digital transformation for a leading pet supply brand, including a comprehensive inventory management system.",
        image: "https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?auto=format&fit=crop&q=80&w=800",
        stats: "2.4x ROI"
    },
    {
        id: 3,
        title: "Aurora Souq - UAE",
        category: "Marketplace",
        description: "Multivendor marketplace platform designed for high scale and seamless vendor-to-customer interactions.",
        image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=800",
        stats: "10k+ Monthly Users"
    },
    {
        id: 4,
        title: "Al RizQ - Saudi Arabia",
        category: "Business Solutions",
        description: "Strategic digital presence for a B2B service provider, focusing on lead generation and brand authority.",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
        stats: "+89% Leads"
    },
    {
        id: 5,
        title: "Jaypee Dental",
        category: "Healthcare",
        description: "Patient-centric booking platform and digital marketing for a premier dental clinic.",
        image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
        stats: "50% Reduction in No-shows"
    },
    {
        id: 6,
        title: "Volocity International",
        category: "Logistics",
        description: "Modern logistics management dashboard and public-facing platform for tracking and shipping.",
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800",
        stats: "Real-time Tracking"
    }
];

const PortfolioGrid = () => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
                <div
                    key={project.id}
                    className="group relative bg-card rounded-3xl border border-border/50 shadow-card hover:shadow-card-hover transition-all duration-500 overflow-hidden flex flex-col h-full animate-fade-up"
                    style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
                >
                    {/* Card Image Area */}
                    <div className="relative h-64 overflow-hidden">
                        <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                            <div className="p-8 text-center text-white">
                                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                                    {project.category}
                                </span>
                            </div>
                        </div>

                        {/* Stat Badge */}
                        <div className="absolute top-4 right-4 bg-background/90 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold text-primary shadow-sm">
                            {project.stats}
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="p-8 flex flex-col flex-grow">
                        <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                            {project.title}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed mb-8 flex-grow">
                            {project.description}
                        </p>

                        <div className="flex items-center justify-between pt-6 border-t border-border/50">
                            <Button variant="ghost" className="p-0 h-auto group/btn flex items-center gap-2 font-semibold text-primary hover:bg-transparent">
                                View Project
                                <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                            </Button>

                            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <ExternalLink className="w-5 h-5 text-primary" />
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default PortfolioGrid;
