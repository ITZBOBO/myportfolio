import { useState } from 'react';
import SkillBar from './SkillBar';
import { Code2, Database, Palette, Cloud } from 'lucide-react';
import useScrollAnimation from '@/hooks/useScrollAnimation';
import { cn } from '@/lib/utils';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';

const skills = {
  frontend: [
    { name: 'React / Next.js', level: 90 },
    { name: 'TypeScript', level: 85 },
    { name: 'Tailwind CSS', level: 92 },
    { name: 'Three.js / WebGL', level: 72 },
    { name: 'HTML5 / CSS3', level: 95 },
  ],
  backend: [
    { name: 'Node.js / Express', level: 88 },
    { name: 'Databases (MongoDB / Prisma)', level: 82 },
    { name: 'Real-time (Socket.io)', level: 80 },
    { name: 'PostgreSQL / SQL', level: 70 },
    { name: 'Firebase', level: 75 },
  ],
  design: [
    { name: 'UI/UX Design (Figma)', level: 80 },
    { name: '3D Web Layouts', level: 75 },
    { name: 'Responsive Web Design', level: 90 },
    { name: 'Wireframing / Prototyping', level: 78 },
  ],
  devops: [
    { name: 'Git / GitHub', level: 88 },
    { name: 'CI/CD (Vercel / Netlify)', level: 90 },
    { name: 'Redis / Caching', level: 70 },
    { name: 'State Management (Redux/Context)', level: 85 },
  ],
};

const radarData = [
  { subject: 'Frontend', value: 90 },
  { subject: 'Backend', value: 88 },
  { subject: 'Design', value: 80 },
  { subject: 'DevOps', value: 88 },
  { subject: 'Databases', value: 82 },
  { subject: 'TypeScript', value: 85 },
];

