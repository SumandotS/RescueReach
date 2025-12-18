import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Siren, Users, Shield, ArrowRight, HelpCircle, Radio } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Siren className="h-5 w-5 text-red-600" />
              <span className="text-lg font-semibold text-red-600">RescueReach</span>
            </div>
            <Button variant="ghost" size="sm" className="text-gray-600" data-testid="button-help">
              <HelpCircle className="h-4 w-4 mr-1" />
              Help
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        {/* Live Status Badge */}
        <div className="flex items-center space-x-2 bg-red-50 border border-red-200 rounded-full px-4 py-2 mb-8">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
          <span className="text-sm font-medium text-red-700">Live Emergency Response System</span>
        </div>

        {/* Hero Text */}
        <div className="text-center max-w-2xl mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
            Immediate Help,
          </h1>
          <h2 className="text-4xl md:text-5xl font-bold text-red-500 mb-6">
            When Seconds Count.
          </h2>
          <p className="text-gray-600 text-lg">
            RescueReach connects you directly to emergency responders and nearby volunteers. 
            Share your live location and get help instantly.
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl w-full">
          {/* User Card */}
          <Card className="border-2 hover:border-gray-300 transition-colors">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">I need Assistance</h3>
              <p className="text-gray-500 mb-6">
                Report an emergency, share location, and notify family.
              </p>
              <Link href="/emergency">
                <Button className="w-full bg-blue-600 hover:bg-blue-700" data-testid="button-continue-user">
                  Continue as User
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Personnel Card */}
          <Card className="border-2 hover:border-gray-300 transition-colors">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-gray-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Emergency Personnel</h3>
              <p className="text-gray-500 mb-6">
                Monitor incidents, dispatch units, and manage response.
              </p>
              <Link href="/dashboard">
                <Button variant="outline" className="w-full" data-testid="button-dashboard-access">
                  Dashboard Access
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <Radio className="h-4 w-4 text-green-500" />
          <span className="text-sm text-gray-600">System Operational</span>
        </div>
        <p className="text-sm text-gray-400">
          © 2025 RescueReach Systems.
        </p>
      </footer>
    </div>
  );
}
