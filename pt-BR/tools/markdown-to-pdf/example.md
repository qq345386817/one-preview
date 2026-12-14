# Relatório semanal de engenharia

Preparado para a revisão da equipe. Este exemplo usa um layout A4 único e mantém o texto do documento selecionável no PDF.

## Progresso desta semana

- [x] Revisar a lista de verificação do lançamento
- [x] Concluir a documentação
- [ ] Compartilhar o relatório final

| Área | Status | Próximo passo |
| --- | --- | --- |
| Documentação | Pronto | Revisar com a equipe |
| Renderização | Pronto | Conferir o PDF |
| Lançamento | Em andamento | Confirmar a lista de verificação |

## Fluxo de entrega

```mermaid
flowchart LR
  Notes[Notas Markdown] --> Report[Relatório A4]
  Report --> Review[Revisar cada página]
  Review --> PDF[Salvar PDF]
```

## Um cálculo rápido

Se $a$ itens de um total de $b$ foram concluídos, a taxa de conclusão é:

$$
r = \frac{a}{b}
$$

## Exemplo de código

```javascript
const report = {
  title: "Relatório semanal de engenharia",
  status: "Pronto para revisão"
};
console.log(report.title);
```

> Atualize este exemplo com suas próprias notas e revise o resultado antes de compartilhar.
