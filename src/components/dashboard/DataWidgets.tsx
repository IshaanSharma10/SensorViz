import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from "recharts";
import { Activity, Zap, Thermometer, Gauge } from "lucide-react";

// Mock sensor data
const generateMockData = (points: number = 20) => {
  return Array.from({ length: points }, (_, i) => ({
    time: i,
    value: Math.sin(i * 0.5) * 50 + Math.random() * 20 + 50,
  }));
};

const accelerometerData = generateMockData();
const gyroscopeData = generateMockData();
const temperatureData = generateMockData().map(d => ({ ...d, value: d.value * 0.4 + 20 }));

interface DataCardProps {
  title: string;
  value: string;
  unit: string;
  data: Array<{ time: number; value: number }>;
  color: string;
  icon: React.ReactNode;
  status?: 'active' | 'warning' | 'error';
}

function DataCard({ title, value, unit, data, color, icon, status = 'active' }: DataCardProps) {
  const statusColors = {
    active: 'text-secondary',
    warning: 'text-warning',
    error: 'text-destructive'
  };

  return (
    <Card className="data-card">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              {icon}
            </div>
            <CardTitle className="text-sm font-orbitron text-muted-foreground">
              {title}
            </CardTitle>
          </div>
          <div className={`w-2 h-2 rounded-full ${status === 'active' ? 'bg-secondary animate-glow-pulse' : 'bg-muted'}`} />
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground">{value}</span>
            <span className="text-sm text-muted-foreground">{unit}</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <span className={`text-xs ${statusColors[status]}`}>
              {status === 'active' ? 'LIVE' : status.toUpperCase()}
            </span>
          </div>
        </div>
        
        <div className="h-16">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <XAxis hide />
              <YAxis hide />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke={color}
                strokeWidth={2}
                dot={false}
                strokeDasharray={status === 'active' ? "0" : "5,5"}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}

export function DataWidgets() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-orbitron font-semibold text-foreground">Sensor Data</h3>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-secondary rounded-full animate-glow-pulse" />
          <span className="text-xs text-secondary font-orbitron">STREAMING</span>
        </div>
      </div>
      
      <div className="grid gap-4">
        <DataCard
          title="ACCELEROMETER"
          value="2.4"
          unit="m/s²"
          data={accelerometerData}
          color="#06d6a0"
          icon={<Zap className="w-4 h-4" />}
          status="active"
        />
        
        <DataCard
          title="GYROSCOPE"
          value="15.7"
          unit="°/s"
          data={gyroscopeData}
          color="#6366f1"
          icon={<Activity className="w-4 h-4" />}
          status="active"
        />
        
        <DataCard
          title="TEMPERATURE"
          value="23.5"
          unit="°C"
          data={temperatureData}
          color="#f59e0b"
          icon={<Thermometer className="w-4 h-4" />}
          status="warning"
        />
        
        <DataCard
          title="QUATERNION"
          value="0.707"
          unit="q"
          data={generateMockData().map(d => ({ ...d, value: d.value * 0.01 }))}
          color="#8b5cf6"
          icon={<Gauge className="w-4 h-4" />}
          status="active"
        />
      </div>
    </div>
  );
}