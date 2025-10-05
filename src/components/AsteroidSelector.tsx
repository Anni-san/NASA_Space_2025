import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Zap, AlertTriangle, Info, Target } from 'lucide-react';

interface Asteroid {
  id: string;
  name: string;
  diameter: number;
  velocity: number;
  composition: string;
  discoveryDate: string;
  threatLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  estimatedImpactEnergy: string;
}

interface AsteroidSelectorProps {
  onAsteroidSelect: (asteroid: Asteroid) => void;
  selectedAsteroid: Asteroid | null;
}

const AsteroidSelector: React.FC<AsteroidSelectorProps> = ({ onAsteroidSelect, selectedAsteroid }) => {
  const asteroids: Asteroid[] = [
    {
      id: "impactor-2025",
      name: "Impactor-2025",
      diameter: 340,
      velocity: 25.8,
      composition: "Carbonaceous Chondrite",
      discoveryDate: "2024-11-15",
      threatLevel: "Critical",
      estimatedImpactEnergy: "65 Megatons TNT"
    },
    {
      id: "neo-2024-bx",
      name: "2024 BX47",
      diameter: 180,
      velocity: 18.3,
      composition: "Stony Iron",
      discoveryDate: "2024-08-22",
      threatLevel: "High",
      estimatedImpactEnergy: "18 Megatons TNT"
    },
    {
      id: "apophis-like",
      name: "Apophis-Analog",
      diameter: 370,
      velocity: 30.7,
      composition: "Silicate Rock",
      discoveryDate: "2024-06-10",
      threatLevel: "Critical", 
      estimatedImpactEnergy: "110 Megatons TNT"
    },
    {
      id: "swift-tuttle-fragment",
      name: "Swift-Tuttle Fragment",
      diameter: 85,
      velocity: 42.1,
      composition: "Ice & Rock",
      discoveryDate: "2024-12-01",
      threatLevel: "Moderate",
      estimatedImpactEnergy: "3.2 Megatons TNT"
    }
  ];

  const getThreatColor = (level: string) => {
    switch (level) {
      case 'Critical': return 'bg-gradient-danger';
      case 'High': return 'bg-solar-orange';
      case 'Moderate': return 'bg-cosmic-blue';
      case 'Low': return 'bg-success-green';
      default: return 'bg-muted';
    }
  };

  const getThreatIcon = (level: string) => {
    switch (level) {
      case 'Critical': return AlertTriangle;
      case 'High': return Target;
      case 'Moderate': return Info;
      case 'Low': return Zap;
      default: return Info;
    }
  };

  return (
    <Card className="bg-space-surface border-space-elevated">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5 text-cosmic-blue" />
          Asteroid Database
        </CardTitle>
        <CardDescription>
          Select a near-Earth object to simulate potential impact scenarios
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {asteroids.map((asteroid) => {
          const ThreatIcon = getThreatIcon(asteroid.threatLevel);
          const isSelected = selectedAsteroid?.id === asteroid.id;
          
          return (
            <div 
              key={asteroid.id}
              className={`p-4 rounded-lg border transition-all duration-300 cursor-pointer ${
                isSelected 
                  ? 'border-cosmic-blue bg-cosmic-blue/10 shadow-glow-cosmic' 
                  : 'border-space-elevated hover:border-cosmic-blue/50 hover:bg-space-elevated/50'
              }`}
              onClick={() => onAsteroidSelect(asteroid)}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-cosmic flex items-center justify-center">
                    <ThreatIcon className="h-5 w-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{asteroid.name}</h3>
                    <p className="text-sm text-muted-foreground">Discovered: {asteroid.discoveryDate}</p>
                  </div>
                </div>
                <Badge className={`${getThreatColor(asteroid.threatLevel)} text-white font-medium`}>
                  {asteroid.threatLevel} Risk
                </Badge>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Diameter</p>
                  <p className="font-semibold">{asteroid.diameter}m</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Velocity</p>
                  <p className="font-semibold">{asteroid.velocity} km/s</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Composition</p>
                  <p className="font-semibold">{asteroid.composition}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Impact Energy</p>
                  <p className="font-semibold">{asteroid.estimatedImpactEnergy}</p>
                </div>
              </div>

              <Separator className="my-3" />
              
              <div className="flex justify-between items-center">
                <p className="text-xs text-muted-foreground">
                  NASA JPL Small-Body Database • ID: {asteroid.id}
                </p>
                <Button 
                  size="sm" 
                  variant={isSelected ? "default" : "outline"}
                  className={isSelected ? "bg-gradient-cosmic" : "border-cosmic-blue text-cosmic-blue hover:bg-cosmic-blue/10"}
                >
                  {isSelected ? "Selected" : "Select"}
                </Button>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};

export default AsteroidSelector;