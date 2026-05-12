# Vídeo Remotion — Caso Ypê, Anvisa e risco sanitário

Projeto Remotion em React + TypeScript para gerar um vídeo vertical jornalístico premium de 30 segundos sobre recolhimento de produtos em lotes específicos, com linguagem visual moderna e sem uso de imagens, vídeos, áudio, música ou logos oficiais.

## Especificações do vídeo

- Formato: vertical 9:16
- Resolução: 1080x1920
- Duração: 30 segundos
- FPS: 30
- Total: 900 frames
- Áudio: sem som e sem trilha
- Render final: `renders/final-video.mp4`

## Conteúdo editorial

O roteiro usa linguagem informativa e prudente, sem afirmar contaminação generalizada. As expressões centrais são:

- `risco sanitário`
- `possível risco de contaminação microbiológica`

Fontes exibidas no vídeo: Anvisa, GOV.BR, Diário Oficial da União e Procon-SP.

## Instalação local

```bash
npm ci
```

## Rodar o Studio

```bash
npm run start
```

## Validar TypeScript

```bash
npm run build
```

## Renderizar o vídeo

```bash
npm run render
```

O arquivo final será criado em:

```text
renders/final-video.mp4
```

## GitHub Actions

O workflow `.github/workflows/render.yml` executa automaticamente:

1. Checkout do repositório
2. Setup Node.js 20
3. `npm ci`
4. `npm run build`
5. `npm run render`
6. Upload do artifact `final-video`

Após a execução terminar, baixe em:

`GitHub Actions → execução concluída → Artifacts → final-video`

## Estrutura visual

O projeto usa apenas React, TypeScript, CSS, shapes, gradients, textos e animações:

- zoom lento de câmera em todas as cenas;
- parallax com grids, partículas e blocos translúcidos;
- entradas com fade, slide e blur;
- cards em sequência;
- ticker jornalístico animado;
- microglitch discreto na abertura e no encerramento;
- noise cinematográfico sutil;
- destaque com glow e pulso para o número `1` dos lotes.
