import { Mail, MessageSquare } from "lucide-react";

// Custom Potato icon
const PotatoIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="12" cy="13" rx="8" ry="7" />
    <path d="M8 6c0-2 1.5-3 4-3s4 1 4 3" />
    <circle cx="9" cy="12" r="1" fill="currentColor" />
    <circle cx="15" cy="12" r="1" fill="currentColor" />
    <path d="M10 15c.5.5 1.5 1 2 1s1.5-.5 2-1" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="py-16 border-t border-border relative">
      <div className="container relative z-10 px-4">
        <div className="grid md:grid-cols-3 gap-10 mb-12">
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">第一共创</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              共创价值，共赢未来
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-5 text-foreground text-sm tracking-wide uppercase">联系方式</h4>
            <div className="space-y-3 text-muted-foreground text-sm">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-primary" />
                <span>1946875590@qq.com</span>
              </div>
              <div className="flex items-center gap-3">
                <MessageSquare className="w-4 h-4 text-primary" />
                <span>QQ: 1946875590</span>
              </div>
              <div className="flex items-center gap-3">
                <PotatoIcon className="w-4 h-4 text-primary" />
                <span>土豆：DYGC1417</span>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-5 text-foreground text-sm tracking-wide uppercase">快速链接</h4>
            <div className="space-y-2.5 text-sm">
              <a href="#about" className="block text-muted-foreground hover:text-primary transition-colors">
                关于我们
              </a>
              <a href="https://us.kuaijishou.com/shop/DYGC" target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-primary transition-colors">
                官方店铺
              </a>
              <a href="https://qm.qq.com/q/CvFDk7Z2Ja" target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-primary transition-colors">
                加入社群
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
          <p>© 2024 第一共创. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;