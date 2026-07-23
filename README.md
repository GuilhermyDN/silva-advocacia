# Silva Advocacia (protótipo)

Site de página única para escritório de advocacia, feito como protótipo de apresentação.
**Endereço, telefones, nomes, números de OAB e depoimentos são fictícios.**

## O que tem no site

- 6 áreas de atuação em destaque
- Seção sobre o escritório com diferenciais
- Equipe com foto, OAB e especialidade de cada advogado
- Depoimentos de clientes
- Contato com mapa do Google, horários, e-mail e WhatsApp
- Botão de WhatsApp fixo + chamadas para agendar consulta em todas as seções
- Layout responsivo (mobile-first), tema claro com azul-marinho e dourado

## Rodar localmente

É um site estático: basta abrir o `index.html` no navegador.

## Subir no Vercel

Opção 1, pela linha de comando:

```
npm i -g vercel
vercel
```

Opção 2, pelo site: acesse [vercel.com/new](https://vercel.com/new), conecte o
repositório do GitHub (ou arraste a pasta do projeto) e clique em **Deploy**.
Não precisa de nenhuma configuração: o Vercel detecta que é um site estático.

## Personalizar para o cliente real

- **Textos e áreas de atuação:** editar direto no `index.html`
- **Número do WhatsApp:** trocar `5511988887777` em todos os links `wa.me`
- **Equipe:** trocar nomes, OAB e fotos na seção `#equipe`
- **Fotos:** substituir as URLs do Unsplash por fotos reais
- **Endereço e mapa:** trocar o endereço no iframe do Google Maps (seção `#contato`)
- **Cores:** variáveis no topo do `style.css` (`--marinho`, `--dourado` etc.)
