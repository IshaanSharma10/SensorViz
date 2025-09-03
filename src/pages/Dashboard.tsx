import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Cpu, Thermometer, Zap } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-orbitron font-bold text-foreground mb-2">
            SensorViz Dashboard
          </h1>
          <p className="text-muted-foreground">
            Real-time sensor data visualization and 3D model tracking
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="glass-panel px-4 py-2 rounded-lg">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-secondary rounded-full animate-glow-pulse" />
              <span className="text-sm font-orbitron text-secondary">LIVE</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Quick Stats */}
        <Card className="data-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-orbitron text-muted-foreground flex items-center gap-2">
              <Activity className="w-4 h-4 text-primary" />
              Active Sensors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">4</div>
            <p className="text-xs text-muted-foreground">3 streaming</p>
          </CardContent>
        </Card>

        <Card className="data-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-orbitron text-muted-foreground flex items-center gap-2">
              <Cpu className="w-4 h-4 text-secondary" />
              Data Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary">60 Hz</div>
            <p className="text-xs text-muted-foreground">Real-time</p>
          </CardContent>
        </Card>

        <Card className="data-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-orbitron text-muted-foreground flex items-center gap-2">
              <Thermometer className="w-4 h-4 text-warning" />
              System Temp
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">23.5°C</div>
            <p className="text-xs text-muted-foreground">Normal</p>
          </CardContent>
        </Card>

        <Card className="data-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-orbitron text-muted-foreground flex items-center gap-2">
              <Zap className="w-4 h-4 text-accent" />
              Latency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">12ms</div>
            <p className="text-xs text-muted-foreground">Excellent</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 3D Model Viewer Placeholder */}
        <div className="lg:col-span-2">
          <div className="relative bg-gradient-dark rounded-xl border border-white/10 overflow-hidden h-96">
            <div className="absolute top-4 left-4 z-10">
              <div className="glass-panel px-3 py-2 rounded-lg">
                <span className="text-xs font-orbitron text-primary">3D MODEL</span>
              </div>
            </div>
            
            <div className="absolute top-4 right-4 z-10 flex gap-2">
              <div className="glass-panel px-3 py-2 rounded-lg">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-secondary rounded-full animate-glow-pulse" />
                  <span className="text-xs text-secondary">LIVE</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center justify-center h-full">
              <div className="text-center space-y-4">
                <div className="w-20 h-20 mx-auto bg-primary/20 rounded-lg flex items-center justify-center">
                  <Activity className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-lg font-orbitron font-bold text-foreground mb-2">
                    3D Model Viewer
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Real-time 3D visualization will appear here
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Data Widgets Placeholder */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-orbitron font-semibold text-foreground">Sensor Data</h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-secondary rounded-full animate-glow-pulse" />
              <span className="text-xs text-secondary font-orbitron">STREAMING</span>
            </div>
          </div>
          
          <div className="grid gap-4">
            <Card className="data-card">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Zap className="w-4 h-4" />
                    </div>
                    <CardTitle className="text-sm font-orbitron text-muted-foreground">
                      ACCELEROMETER
                    </CardTitle>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-secondary animate-glow-pulse" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-foreground">2.4</span>
                  <span className="text-sm text-muted-foreground">m/s²</span>
                </div>
                <div className="text-xs text-secondary mt-1">LIVE</div>
              </CardContent>
            </Card>

            <Card className="data-card">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <Activity className="w-4 h-4" />
                    </div>
                    <CardTitle className="text-sm font-orbitron text-muted-foreground">
                      GYROSCOPE
                    </CardTitle>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-secondary animate-glow-pulse" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-foreground">15.7</span>
                  <span className="text-sm text-muted-foreground">°/s</span>
                </div>
                <div className="text-xs text-secondary mt-1">LIVE</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}