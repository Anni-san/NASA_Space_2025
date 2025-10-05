import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Play, Pause, RotateCcw, Settings, MapPin, Zap } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ImpactSimulatorProps {
  asteroid: any;
  onSimulationStart: () => void;
  onSimulationComplete: (data: any) => void;
  isActive: boolean;
}

const ImpactSimulator: React.FC<ImpactSimulatorProps> = ({ 
  asteroid, 
  onSimulationStart, 
  onSimulationComplete, 
  isActive 
}) => {
  const [targetLat, setTargetLat] = useState(40.7128);
  const [targetLng, setTargetLng] = useState(-74.0060);
  const [impactAngle, setImpactAngle] = useState([45]);
  const [impactVelocity, setImpactVelocity] = useState([25]);
  const [surfaceType, setSurfaceType] = useState('urban');
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  const surfaceTypes = [
    { value: 'urban', label: 'Urban Area', multiplier: 1.5 },
    { value: 'ocean', label: 'Ocean', multiplier: 0.8 },
    { value: 'rural', label: 'Rural Land', multiplier: 1.0 },
    { value: 'desert', label: 'Desert', multiplier: 0.7 },
    { value: 'forest', label: 'Forest', multiplier: 1.2 },
    { value: 'coastal', label: 'Coastal', multiplier: 1.3 }
  ];

  useEffect(() => {
    if (asteroid) {
      setImpactVelocity([asteroid.velocity || 25]);
    }
  }, [asteroid]);

  useEffect(() => {
    if (isActive) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              generateImpactData();
            }, 500);
            return 100;
          }
          return prev + 2;
        });
      }, 100);

      return () => clearInterval(interval);
    } else {
      setProgress(0);
    }
  }, [isActive]);

  const generateImpactData = () => {
    if (!asteroid) return;

    const diameter = asteroid.diameter;
    const velocity = impactVelocity[0];
    const angle = impactAngle[0];
    const surface = surfaceTypes.find(s => s.value === surfaceType);
    
    // Simplified impact calculations for demo
    const kineticEnergy = 0.5 * Math.pow(diameter / 10, 3) * Math.pow(velocity, 2);
    const craterDiameter = Math.pow(kineticEnergy, 0.25) * 2;
    const blastRadius = craterDiameter * 5;
    const thermalRadius = craterDiameter * 3;
    
    // Population impact estimation (simplified)
    const populationDensity = surfaceType === 'urban' ? 10000 : surfaceType === 'rural' ? 100 : 50;
    const affectedArea = Math.PI * Math.pow(blastRadius, 2);
    const estimatedCasualties = Math.round(affectedArea * populationDensity * 0.1);

    const impactData = {
      location: { lat: targetLat, lng: targetLng },
      craterDiameter: Math.round(craterDiameter),
      blastRadius: Math.round(blastRadius),
      thermalRadius: Math.round(thermalRadius),
      kineticEnergy: Math.round(kineticEnergy),
      estimatedCasualties,
      seismicMagnitude: Math.min(9.0, 4.0 + Math.log10(kineticEnergy)),
      surfaceType,
      impactAngle: angle,
      velocity,
      asteroid
    };

    onSimulationComplete(impactData);
    
    toast({
      title: "Simulation Complete",
      description: `Impact analysis generated for ${asteroid.name}`,
    });
  };

  const startSimulation = () => {
    if (!asteroid) {
      toast({
        title: "No Asteroid Selected",
        description: "Please select an asteroid from the database first.",
        variant: "destructive"
      });
      return;
    }

    onSimulationStart();
    toast({
      title: "Simulation Started", 
      description: `Calculating impact scenario for ${asteroid.name}`,
    });
  };

  const resetSimulation = () => {
    setProgress(0);
    setTargetLat(40.7128);
    setTargetLng(-74.0060);
    setImpactAngle([45]);
    if (asteroid) {
      setImpactVelocity([asteroid.velocity || 25]);
    }
    setSurfaceType('urban');
  };

  return (
    <Card className="bg-space-surface border-space-elevated">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Zap className="h-5 w-5 text-solar-orange" />
          Impact Simulator
        </CardTitle>
        <CardDescription>
          Configure parameters and run collision scenarios
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {asteroid && (
          <div className="p-3 rounded-lg bg-space-elevated border border-cosmic-blue/30">
            <div className="flex items-center gap-2 mb-2">
              <Badge className="bg-gradient-cosmic text-primary-foreground">
                {asteroid.name}
              </Badge>
              <span className="text-sm text-muted-foreground">
                {asteroid.diameter}m • {asteroid.composition}
              </span>
            </div>
          </div>
        )}

        {/* Target Location */}
        <div className="space-y-3">
          <Label className="flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            Impact Location
          </Label>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="lat" className="text-xs text-muted-foreground">Latitude</Label>
              <Input
                id="lat"
                type="number"
                value={targetLat}
                onChange={(e) => setTargetLat(parseFloat(e.target.value))}
                step="0.0001"
                className="bg-space-elevated border-space-elevated"
              />
            </div>
            <div>
              <Label htmlFor="lng" className="text-xs text-muted-foreground">Longitude</Label>
              <Input
                id="lng"
                type="number" 
                value={targetLng}
                onChange={(e) => setTargetLng(parseFloat(e.target.value))}
                step="0.0001"
                className="bg-space-elevated border-space-elevated"
              />
            </div>
          </div>
        </div>

        {/* Surface Type */}
        <div className="space-y-3">
          <Label>Surface Type</Label>
          <Select value={surfaceType} onValueChange={setSurfaceType}>
            <SelectTrigger className="bg-space-elevated border-space-elevated">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {surfaceTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Impact Parameters */}
        <div className="space-y-4">
          <div className="space-y-3">
            <Label>Impact Angle: {impactAngle[0]}°</Label>
            <Slider
              value={impactAngle}
              onValueChange={setImpactAngle}
              min={15}
              max={90}
              step={5}
              className="w-full"
            />
          </div>

          <div className="space-y-3">
            <Label>Impact Velocity: {impactVelocity[0]} km/s</Label>
            <Slider
              value={impactVelocity}
              onValueChange={setImpactVelocity}
              min={10}
              max={50}
              step={0.5}
              className="w-full"
            />
          </div>
        </div>

        {/* Simulation Controls */}
        <div className="space-y-4">
          {isActive && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Simulation Progress</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="w-full" />
            </div>
          )}

          <div className="flex gap-3">
            <Button 
              onClick={startSimulation}
              disabled={isActive || !asteroid}
              className="bg-gradient-cosmic hover:shadow-glow-cosmic flex-1"
            >
              <Play className="mr-2 h-4 w-4" />
              {isActive ? 'Simulating...' : 'Run Simulation'}
            </Button>
            
            <Button 
              variant="outline" 
              onClick={resetSimulation}
              disabled={isActive}
              className="border-cosmic-blue text-cosmic-blue hover:bg-cosmic-blue/10"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {!asteroid && (
          <div className="text-center p-6 text-muted-foreground">
            <Settings className="h-12 w-12 mx-auto mb-3 opacity-50" />
            <p>Select an asteroid to begin simulation</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ImpactSimulator;