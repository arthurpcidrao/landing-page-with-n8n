const Footer = () => {
  return (
    <footer className="relative border-t border-border px-6 py-12">
      {/* Racing stripe accent */}
      <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-[#2dd4bf] to-transparent opacity-40" />

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <div className="flex gap-6 text-sm text-muted-foreground">
          <a href="#" className="transition-colors hover:text-foreground">Loja</a>
          <a href="#" className="transition-colors hover:text-foreground">Acessórios de viagem</a>
          <a href="#" className="transition-colors hover:text-foreground">Personalização</a>
          <a href="#" className="transition-colors hover:text-foreground">Suporte</a>
        </div>
        <p className="text-xs text-muted-foreground">© 2026 Todos os direitos reservados.</p>
      </div>

      {/* Subtle checkered flag pattern */}
      <div className="mx-auto mt-8 flex justify-center gap-[2px] opacity-[0.06]">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className={`h-3 w-3 ${i % 2 === 0 ? "bg-foreground" : ""}`} />
        ))}
      </div>
    </footer>
  );
};

export default Footer;
