# Entrega da Fase 3

O portfólio atende aos requisitos da atividade mantendo o projeto e a identidade visual existentes.

## Requisitos demonstrados

- **Manipulação do DOM:** menu responsivo, alternância de tema, modal dos projetos e apresentação dinâmica dos resultados da consulta de CEP.
- **Consumo de API:** consulta ao [ViaCEP](https://viacep.com.br/) por CEP, com validação, exibição do endereço e mensagens para CEP inexistente ou falha de conexão.
- **Persistência:** tema e até oito consultas recentes são salvos no `localStorage`. Uma consulta salva pode ser reaberta sem nova requisição; o histórico também pode ser limpo.
- **Otimização:** imagens dos projetos carregadas com `loading="lazy"` e `decoding="async"`; imagens convertidas para WebP; arquivos CSS e JavaScript minificados são os carregados pela página. Os três arquivos de imagem passaram de aproximadamente 2,27 MB para 176 KB; o CSS minificado reduziu 31% e o JavaScript, 55%.

## Como demonstrar

Sirva a pasta por HTTP para permitir a chamada à API. No terminal, dentro desta pasta, execute:

```bash
python -m http.server 8000
```

Abra `http://localhost:8000`, vá até **Consulta CEP** e consulte `01001-000`. Depois, recarregue a página para demonstrar a recuperação do resultado e do histórico sem uma nova consulta. O serviço ViaCEP e uma conexão ativa são necessários para uma consulta ainda não salva.

Os arquivos originais das imagens e as versões legíveis de `css/style.css` e `js/script.js` foram mantidos; a página usa as versões otimizadas e minificadas.
