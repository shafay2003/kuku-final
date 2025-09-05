import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TermsOfServicePage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl mb-8 text-center">
        Terms of Service
      </h1>
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle>Agreement to Terms</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>
            By using our website, you agree to be bound by these Terms of Service. Please read them carefully.
          </p>
          <h2 className="text-xl font-semibold text-foreground pt-4">Use of Our Service</h2>
          <p>
            You may use our Service only for lawful purposes and in accordance with these Terms. You agree not to use the Service in any way that violates any applicable federal, state, local, or international law or regulation.
          </p>
          <h2 className="text-xl font-semibold text-foreground pt-4">Intellectual Property</h2>
          <p>
            The Service and its original content, features, and functionality are and will remain the exclusive property of KUKU ESTORE and its licensors.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
