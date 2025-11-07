import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Shield, QrCode, Database, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <Shield className="w-4 h-4" />
              Blockchain-Powered Verification
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Stop Counterfeit Products
              <br />
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                With Blockchain Trust
              </span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Verify authentic products instantly using QR codes, smart contracts, and IPFS.
              Built for manufacturers and consumers who demand transparency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link to="/manufacturer">
                <Button size="lg" className="gap-2">
                  Manufacturer Dashboard
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/verify">
                <Button size="lg" variant="outline" className="gap-2">
                  <QrCode className="w-4 h-4" />
                  Verify Product
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground">Three simple steps to ensure product authenticity</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center space-y-4 shadow-card hover:shadow-glow transition-all duration-300">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-primary flex items-center justify-center">
                <Database className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Register on Blockchain</h3>
              <p className="text-muted-foreground">
                Manufacturers register products with unique IDs. Metadata stored on IPFS, hash recorded on blockchain.
              </p>
            </Card>

            <Card className="p-6 text-center space-y-4 shadow-card hover:shadow-glow transition-all duration-300">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-primary flex items-center justify-center">
                <QrCode className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Generate QR Code</h3>
              <p className="text-muted-foreground">
                Each product gets a unique QR code linked to its blockchain record. Print and attach to packaging.
              </p>
            </Card>

            <Card className="p-6 text-center space-y-4 shadow-card hover:shadow-glow transition-all duration-300">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-primary flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold">Instant Verification</h3>
              <p className="text-muted-foreground">
                Consumers scan QR codes to instantly verify authenticity via blockchain and view complete product history.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                100%
              </div>
              <p className="text-muted-foreground">Tamper-Proof Records</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                Instant
              </div>
              <p className="text-muted-foreground">Verification Time</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-2">
                Secure
              </div>
              <p className="text-muted-foreground">Blockchain Storage</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-4xl text-center">
          <Card className="p-12 shadow-glow bg-gradient-hero">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Protect Your Brand?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join the revolution in product authentication and supply chain transparency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/manufacturer">
                <Button size="lg" className="gap-2">
                  Start Registering Products
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Index;
