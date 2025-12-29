import { Button } from "@/components/ui/button";
import { ShoppingBag, Users, ArrowUpRight, Star, MessageCircle } from "lucide-react";

const LinksSection = () => {
  return (
    <section id="links" className="py-24 md:py-32 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_100%_0%,hsl(210_100%_60%/0.05)_0%,transparent_50%)]" />
      
      <div className="container relative z-10 px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-primary font-medium mb-4 tracking-wide">快速入口</p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            与我们建立连接
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Store Card */}
          <div 
            id="store"
            className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <ShoppingBag className="w-7 h-7 text-primary" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            
            <h3 className="text-xl font-semibold mb-2 text-foreground">官方店铺</h3>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              探索我们的精选产品，使您的业务更加便捷
            </p>
            
            <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Star className="w-4 h-4 text-primary" />
                <span>4.9分好评</span>
              </div>
              <span className="text-border">|</span>
              <span>1万+订单</span>
            </div>
            
            <Button variant="hero" size="lg" className="w-full" asChild>
              <a href="https://us.kuaijishou.com/shop/DYGC" target="_blank" rel="noopener noreferrer">
                立即访问
              </a>
            </Button>
          </div>
          
          {/* Community Card */}
          <div 
            id="community"
            className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-6">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Users className="w-7 h-7 text-primary" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
            
            <h3 className="text-xl font-semibold mb-2 text-foreground">官方社群</h3>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              加入我们的社群，与志同道合的伙伴交流分享
            </p>
            
            <div className="flex items-center gap-4 mb-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <MessageCircle className="w-4 h-4 text-primary" />
                <span>活跃社群</span>
              </div>
              <span className="text-border">|</span>
              <span>1万+成员</span>
            </div>
            
            <Button variant="outline" size="lg" className="w-full" asChild>
              <a href="https://qm.qq.com/q/CvFDk7Z2Ja" target="_blank" rel="noopener noreferrer">
                加入社群
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LinksSection;