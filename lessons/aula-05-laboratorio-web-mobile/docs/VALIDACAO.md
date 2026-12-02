# Roteiro de conferência das 14 missões
As alterações de código foram implementadas; os resultados abaixo são expectativas, não observações de uma execução.

| Missão | Conferir |
|---|---|
| 01 | Renderizar as duas instâncias e testar entrada curta e válida. |
| 02 | Explicar a ligação entre estado React e onChangeText. |
| 03 | Conferir o título Memórias do IFMA. |
| 04 | Conferir o exemplo Biblioteca escolar e a regra permanente. |
| 05 | Verificar 6 e 7 caracteres. |
| 06 | Verificar 30 e 31 caracteres. |
| 07 | Conferir o texto do botão e seu nome acessível. |
| 08 | Conferir o erro com limite mínimo atualizado. |
| 09 | Confirmar mensagem apenas no registro válido. |
| 10 | Conferir cor azul escura e legibilidade. |
| 11 | Testar espaços externos e internos. |
| 12 | Testar espaços isolados, erro e correção sem incremento. |
| 13 | Registrar em uma instância e verificar que a outra permanece independente. |
| 14 | Explicar React Native Web e a necessidade de Expo para execução nativa. |

Status: build, teste visual, pontuação da bancada e teste em aparelho NÃO VERIFICADOS. Não houve envio ou criação artificial de evidências. A equipe deve revisar, executar e preencher suas reflexões e identificação no canal apropriado.

## Respostas propostas — missões 02 e 14

**02 — Estado e digitação:** 1ª alternativa A: `useState` mantém o título e fornece `setTitulo` para atualizar o valor. 2ª alternativa B: `onChangeText` é chamado a cada mudança do campo e chama `setTitulo`.

**14 — Web e Mobile:** 1ª alternativa A: React Native Web renderiza os componentes compatíveis no navegador. 2ª alternativa B: para testar em um aparelho, é necessário integrar o TSX a um projeto React Native/Expo compatível. Uma janela estreita não equivale a um aplicativo nativo.

## Síntese para reflexão (revisar após executar)
O componente compartilhado recebeu novo título, exemplo de entrada, limites de 7 a 30 caracteres, rótulo do botão, mensagens de erro e sucesso e cor azul. Espera-se que as duas prévias apresentem as mesmas regras, mantendo estados independentes. Em um celular real, é preciso conferir o teclado, o toque, a acessibilidade e a disposição dos elementos. Os registros não persistem após o encerramento da sessão.
