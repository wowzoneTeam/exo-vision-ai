'use client';

import { useState, useMemo, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { predict, PredictionFeatures, PredictionResponse } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import { Loader2, RefreshCw } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

export default function ClassifyPage() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [Recharts, setRecharts] = useState<any>(null);

  const initialFeatures: PredictionFeatures = {
    orbital_period: 10.5,
    planet_radius: 1.2,
    planet_mass: 1.0,
    star_radius: 0.9,
    star_mass: 0.95,
    star_teff: 5600,
    eq_temp: 800,
    transit_depth: 0.0025,
    transit_duration: 2.1,
    impact_param: 0.3,
  };

  const [features, setFeatures] = useState<PredictionFeatures>(initialFeatures);

  // ✅ تعريف الـ Tooltips (اللي كان مفقود)
  const fieldTooltips: Partial<Record<keyof PredictionFeatures, string>> = {
    orbital_period: 'Time for one complete orbit (days)',
    planet_radius: 'Radius of the planet (Earth radii)',
    planet_mass: 'Mass of the planet (Earth masses)',
    star_radius: 'Radius of the star (Solar radii)',
    star_mass: 'Mass of the star (Solar masses)',
    star_teff: 'Effective temperature of the star (Kelvin)',
    eq_temp: 'Equilibrium temperature of the planet (Kelvin)',
    transit_depth: 'Fractional brightness drop during transit',
    transit_duration: 'Duration of transit (hours)',
    impact_param: 'Transit impact parameter (0–1)',
  };

  // Load Recharts client-side only
  useEffect(() => {
    import('recharts')
      .then((module) => setRecharts(module))
      .catch((error) => {
        console.error('Failed to load Recharts:', error);
        toast({
          title: 'Chart Loading Error',
          description: 'Unable to load visualization components.',
          variant: 'destructive',
        });
      });
  }, [toast]);

  const getStep = (field: keyof PredictionFeatures): string => {
    switch (field) {
      case 'orbital_period':
      case 'planet_radius':
      case 'planet_mass':
      case 'star_radius':
      case 'star_mass':
        return '0.01';
      case 'star_teff':
      case 'eq_temp':
        return '1';
      case 'transit_depth':
        return '0.0001';
      case 'transit_duration':
        return '0.1';
      case 'impact_param':
        return '0.01';
      default:
        return '0.01';
    }
  };

  const getProbabilityColor = (value: number) => {
    if (value > 0.8) return '#22C55E';
    if (value > 0.5) return '#EAB308';
    return '#EF4444';
  };

  const fieldGroups = {
    planet: ['planet_radius', 'planet_mass'],
    star: ['star_radius', 'star_mass', 'star_teff'],
    orbital: ['orbital_period', 'eq_temp', 'transit_depth', 'transit_duration', 'impact_param'],
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      if (features.orbital_period <= 0) throw new Error('Orbital period must be positive');
      if (features.star_radius <= 0) throw new Error('Star radius must be positive');

      const enrichedFeatures = {
        ...features,
        transit_depth_calc: (features.planet_radius / features.star_radius) ** 2,
        orbital_speed: 1 / features.orbital_period,
      };

      const response = await predict(enrichedFeatures);
      setResult(response);
      toast({
        title: 'Classification Complete',
        description: `Prediction: ${response.label}`,
      });
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: keyof PredictionFeatures, value: string) => {
    const numValue = parseFloat(value);
    if (!isNaN(numValue) || value === '') {
      setFeatures((prev) => ({ ...prev, [field]: value === '' ? 0 : numValue }));
    }
  };

  const handleReset = () => {
    setFeatures(initialFeatures);
    setResult(null);
  };

  // ✅ Probabilities fix
  const probData = useMemo(() => {
    if (!result?.probabilities) return [];
    const entries = Array.isArray(result.probabilities)
      ? result.probabilities.map((p: any) => [p.name, p.value])
      : Object.entries(result.probabilities);
    return entries.map(([label, value]) => ({
      label,
      value: (value ?? 0) * 100,
      color: getProbabilityColor(value ?? 0),
    }));
  }, [result]);

  const {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip: RechartsTooltip,
    Legend,
    Cell,
  } = Recharts || {};

  const renderChart = () => {
    if (!Recharts || probData.length === 0) {
      return (
        <div className="h-80 flex items-center justify-center">
          <Skeleton className="h-64 w-full" />
        </div>
      );
    }

    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={probData}>
          <XAxis dataKey="label" />
          <YAxis domain={[0, 100]} />
          <RechartsTooltip formatter={(value) => [`${value}%`, 'Probability']} />
          <Legend />
          <Bar dataKey="value">
            {probData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    );
  };

  return (
    <TooltipProvider>
      <div className="container mx-auto px-4 py-16 min-h-screen bg-gradient-to-br from-background to-muted/20">
        <div className="max-w-5xl mx-auto space-y-12">
          {/* Title */}
          <div className="text-center space-y-4">
            <h1 className="text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
              {t.classify.title || 'Exoplanet Classifier'}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.classify.subtitle || 'Classify exoplanets using advanced machine learning models.'}
            </p>
          </div>

          {/* Form */}
          <Card className="p-8 shadow-2xl border border-border/50 rounded-2xl overflow-hidden">
            <CardHeader className="pb-6">
              <CardTitle className="text-2xl font-semibold">
                {t.classify.formTitle || 'Input Parameters'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-8">
                {Object.entries(fieldGroups).map(([group, fields]) => (
                  <div key={group} className="space-y-4">
                    <h3 className="text-lg font-medium capitalize text-primary/80">{`${group} Properties`}</h3>
                    <Separator />
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {fields.map((field) => (
                        <div key={field} className="space-y-2">
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Label htmlFor={field} className="flex items-center gap-1 cursor-help">
                                {t.classify.form[field as keyof PredictionFeatures] ||
                                  field.replace(/_/g, ' ').toUpperCase()}
                                <span className="text-xs text-muted-foreground">(?)</span>
                              </Label>
                            </TooltipTrigger>
                            <TooltipContent side="top" className="max-w-xs">
                              <p>{fieldTooltips[field as keyof PredictionFeatures]}</p>
                            </TooltipContent>
                          </Tooltip>
                          <Input
                            id={field}
                            type="number"
                            step={getStep(field as keyof PredictionFeatures)}
                            value={features[field]?.toString() || ''}
                            onChange={(e) =>
                              handleChange(field as keyof PredictionFeatures, e.target.value)
                            }
                            required={!['planet_mass', 'transit_depth', 'transit_duration', 'impact_param'].includes(field)}
                            className="transition-all focus:ring-2 focus:ring-primary/50"
                            placeholder={field.includes('temp') ? 'e.g., 5600' : 'e.g., 1.2'}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button type="submit" disabled={loading} className="flex-1">
                    {loading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      t.classify.submit || 'Classify'
                    )}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleReset}
                    disabled={loading}
                    className="flex-1"
                  >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Reset
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Results */}
          {result && (
            <Card className="p-8 space-y-8 shadow-2xl border border-border/50 rounded-2xl overflow-hidden">
              <CardHeader>
                <CardTitle className="text-2xl font-semibold">{t.classify.results || 'Results'}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{t.classify.label || 'Predicted Class'}</p>
                    <p className="text-3xl font-bold text-primary">{result.label}</p>
                  </div>
                  {result.probabilities && (
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      Confidence:{' '}
                      {(
                        (result.confidence ??
                          Math.max(...Object.values(result.probabilities))) *
                        100
                      ).toFixed(1)}
                      %
                    </Badge>
                  )}
                </div>

                <Separator />

                <div>
                  <p className="text-sm text-muted-foreground mb-4 font-medium">
                    {t.classify.probabilities || 'Class Probabilities'}
                  </p>
                  <div className="h-80 rounded-lg border p-4 bg-card/50 overflow-hidden">
                    {renderChart()}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </TooltipProvider>
  );
}
