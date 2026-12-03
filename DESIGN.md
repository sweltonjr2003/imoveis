# DESIGN.md · Nzinga Imobiliária

> If this file and the code disagree, the code wins until the person decides. Note the conflict under Open questions.

## Product
Landing page imobiliária para a Nzinga Imobiliária, focada no público angolano. Usuários navegam em telemóvel e desktop para descobrir imóveis à venda e para arrendar e contactar um agente. Principal trabalho: encontrar um imóvel relevante e iniciar contacto em menos de 30 segundos.

## Audience and voice
Compradores premium em Angola, incluindo profissionais e famílias com poder de compra médio/alto. Tom confiante, elegante e claro. Português (pt-BR/pt-AO neutro no copy), preços em Kz, datas 03/12/2026, telefone +244. Priorizar clareza, confiança e acessibilidade.

## Mood
Words: premium, acolhedor, confiante. Never like: luxo frio, dashboard corporativo genérico, visual de app de viagem.

## Brand
Nome: Nzinga Imobiliária (confirmado). Logo: wordmark tipográfico (assumed). Paleta: tons quentes de terracota/dourado suave, neutros claros e carvão para contraste (assumed). Tipografia: serif elegante para títulos + sans legível para UI (assumed). Contactos mantidos do projeto anterior: +244 929380982, jenilsonfernandes23@gmail.com, redes sociais placeholder.

## References
- Sotheby’s Realty — take: fotografia grande, espaçamento elegante; avoid: excesso de luxo frio.
- Compass — take: hierarquia clara, cards limpos; avoid: visual corporativo demais.
- Airbnb Luxe (estética) — take: grid de imagens aspiracional; avoid: estilo de viagem.

## Constraints
Mobile-first, responsivo (390px a 1280px+). Acessibilidade: contraste adequado, foco visível, labels, navegação por teclado, alvos de toque >= 44px. Sem backend; formulários com feedback simulado. Manter conteúdo base: venda, arrendamento, newsletter, contacto/modal. Contexto angolano.

## Decisions log
- 2026-12-03 — Rebuild completo em HTML/CSS/JS, deletando código e design.pen existentes — pedido explícito do usuário.
- 2026-12-03 — Nome alterado para Nzinga Imobiliária — confirmado pelo usuário.
- 2026-12-03 — Direção premium imobiliário, público angolano, tom confiante; referências Sotheby’s/Compass/Airbnb Luxe aprovadas — confirmado pelo usuário.
- 2026-12-03 — Manter contactos existentes e estrutura base, sem backend — confirmado pelo usuário.

## Open questions
- Confirmar dados reais de redes sociais e endereço físico em Angola. (assumed placeholders)
- Confirmar idioma final: pt-BR neutro ou pt-AO. (assumed pt-BR neutro)
- Confirmar se “Sobre Nós” deve ter conteúdo institucional específico. (assumed copy breve)