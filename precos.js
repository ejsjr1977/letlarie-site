/* Tabela única de preços da Let Larie.
   A loja (index.html) e o gerador de pedidos (pedidos.html) leem este arquivo.
   Mudou um preço aqui, muda nas duas páginas. */
window.LL_PRECOS = {
  atualizado: "2026-12-18",
  itens: {
    cookieAssado:     { n: "Cookie recheado assado", p: 8.00 },
    cookieCongelado:  { n: "Cookie recheado congelado", p: 7.00 },
    boasFestas:       { n: "Cookie Boas Festas (caixa Papai Noel ou gaveta)", p: 14.00, ate: "2026-12-12" },
    boasFestasVisor:  { n: "Cookie Boas Festas (caixa com visor)", p: 12.00, ate: "2026-12-12" },
    brigGourmet:      { n: "Brigadeiro gourmet", p: 1.80 },
    brigEspecial:     { n: "Brigadeiro especial", p: 2.00 },
    brigRecheio:      { n: "Brigadeiro especial com recheio", p: 3.50 },
    caixinha12:       { n: "Caixinha sortida 12 brigadeiros", p: 35.00 },
    caixinha25:       { n: "Caixinha sortida 25 brigadeiros", p: 60.00 },
    boloCom:          { n: "Bolo coberto com brigadeiros", p: 68.00 },
    boloSem:          { n: "Bolo sem brigadeiros", p: 42.00 },
    kitGourmet:       { n: "Kit bolo + 25 brigadeiros gourmet", p: 87.00 },
    kitEspecial:      { n: "Kit bolo + 25 brigadeiros especiais", p: 92.00 }
  }
};
