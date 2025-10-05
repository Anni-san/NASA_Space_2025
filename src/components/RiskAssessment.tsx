import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { 
  AlertTriangle, 
  Shield, 
  Users, 
  Building, 
  Waves, 
  Zap, 
  TrendingUp,
  Clock,
  Target
} from 'lucide-react';

interface RiskAssessmentProps {
  impactData: any;
}

const RiskAssessment: React.FC<RiskAssessmentProps> = ({ impactData }) => {
  const getRiskLevel = (casualties: number) => {
    if (casualties > 1000000) return { level: 'Catastrophic', color: 'bg-gradient-danger', progress: 100 };
    if (casualties > 100000) return { level: 'Severe', color: 'bg-danger-red', progress: 80 };
    if (casualties > 10000) return { level: 'High', color: 'bg-solar-orange', progress: 60 };
    if (casualties > 1000) return { level: 'Moderate', color: 'bg-cosmic-blue', progress: 40 };
    return { level: 'Low', color: 'bg-success-green', progress: 20 };
  };

  const riskAssessment = getRiskLevel(impactData.estimatedCasualties);

  const secondaryEffects = [
    {
      name: 'Seismic Activity',
      probability: Math.min(95, impactData.seismicMagnitude * 15),
      severity: impactData.seismicMagnitude > 6 ? 'High' : 'Moderate',
      icon: Zap,
      description: `Magnitude ${impactData.seismicMagnitude.toFixed(1)} earthquake expected`
    },
    {
      name: 'Thermal Effects',
      probability: 85,
      severity: impactData.thermalRadius > 50 ? 'High' : 'Moderate',
      icon: TrendingUp,
      description: `${impactData.thermalRadius} km thermal damage radius`
    },
    {
      name: 'Tsunami Risk',
      probability: impactData.surfaceType === 'ocean' ? 90 : 15,
      severity: impactData.surfaceType === 'ocean' ? 'Critical' : 'Low',
      icon: Waves,
      description: impactData.surfaceType === 'ocean' ? 'Coastal areas at extreme risk' : 'Minimal water displacement'
    },
    {
      name: 'Infrastructure Damage',
      probability: impactData.surfaceType === 'urban' ? 95 : 40,
      severity: impactData.surfaceType === 'urban' ? 'Critical' : 'Moderate',
      icon: Building,
      description: `${impactData.surfaceType} area impact affects infrastructure`
    }
  ];

  const mitigationStrategies = [
    {
      strategy: 'Kinetic Impactor Mission',
      feasibility: impactData.asteroid.diameter < 200 ? 85 : 65,
      timeRequired: '6-18 months',
      description: 'Deploy spacecraft to alter asteroid trajectory through collision',
      icon: Target
    },
    {
      strategy: 'Gravity Tractor',
      feasibility: 70,
      timeRequired: '2-5 years',
      description: 'Use spacecraft gravity to slowly modify orbital path',
      icon: Shield
    },
    {
      strategy: 'Nuclear Deflection',
      feasibility: impactData.asteroid.diameter > 300 ? 80 : 40,
      timeRequired: '1-3 years',
      description: 'Nuclear explosive to fragment or deflect asteroid',
      icon: Zap
    },
    {
      strategy: 'Evacuation Protocol',
      feasibility: 95,
      timeRequired: '1-6 months',
      description: 'Mass evacuation of predicted impact zones',
      icon: Users
    }
  ];

  return (
    <div className="space-y-6">
      {/* Overall Risk Alert */}
      <Alert className="border-danger-red bg-danger-red/10">
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Impact Risk Assessment: {riskAssessment.level}</AlertTitle>
        <AlertDescription>
          Based on current trajectory and impact parameters, this scenario poses a {riskAssessment.level.toLowerCase()} risk 
          with an estimated {impactData.estimatedCasualties.toLocaleString()} people in the immediate impact zone.
        </AlertDescription>
      </Alert>

      <Tabs defaultValue="effects" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-space-elevated">
          <TabsTrigger value="effects">Secondary Effects</TabsTrigger>
          <TabsTrigger value="mitigation">Mitigation Options</TabsTrigger>
          <TabsTrigger value="timeline">Response Timeline</TabsTrigger>
        </TabsList>

        <TabsContent value="effects" className="space-y-4">
          <Card className="bg-space-surface border-space-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-solar-orange" />
                Secondary Impact Effects
              </CardTitle>
              <CardDescription>
                Predicted cascading effects and environmental consequences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {secondaryEffects.map((effect, index) => {
                const IconComponent = effect.icon;
                const severityColor = 
                  effect.severity === 'Critical' ? 'text-danger-red' :
                  effect.severity === 'High' ? 'text-solar-orange' :
                  effect.severity === 'Moderate' ? 'text-cosmic-blue' : 'text-success-green';

                return (
                  <div key={index} className="p-4 rounded-lg bg-space-elevated border border-space-elevated">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <IconComponent className={`h-5 w-5 ${severityColor}`} />
                        <div>
                          <h4 className="font-semibold">{effect.name}</h4>
                          <p className="text-sm text-muted-foreground">{effect.description}</p>
                        </div>
                      </div>
                      <Badge className={severityColor === 'text-danger-red' ? 'bg-gradient-danger' : 'bg-space-elevated'}>
                        {effect.severity}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Probability</span>
                        <span>{effect.probability}%</span>
                      </div>
                      <Progress value={effect.probability} className="h-2" />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mitigation" className="space-y-4">
          <Card className="bg-space-surface border-space-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-cosmic-blue" />
                Mitigation Strategies
              </CardTitle>
              <CardDescription>
                Evaluated response options and deflection missions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {mitigationStrategies.map((strategy, index) => {
                const IconComponent = strategy.icon;
                const feasibilityColor = 
                  strategy.feasibility >= 80 ? 'text-success-green' :
                  strategy.feasibility >= 60 ? 'text-cosmic-blue' :
                  strategy.feasibility >= 40 ? 'text-solar-orange' : 'text-danger-red';

                return (
                  <div key={index} className="p-4 rounded-lg bg-space-elevated border border-space-elevated">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <IconComponent className={`h-5 w-5 ${feasibilityColor}`} />
                        <div>
                          <h4 className="font-semibold">{strategy.strategy}</h4>
                          <p className="text-sm text-muted-foreground">{strategy.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className="mb-1">
                          <Clock className="mr-1 h-3 w-3" />
                          {strategy.timeRequired}
                        </Badge>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Feasibility</span>
                        <span>{strategy.feasibility}%</span>
                      </div>
                      <Progress value={strategy.feasibility} className="h-2" />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="timeline" className="space-y-4">
          <Card className="bg-space-surface border-space-elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-cosmic-purple" />
                Response Timeline
              </CardTitle>
              <CardDescription>
                Critical action phases and decision windows
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {[
                  { phase: 'Immediate (0-30 days)', actions: 'Trajectory refinement, international coordination, mission planning' },
                  { phase: 'Short-term (1-6 months)', actions: 'Deploy reconnaissance missions, begin deflection preparations' },
                  { phase: 'Medium-term (6-18 months)', actions: 'Execute deflection mission, monitor trajectory changes' },
                  { phase: 'Long-term (18+ months)', actions: 'Evacuation protocols, disaster preparedness, backup missions' }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 w-4 h-4 rounded-full bg-gradient-cosmic mt-1"></div>
                    <div>
                      <h4 className="font-semibold text-cosmic-blue">{item.phase}</h4>
                      <p className="text-sm text-muted-foreground">{item.actions}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default RiskAssessment;