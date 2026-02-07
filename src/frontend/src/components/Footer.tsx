import { Heart } from 'lucide-react';
import { SiFacebook, SiInstagram, SiX } from 'react-icons/si';

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <img 
                src="/assets/generated/samadhan-logo-transparent.dim_200x200.png" 
                alt="Samadhan Garments" 
                className="h-8 w-8"
              />
              <h3 className="font-bold">समाधान गारमेंट्स</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              15-45 वर्ष के लिए स्टाइलिश और आधुनिक फैशन
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">श्रेणियाँ</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>पुरुष कपड़े</li>
              <li>महिला कपड़े</li>
              <li>यूनिसेक्स कपड़े</li>
              <li>साड़ी कलेक्शन</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">ग्राहक सेवा</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>संपर्क करें</li>
              <li>शिपिंग जानकारी</li>
              <li>रिटर्न पॉलिसी</li>
              <li>FAQ</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold">हमें फॉलो करें</h4>
            <div className="flex gap-3">
              <a href="#" className="rounded-full bg-primary/10 p-2 transition-colors hover:bg-primary/20">
                <SiFacebook className="h-5 w-5" />
              </a>
              <a href="#" className="rounded-full bg-primary/10 p-2 transition-colors hover:bg-primary/20">
                <SiInstagram className="h-5 w-5" />
              </a>
              <a href="#" className="rounded-full bg-primary/10 p-2 transition-colors hover:bg-primary/20">
                <SiX className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center gap-1">
            © 2025. Built with <Heart className="h-4 w-4 fill-red-500 text-red-500" /> using{' '}
            <a href="https://caffeine.ai" target="_blank" rel="noopener noreferrer" className="font-medium hover:text-primary">
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
