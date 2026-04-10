import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="border-t border-border py-8 bg-card/30">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2 group">
          <img src={logo} alt="SWAPFIT99" className="h-9 w-9 rounded-full object-cover ring-2 ring-primary/20 group-hover:ring-primary transition-all duration-300" />
          <span className="font-display text-xl tracking-tight text-foreground font-bold">
            SWAP<span className="text-primary">FIT99</span>
          </span>
        </a>
        <p className="text-muted-foreground text-xs">
          © {new Date().getFullYear()} SWAPFIT99. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
