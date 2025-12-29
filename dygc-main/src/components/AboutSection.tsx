import { TrendingUp, Shield, Handshake, Award } from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "持续增长",
    description: "专注长期价值创造，助力合作伙伴实现业务增长"
  },
  {
    icon: Shield,
    title: "品质保障",
    description: "严格品控体系，确保每一件商品的卓越品质"
  },
  {
    icon: Handshake,
    title: "互利共赢",
    description: "建立长期稳定的合作关系，实现共同发展"
  },
  {
    icon: Award,
    title: "专业服务",
    description: "经验丰富的团队，提供全方位专业支持"
  }
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_0%_50%,hsl(210_100%_60%/0.05)_0%,transparent_50%)]" />
      
      <div className="container relative z-10 px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-primary font-medium mb-4 tracking-wide">关于我们</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            专注品质，成就信赖
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            第一共创致力于为合作伙伴提供优质的产品与服务，共同创造持续增长的商业价值
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div 
              key={feature.title}
              className="group p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;