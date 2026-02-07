import { Sparkles, Truck, Shield } from 'lucide-react';

export default function Hero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                नवीनतम फैशन
                <span className="block text-primary">आपके लिए</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                15-45 वर्ष के लिए स्टाइलिश कपड़े। साड़ी, टी-शर्ट, शर्ट और बहुत कुछ।
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 rounded-lg bg-background px-4 py-2 shadow-sm">
                <Shield className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">100% ओरिजिनल</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-background px-4 py-2 shadow-sm">
                <Truck className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">तेज़ डिलीवरी</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-background px-4 py-2 shadow-sm">
                <Sparkles className="h-5 w-5 text-primary" />
                <span className="text-sm font-medium">बेस्ट क्वालिटी</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <img
              src="/assets/generated/hero-banner.dim_1200x400.jpg"
              alt="Fashion Collection"
              className="h-full w-full rounded-2xl object-cover shadow-2xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
