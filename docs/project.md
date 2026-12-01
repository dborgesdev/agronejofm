# Agronejo FM

- Rádio: Agronejo FM
- Slogan: A voz do agro, o som do Brasil
- Identificador: `agronejofm`
- Domínio canônico confirmado: [www.agronejofm.com.br](https://www.agronejofm.com.br/)
- Repositório: `dborgesdev/agronejofm`
- [Player de áudio](https://player.svrdedicado.org/player-topo-html5/7560/00ff11)
- [Aplicativo multiplataforma](https://player.svrdedicado.org/player-app-multi-plataforma/7560)

## Arquitetura e escopo

O projeto mantém TanStack Start, React, TypeScript, Vite, Nitro e Tailwind CSS. A página mantém a ordem das seções herdadas e o player oficial por iframe. O pnpm usa `pnpm-lock.yaml` congelado. O `bun.lock` mantém as resoluções da origem e registra o novo nome do projeto.

A personalização abrange identidade, metadados, endpoints, assets e destaque verde. A seção de Instagram está fora da renderização e seu componente aceita os dados de perfil para eventual reativação. WhatsApp, e-mail e localização da rádio anterior não foram atribuídos à Agronejo FM. O endpoint legado `api/now-playing.js` não é referenciado pela interface e ainda contém a URL de estatísticas da origem. Uma eventual ativação depende do endpoint oficial de estatísticas da Agronejo FM.

## Assets e cores

- `public/logo-agronejofm.webp` e `public/print-app.webp` são os materiais originais preservados.
- `public/agronejofm-logo.webp` reutiliza a transparência do logotipo fornecido e ajusta sua margem.
- `src/assets/agronejofm-phone-mockup.webp` projeta a captura real na tela do mockup herdado.
- `public/agronejofm-og.jpg` tem 1200 × 630 px e concentra o logotipo no quadrado central.
- `public/favicon.ico`, imagens de fundo, parceiros e crédito de desenvolvimento permanecem os da base.
- Destaque `#00FF11`, variação `#00CC0E` e tons verdes escuros para contraste sobre fundos claros. Os tons neutros seguem a base.

## Sincronização e publicação

O workflow `.github/workflows/sync-client-repo.yml` sincroniza `dborgesdev/agronejofm` com `dougdeva7/agronejofm` na branch `main`, usando `CLIENT_DEPLOY_TOKEN` e o mecanismo herdado. Nesta etapa, a sincronização não foi executada.

O domínio confirmado está aplicado ao canonical, ao Open Graph, aos Twitter Cards e aos dados estruturados. A publicação aguarda aprovação visual.

Para visualizar o build Cloudflare localmente:

```sh
pnpm run build
npx --yes wrangler dev --config .output/server/wrangler.json --local --ip 127.0.0.1 --port 4277
```

O script herdado `pnpm run preview` procura a saída em `dist/server`, enquanto o preset Cloudflare gera `.output/server`. Para desenvolvimento, use `pnpm run dev`.
