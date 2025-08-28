import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function ShippingPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8 text-center">
        Shipping & Returns
      </h1>
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Our Policies</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-muted-foreground">
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Shipping Information</h2>
            <p>
              We offer standard and express shipping options. Standard shipping typically takes 5-7 business days, while express shipping takes 2-3 business days. Shipping costs are calculated at checkout based on your location and the weight of your order.
            </p>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-foreground mb-2">Return Policy</h2>
            <p>
              We want you to be completely satisfied with your purchase. If you are not, you may return the item within 30 days of receipt. Items must be in new, unused condition, with all original packaging. To initiate a return, please contact our customer service team.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
