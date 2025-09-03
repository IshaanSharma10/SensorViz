import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Activity, Play, Pause, RotateCcw } from "lucide-react";

export default function LiveView() {
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [showGrid, setShowGrid] = useState(true);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-orbitron font-bold text-foreground mb-2">
            Live View
          </h1>
          <p className="text-muted-foreground">
            Real-time 3D visualization with full model controls
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setIsPlaying(!isPlaying)}
            className="glass-panel border-primary/20 hover:bg-primary/10"
          >
            {isPlaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
            {isPlaying ? 'Pause' : 'Play'}
          </Button>
          
          <Button 
            variant="outline" 
            size="sm"
            className="glass-panel border-secondary/20 hover:bg-secondary/10"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset View
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main 3D Viewer Placeholder */}
        <div className="lg:col-span-3">
          <div className="relative bg-gradient-dark rounded-xl border border-white/10 overflow-hidden h-[70vh]">
            <div className="absolute top-4 left-4 z-10">
              <div className="glass-panel px-3 py-2 rounded-lg">
                <span className="text-xs font-orbitron text-primary">3D MODEL</span>
              </div>
            </div>
            
            <div className="absolute top-4 right-4 z-10 flex gap-2">
              {showSkeleton && (
                <div className="glass-panel px-3 py-2 rounded-lg">
                  <span className="text-xs text-secondary">SKELETON ON</span>
                </div>
              )}
              <div className="glass-panel px-3 py-2 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full animate-glow-pulse" />
                  <span className="text-xs text-secondary">LIVE</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-center h-full">
              <div className="text-center space-y-6">
                <div className="w-24 h-24 mx-auto bg-primary/20 rounded-lg flex items-center justify-center">
                  <Activity className="w-12 h-12 text-primary animate-glow-pulse" />
                </div>
                <div>
                  <h3 className="text-xl font-orbitron font-bold text-foreground mb-2">
                    Enhanced 3D Model Viewer
                  </h3>
                  <p className="text-muted-foreground">
                    Real-time 3D visualization with full model controls
                  </p>
                  <p className="text-sm text-primary mt-2">
                    Three.js integration ready for GLTF/GLB models
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Controls Panel */}
        <div className="space-y-6">
          <Card className="data-card">
            <CardHeader>
              <CardTitle className="text-lg font-orbitron text-foreground">
                Display Controls
              </CardTitle>
              <CardDescription>
                Configure visualization options
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="skeleton" className="text-sm font-medium">
                  Show Skeleton
                </Label>
                <Switch
                  id="skeleton"
                  checked={showSkeleton}
                  onCheckedChange={setShowSkeleton}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label htmlFor="grid" className="text-sm font-medium">
                  Show Grid
                </Label>
                <Switch
                  id="grid"
                  checked={showGrid}
                  onCheckedChange={setShowGrid}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <Label className="text-sm font-medium">
                  Auto Rotate
                </Label>
                <Switch checked={isPlaying} onCheckedChange={setIsPlaying} />
              </div>
            </CardContent>
          </Card>

          <Card className="data-card">
            <CardHeader>
              <CardTitle className="text-lg font-orbitron text-foreground">
                Recording
              </CardTitle>
              <CardDescription>
                Capture and export data
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full glass-panel border-secondary/20 hover:bg-secondary/10"
              >
                Start Recording
              </Button>
              <Button 
                variant="outline" 
                className="w-full glass-panel border-accent/20 hover:bg-accent/10"
              >
                Export Data
              </Button>
            </CardContent>
          </Card>

          <Card className="data-card">
            <CardHeader>
              <CardTitle className="text-lg font-orbitron text-foreground">
                Performance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">FPS</span>
                <span className="text-sm font-medium text-secondary">60</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Latency</span>
                <span className="text-sm font-medium text-primary">12ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Quality</span>
                <span className="text-sm font-medium text-accent">High</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}