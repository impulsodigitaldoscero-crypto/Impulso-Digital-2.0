import React from 'react';
import { Card } from '../components/Card';
import { HealthMetric } from '../types';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface VitalsProps {
  metrics: HealthMetric[];
}

export const Vitals: React.FC<VitalsProps> = ({ metrics }) => {
  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Historial de Signos Vitales</h2>
        <p className="text-muted-foreground mt-1">Tendencias detalladas de tus métricas registradas.</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {metrics.map((metric) => (
          <Card key={metric.id} title={metric.name} className="min-h-[350px]">
            <div className="h-[300px] w-full mt-4">
              <ResponsiveContainer width="100%" height="100%">
                {metric.id === 'heart_rate' ? (
                   <AreaChart data={metric.history}>
                    <defs>
                      <linearGradient id={`color${metric.id}`} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={`var(--${metric.color})`} stopOpacity={0.8}/>
                        <stop offset="95%" stopColor={`var(--${metric.color})`} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                    <XAxis 
                        dataKey="date" 
                        stroke="var(--muted-foreground)" 
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                        fontSize={12}
                    />
                    <YAxis 
                        stroke="var(--muted-foreground)" 
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `${value}`}
                        fontSize={12}
                    />
                    <Tooltip 
                        contentStyle={{ 
                            backgroundColor: 'var(--popover)', 
                            border: '1px solid var(--border)', 
                            borderRadius: 'var(--radius)' 
                        }} 
                    />
                    <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke={`var(--${metric.color})`} 
                        fillOpacity={1} 
                        fill={`url(#color${metric.id})`} 
                    />
                  </AreaChart>
                ) : (
                  <LineChart data={metric.history}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                    <XAxis 
                        dataKey="date" 
                        stroke="var(--muted-foreground)" 
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                        fontSize={12}
                    />
                    <YAxis 
                        stroke="var(--muted-foreground)" 
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `${value}`}
                        fontSize={12}
                    />
                    <Tooltip 
                        contentStyle={{ 
                            backgroundColor: 'var(--popover)', 
                            border: '1px solid var(--border)', 
                            borderRadius: 'var(--radius)' 
                        }} 
                    />
                    <Line 
                        type="monotone" 
                        dataKey="value" 
                        stroke={`var(--${metric.color})`} 
                        strokeWidth={2}
                        dot={{ fill: `var(--${metric.color})`, strokeWidth: 2 }}
                        activeDot={{ r: 6 }}
                    />
                  </LineChart>
                )}
              </ResponsiveContainer>
            </div>
            <div className="flex justify-between mt-4 px-2">
                <div className="text-sm">
                    <span className="text-muted-foreground">Promedio:</span>
                    <span className="font-semibold ml-2">
                        {Math.round(metric.history.reduce((a, b) => a + b.value, 0) / metric.history.length)} {metric.unit}
                    </span>
                </div>
                <div className="text-sm">
                    <span className="text-muted-foreground">Último:</span>
                    <span className="font-semibold ml-2">
                        {metric.currentValue} {metric.unit}
                    </span>
                </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};