const categories = [
  { icon: Code2, label: 'Frontend', color: 'text-primary' },
  { icon: Database, label: 'Backend', color: 'text-secondary' },
  { icon: Palette, label: 'Design', color: 'text-accent' },
  { icon: Cloud, label: 'DevOps', color: 'text-neon-blue' },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card neon-border px-3 py-2 text-xs font-mono text-neutral-200">
        <p className="font-bold text-primary">{payload[0].payload.subject}</p>
        <p className="text-secondary">Proficiency: {payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

const SkillsSection = () => {
  const { ref: sectionRef, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const [viewMode, setViewMode] = useState<'grid' | 'radar'>('grid');

  return (
    <section id="skills" className="py-24 relative" ref={sectionRef}>
      <div className="container mx-auto px-4 relative z-10">
        {/* Section header */}
        <div className={cn(
          "text-center mb-16 transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}>
          <p className="font-mono text-primary mb-4">
            {'// '}<span className="text-secondary">what I do</span>
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-6">
            Technical <span className="neon-text-magenta">Skills</span>
          </h2>

          {/* View Toggler */}
          <div className="flex justify-center gap-4 font-mono text-xs mb-8">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-1.5 rounded-full border cursor-pointer transition-all duration-300 ${
                viewMode === 'grid'
                  ? 'bg-primary text-primary-foreground border-primary shadow-[0_0_15px_hsl(var(--primary)/0.4)]'
                  : 'bg-black/40 text-muted-foreground border-primary/20 hover:border-primary/50'
              }`}
            >
              {'{'} list_view {'}'}
            </button>
            <button
              onClick={() => setViewMode('radar')}
              className={`px-4 py-1.5 rounded-full border cursor-pointer transition-all duration-300 ${
                viewMode === 'radar'
                  ? 'bg-secondary text-secondary-foreground border-secondary shadow-[0_0_15px_hsl(var(--secondary)/0.4)]'
                  : 'bg-black/40 text-muted-foreground border-secondary/20 hover:border-secondary/50'
              }`}
            >
              {'>'} radar_chart()
            </button>
          </div>
        </div>

        {/* Category icons */}
        <div className="flex justify-center gap-8 mb-16">
          {categories.map(({ icon: Icon, label, color }, index) => (
            <div 
              key={label} 
              className={cn(
                "text-center group transition-all duration-500",
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              )}
              style={{ transitionDelay: isVisible ? `${200 + index * 100}ms` : '0ms' }}
            >
              <div className="w-16 h-16 mx-auto mb-3 glass-card neon-border rounded-xl flex items-center justify-center hover-glow transition-all duration-300 group-hover:scale-110">
                <Icon className={`w-8 h-8 ${color}`} />
              </div>
              <span className="text-xs font-mono text-muted-foreground">{label}</span>
            </div>
          ))}
        </div>

        {/* Skills content */}
        {viewMode === 'grid' ? (
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto animate-in fade-in duration-300">
            {/* Frontend */}
            <div 
              className={cn(
                "glass-card neon-border p-8 rounded-xl transition-all duration-700",
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
              )}
              style={{ transitionDelay: isVisible ? '400ms' : '0ms' }}
            >
              <h3 className="font-display text-xl font-semibold text-primary mb-6 flex items-center gap-2">
                <Code2 className="w-5 h-5" />
                Frontend Development
              </h3>
              <div className="space-y-6">
                {skills.frontend.map((skill, index) => (
                  <SkillBar 
                    key={skill.name} 
                    {...skill} 
                    color="cyan"
                    index={index}
                    isVisible={isVisible}
                  />
                ))}
              </div>
            </div>

            {/* Backend */}
            <div 
              className={cn(
                "glass-card neon-border-magenta p-8 rounded-xl transition-all duration-700",
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              )}
              style={{ transitionDelay: isVisible ? '500ms' : '0ms' }}
            >
              <h3 className="font-display text-xl font-semibold text-secondary mb-6 flex items-center gap-2">
                <Database className="w-5 h-5" />
                Backend Development
              </h3>
              <div className="space-y-6">
                {skills.backend.map((skill, index) => (
                  <SkillBar 
                    key={skill.name} 
                    {...skill} 
                    color="magenta"
                    index={index + skills.frontend.length}
                    isVisible={isVisible}
                  />
                ))}
              </div>
            </div>

            {/* Design */}
            <div 
              className={cn(
                "glass-card neon-border p-8 rounded-xl transition-all duration-700",
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
              )}
              style={{ transitionDelay: isVisible ? '600ms' : '0ms' }}
            >
              <h3 className="font-display text-xl font-semibold text-accent mb-6 flex items-center gap-2">
                <Palette className="w-5 h-5" />
                UI/UX & Creative Design
              </h3>
              <div className="space-y-6">
                {skills.design.map((skill, index) => (
                  <SkillBar 
                    key={skill.name} 
                    {...skill} 
                    color="purple"
                    index={index + skills.frontend.length + skills.backend.length}
                    isVisible={isVisible}
                  />
                ))}
              </div>
            </div>

            {/* DevOps */}
            <div 
              className={cn(
                "glass-card neon-border-magenta p-8 rounded-xl transition-all duration-700",
                isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
              )}
              style={{ transitionDelay: isVisible ? '700ms' : '0ms' }}
            >
              <h3 className="font-display text-xl font-semibold text-neon-blue mb-6 flex items-center gap-2">
                <Cloud className="w-5 h-5" />
                DevOps & Management
              </h3>
              <div className="space-y-6">
                {skills.devops.map((skill, index) => (
                  <SkillBar 
                    key={skill.name} 
                    {...skill} 
                    color="cyan"
                    index={index + skills.frontend.length + skills.backend.length + skills.design.length}
                    isVisible={isVisible}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-xl mx-auto glass-card neon-border p-6 sm:p-8 flex flex-col items-center justify-center animate-in fade-in duration-300">
            <h3 className="font-display text-xl font-semibold text-secondary mb-6 text-center flex items-center gap-2">
              <Database className="w-5 h-5 text-primary" />
              Skill Mapping Matrix
            </h3>
            <div className="w-full h-[320px] sm:h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="rgba(6, 182, 212, 0.15)" />
                  <PolarAngleAxis 
                    dataKey="subject" 
                    tick={{ fill: '#e5e5e5', fontSize: 11, fontFamily: 'monospace' }} 
                  />
                  <PolarRadiusAxis 
                    angle={30} 
                    domain={[0, 100]} 
                    tick={{ fill: '#a3a3a3', fontSize: 10 }}
                    stroke="rgba(255, 255, 255, 0.05)"
                  />
                  <Radar
                    name="Skills"
                    dataKey="value"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.25}
                  />
                  <Tooltip content={<CustomTooltip />} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[10px] font-mono text-muted-foreground text-center mt-4">
              * Hover over vertices to view exact proficiency values.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default SkillsSection;
