import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area } from "recharts";
import { Calendar, Download, Filter, TrendingUp } from "lucide-react";

// Generate mock historical data
const generateHistoricalData = (days: number = 7) => {
  return Array.from({ length: days * 24 }, (_, i) => ({
    time: new Date(Date.now() - (days * 24 - i) * 3600000).toISOString(),
    accelerometer: Math.sin(i * 0.1) * 30 + 50 + Math.random() * 10,
    gyroscope: Math.cos(i * 0.15) * 25 + 40 + Math.random() * 8,
    temperature: 22 + Math.sin(i * 0.05) * 3 + Math.random() * 2,
    quaternion: Math.sin(i * 0.2) * 0.5 + 0.5 + Math.random() * 0.1,
  }));
};

const historicalData = generateHistoricalData();

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-orbitron font-bold text-foreground mb-2">
            Analytics
          </h1>
          <p className="text-muted-foreground">
            Historical sensor data analysis and insights
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <Select defaultValue="7d">
            <SelectTrigger className="w-32 glass-panel border-primary/20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24h</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          
          <Button 
            variant="outline" 
            size="sm"
            className="glass-panel border-secondary/20 hover:bg-secondary/10"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Custom Range
          </Button>
          
          <Button 
            variant="outline" 
            size="sm"
            className="glass-panel border-accent/20 hover:bg-accent/10"
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="data-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-orbitron text-muted-foreground">
              Avg Acceleration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary">2.4 m/s²</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-secondary" />
              <span className="text-xs text-secondary">+12.5%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="data-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-orbitron text-muted-foreground">
              Peak Rotation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">45.2 °/s</div>
            <div className="flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3 text-primary" />
              <span className="text-xs text-primary">+8.3%</span>
            </div>
          </CardContent>
        </Card>

        <Card className="data-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-orbitron text-muted-foreground">
              Temp Variance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-warning">±2.1°C</div>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-xs text-muted-foreground">Stable</span>
            </div>
          </CardContent>
        </Card>

        <Card className="data-card">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-orbitron text-muted-foreground">
              Data Points
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">1.2M</div>
            <div className="flex items-center gap-1 mt-1">
              <span className="text-xs text-muted-foreground">Collected</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="data-card">
          <CardHeader>
            <CardTitle className="text-lg font-orbitron text-foreground">
              Accelerometer Data
            </CardTitle>
            <CardDescription>7-day acceleration trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={historicalData.slice(-48)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="time" 
                    stroke="#6b7280"
                    fontSize={12}
                    tickFormatter={(time) => new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  />
                  <YAxis stroke="#6b7280" fontSize={12} />
                  <defs>
                    <linearGradient id="accelGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06d6a0" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#06d6a0" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="accelerometer" 
                    stroke="#06d6a0"
                    strokeWidth={2}
                    fill="url(#accelGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="data-card">
          <CardHeader>
            <CardTitle className="text-lg font-orbitron text-foreground">
              Gyroscope Data
            </CardTitle>
            <CardDescription>7-day rotation trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historicalData.slice(-48)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="time" 
                    stroke="#6b7280"
                    fontSize={12}
                    tickFormatter={(time) => new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  />
                  <YAxis stroke="#6b7280" fontSize={12} />
                  <Line 
                    type="monotone" 
                    dataKey="gyroscope" 
                    stroke="#6366f1"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="data-card">
          <CardHeader>
            <CardTitle className="text-lg font-orbitron text-foreground">
              Temperature Monitoring
            </CardTitle>
            <CardDescription>Environmental temperature over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={historicalData.slice(-48)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="time" 
                    stroke="#6b7280"
                    fontSize={12}
                    tickFormatter={(time) => new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  />
                  <YAxis stroke="#6b7280" fontSize={12} domain={['dataMin - 2', 'dataMax + 2']} />
                  <Line 
                    type="monotone" 
                    dataKey="temperature" 
                    stroke="#f59e0b"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="data-card">
          <CardHeader>
            <CardTitle className="text-lg font-orbitron text-foreground">
              Quaternion Values
            </CardTitle>
            <CardDescription>Orientation quaternion data</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={historicalData.slice(-48)}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis 
                    dataKey="time" 
                    stroke="#6b7280"
                    fontSize={12}
                    tickFormatter={(time) => new Date(time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  />
                  <YAxis stroke="#6b7280" fontSize={12} domain={[0, 1]} />
                  <defs>
                    <linearGradient id="quatGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="quaternion" 
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    fill="url(#quatGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}