import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8 text-center">
        About KUKU ESTORE
      </h1>
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-center">Our Story</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-lg text-muted-foreground">
          <div className="aspect-video relative overflow-hidden rounded-lg">
            <Image 
              src="https://picsum.photos/1200/600?random=1" 
              alt="Our Team" 
              fill
              className="object-cover"
              data-ai-hint="team photo"
            />
          </div>
          <div className="bg-background rounded-lg p-4 border mb-4">
            <h2 className="text-xl font-semibold mb-2">Company Information</h2>
            <p><strong>Company Name:</strong> KUKU ESTORE LLC</p>
            <p><strong>Owner:</strong> BABAR HAYAT AWAN (SOLE MBR)</p>
            <p><strong>Address:</strong> 5900 BALCONES DRIVE STE 21053, AUSTIN, TX 78731</p>
            <p><strong>Phone:</strong> +1 737-304-4910</p>
          </div>
          <p>
            Welcome to KUKU ESTORE, your number one source for all things. We're dedicated to giving you the very best of products, with a focus on dependability, customer service and uniqueness.
          </p>
          <p>
            Founded in 2024, KUKU ESTORE has come a long way from its beginnings. When we first started out, our passion for providing the best equipment for our fellow enthusiasts drove us to do intense research, and gave us the impetus to turn hard work and inspiration into to a booming online store. We now serve customers all over the world, and are thrilled to be a part of the quirky, eco-friendly, fair trade wing of the industry.
          </p>
          <p>
            We hope you enjoy our products as much as we enjoy offering them to you. If you have any questions or comments, please don't hesitate to contact us.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
