import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Zap, Globe, BarChart3, AlertTriangle, Target, Shield } from 'lucide-react';
import spaceHeroBg from '@/assets/space-hero-bg.jpg';
import AsteroidSelector from '@/components/AsteroidSelector';
import ImpactSimulator from '@/components/ImpactSimulator';
import GlobalMap from '@/components/GlobalMap';
import RiskAssessment from '@/components/RiskAssessment';

const Index = () => {
  const [selectedAsteroid, setSelectedAsteroid] = useState(null);
  const [simulationActive, setSimulationActive] = useState(false);
  const [impactData, setImpactData] = useState(null);

  const features = [
    {
      icon: Globe,
      title: "Interactive Globe",
      description: "Visualize asteroid trajectories and impact zones on a 3D Earth model"
    },
    {
      icon: BarChart3,
      title: "Real-time Analysis",
      description: "Process asteroid size, speed, and angle data for accurate predictions"
    },
    {
      icon: Target,
      title: "Impact Modeling",
      description: "Simulate blast radius, damage assessment, and secondary effects"
    },
    {
      icon: Shield,
      title: "Mitigation Strategies",
      description: "Explore deflection missions and evacuation planning scenarios"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-space">
      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center text-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${spaceHeroBg})` }}
      >
        <div className="absolute inset-0 bg-space-deep/60"></div>
        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <Badge className="mb-6 bg-gradient-cosmic text-primary-foreground px-4 py-2">
            2025 NASA Space Apps Challenge
          </Badge>
          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-cosmic bg-clip-text text-transparent">
            Meteor Madness
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl">
            Advanced Asteroid Impact Simulation & Risk Assessment Platform
          </p>
          <p className="text-lg text-foreground/80 mb-12 max-w-3xl mx-auto">
            Harness NASA datasets and cutting-edge visualization to model asteroid threats, 
            predict consequences, and develop life-saving mitigation strategies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gradient-cosmic hover:shadow-glow-cosmic px-8 py-4 text-lg"
              onClick={() => document.getElementById('simulation')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Zap className="mr-2 h-5 w-5" />
              Start Simulation
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-cosmic-blue text-cosmic-blue hover:bg-cosmic-blue/10 px-8 py-4 text-lg"
            >
              <AlertTriangle className="mr-2 h-5 w-5" />
              View Threat Assessment
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Platform Capabilities</h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive tools for asteroid threat analysis and response planning
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <Card key={index} className="bg-space-surface border-space-elevated hover:shadow-space transition-all duration-300 hover:scale-105">
                  <CardHeader className="text-center">
                    <div className="w-12 h-12 rounded-full bg-gradient-cosmic flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Simulation Interface */}
      <section id="simulation" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Impact Simulation Center</h2>
            <p className="text-xl text-muted-foreground">
              Select an asteroid and model potential impact scenarios
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <AsteroidSelector 
                onAsteroidSelect={setSelectedAsteroid}
                selectedAsteroid={selectedAsteroid}
              />
              <ImpactSimulator 
                asteroid={selectedAsteroid}
                onSimulationStart={() => setSimulationActive(true)}
                onSimulationComplete={(data) => {
                  setImpactData(data);
                  setSimulationActive(false);
                }}
                isActive={simulationActive}
              />
            </div>
            <div>
              <GlobalMap 
                asteroid={selectedAsteroid}
                impactData={impactData}
                isSimulating={simulationActive}
              />
            </div>
          </div>

          {impactData && (
            <div className="mt-12">
              <RiskAssessment impactData={impactData} />
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-space-surface border-t border-space-elevated py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-6">
            <h3 className="text-2xl font-bold mb-2">Meteor Madness</h3>
            <p className="text-muted-foreground">
              Empowering informed decisions for planetary defense
            </p>
          </div>
          <div className="flex justify-center space-x-8 text-sm text-muted-foreground">
            <span>NASA Space Apps Challenge 2025</span>
            <span>•</span>
            <span>Powered by NASA & USGS Data</span>
            <span>•</span>
            <span>Built for Planetary Defense</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;