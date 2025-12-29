import { Button } from "@/components/ui/button";
import { ShoppingBag, Users, ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Clean gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_-10%,hsl(210_100%_60%/0.12)_0%,transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_90%,hsl(210_100%_50%/0.06)_0%,transparent_40%)]" />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(hsl(210 100% 60%) 1px, transparent 1px),
                           linear-gradient(90deg, hsl(210 100% 60%) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-[10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-1/4 right-[10%] w-[500px] h-[500px] bg-accent/5 rounded-full blur-[150px] animate-float" style={{ animationDelay: '-4s' }} />
      
      <div className="container relative z-10 text-center px-4 max-w-5xl">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-sm glass rounded-full text-primary border border-primary/20">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            欢迎来到第一共创
          </div>
        </div>
        
        <h1 className="animate-fade-up-delay-1 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
          <span className="text-foreground">共创价值</span>
          <br />
          <span className="text-gradient">共赢未来</span>
        </h1>
        
        <p className="animate-fade-up-delay-2 text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
          专注品质与服务，携手共建互利共赢的商业生态
          <br className="hidden sm:block" />
          为每一位合作伙伴创造持续增长的价值
        </p>
        
        <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="hero" size="xl" asChild>
            <a href="#store" className="group">
              <ShoppingBag className="mr-2 w-5 h-5" />
              进入店铺
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
          <Button variant="outline" size="xl" asChild>
            <a href="#community" className="group">
              <Users className="mr-2 w-5 h-5" />
              加入社群
            </a>
          </Button>
        </div>

        {/* Stats */}
        <div className="animate-fade-up-delay-3 mt-20 pt-10 border-t border-border/50">
          <div className="grid grid-cols-3 gap-8">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-foreground">1万+</div>
              <div className="text-sm text-muted-foreground mt-1">累计订单</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-foreground">1万+</div>
              <div className="text-sm text-muted-foreground mt-1">社群成员</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-foreground">99%</div>
              <div className="text-sm text-muted-foreground mt-1">好评率</div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center">
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full mt-2 animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;