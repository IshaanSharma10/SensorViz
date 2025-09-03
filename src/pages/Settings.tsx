import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { 
  Monitor, 
  Target, 
  Shield,
  Zap,
  Save,
  User,
  Palette
} from "lucide-react";

export default function Settings() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-orbitron font-bold text-foreground mb-2">
            Settings
          </h1>
          <p className="text-muted-foreground">
            Configure sensor calibration, display preferences, and system settings
          </p>
        </div>
        
        <Button className="bg-primary hover:bg-primary/90">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <Tabs defaultValue="sensors" className="space-y-6">
        <TabsList className="glass-panel grid w-full grid-cols-4">
          <TabsTrigger value="sensors">Sensors</TabsTrigger>
          <TabsTrigger value="display">Display</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>
        
        <TabsContent value="sensors" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="data-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-secondary" />
                  <CardTitle className="text-xl font-orbitron">Sensor Calibration</CardTitle>
                </div>
                <CardDescription>
                  Calibrate individual sensors for accurate readings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Accelerometer</Label>
                    <Button variant="outline" size="sm" className="glass-panel">
                      Calibrate
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Gyroscope</Label>
                    <Button variant="outline" size="sm" className="glass-panel">
                      Calibrate
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Magnetometer</Label>
                    <Button variant="outline" size="sm" className="glass-panel">
                      Calibrate
                    </Button>
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Temperature</Label>
                    <Button variant="outline" size="sm" className="glass-panel">
                      Calibrate
                    </Button>
                  </div>
                </div>
                
                <Button className="w-full bg-secondary hover:bg-secondary/90">
                  Auto-Calibrate All
                </Button>
              </CardContent>
            </Card>
            
            <Card className="data-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-accent" />
                  <CardTitle className="text-xl font-orbitron">Data Streaming</CardTitle>
                </div>
                <CardDescription>
                  Configure data collection and streaming settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="sampleRate">Sample Rate</Label>
                    <Select defaultValue="60">
                      <SelectTrigger className="w-20 glass-panel">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30">30 Hz</SelectItem>
                        <SelectItem value="60">60 Hz</SelectItem>
                        <SelectItem value="120">120 Hz</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="autoStart">Auto-start streaming</Label>
                    <Switch id="autoStart" defaultChecked />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Label htmlFor="bufferData">Buffer data locally</Label>
                    <Switch id="bufferData" defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label htmlFor="smoothData">Data smoothing</Label>
                    <Switch id="smoothData" />
                  </div>
                </div>

                <div className="p-3 bg-muted/20 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Connection Status</span>
                    <Badge variant="outline" className="bg-secondary/10 text-secondary border-secondary/20">
                      Connected
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Receiving data from 4 active sensors
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="display" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="data-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Monitor className="w-5 h-5 text-primary" />
                  <CardTitle className="text-xl font-orbitron">3D Visualization</CardTitle>
                </div>
                <CardDescription>
                  Customize 3D model viewer settings
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <Label>Show 3D grid</Label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Auto-rotate model</Label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Show skeleton overlay</Label>
                    <Switch />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Enable shadows</Label>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <Label>Show joint labels</Label>
                    <Switch />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="data-card">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Palette className="w-5 h-5 text-accent" />
                  <CardTitle className="text-xl font-orbitron">Interface</CardTitle>
                </div>
                <CardDescription>
                  Customize dashboard appearance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Chart update interval</Label>
                    <Select defaultValue="fast">
                      <SelectTrigger className="glass-panel">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="realtime">Real-time</SelectItem>
                        <SelectItem value="fast">Fast (100ms)</SelectItem>
                        <SelectItem value="normal">Normal (500ms)</SelectItem>
                        <SelectItem value="slow">Slow (1s)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Data retention</Label>
                    <Select defaultValue="1h">
                      <SelectTrigger className="glass-panel">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5m">5 minutes</SelectItem>
                        <SelectItem value="1h">1 hour</SelectItem>
                        <SelectItem value="24h">24 hours</SelectItem>
                        <SelectItem value="7d">7 days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Enable animations</Label>
                    <Switch defaultChecked />
                  </div>

                  <div className="flex items-center justify-between">
                    <Label>Reduce motion</Label>
                    <Switch />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="profile" className="space-y-6">
          <Card className="data-card">
            <CardHeader>
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-secondary" />
                <CardTitle className="text-xl font-orbitron">User Profile</CardTitle>
              </div>
              <CardDescription>
                Manage your account information and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input 
                    id="displayName"
                    defaultValue="Sensor Admin"
                    className="glass-panel border-primary/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input 
                    id="email"
                    type="email"
                    defaultValue="admin@sensorviz.com"
                    className="glass-panel border-primary/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="organization">Organization</Label>
                  <Input 
                    id="organization"
                    placeholder="Your organization"
                    className="glass-panel border-primary/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Select defaultValue="admin">
                    <SelectTrigger className="glass-panel">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="admin">Administrator</SelectItem>
                      <SelectItem value="operator">Operator</SelectItem>
                      <SelectItem value="viewer">Viewer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <Label>Email notifications</Label>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Push notifications</Label>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Weekly reports</Label>
                  <Switch />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="security" className="space-y-6">
          <Card className="data-card">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-accent" />
                <CardTitle className="text-xl font-orbitron">Security Settings</CardTitle>
              </div>
              <CardDescription>
                Manage access control and data security
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label>Two-factor authentication</Label>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Session timeout (30 min)</Label>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Log all data access</Label>
                  <Switch />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Encrypt stored data</Label>
                  <Switch defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label>Allow data export</Label>
                  <Switch defaultChecked />
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/10">
                <Button variant="outline" className="w-full glass-panel">
                  Change Password
                </Button>
                <Button variant="outline" className="w-full glass-panel">
                  Download Security Report
                </Button>
                <Button variant="outline" className="w-full glass-panel border-destructive/20 text-destructive hover:bg-destructive/10">
                  Reset All Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}