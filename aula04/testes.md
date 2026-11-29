# Testes de validação — Formulário de contato

## Teste 1: submeter sem preencher nada
- Campo bloqueado: "Seu nome" (primeiro campo obrigatório do formulário)
- Mensagem: "Preencha este campo."

## Teste 2: nome com 2 letras ("Jo")
- Campo bloqueado: "Seu nome"
- Mensagem: "Aumente este texto para 3 caracteres ou mais (você está usando atualmente 2 caracteres)."

## Teste 3: e-mail sem @
- Campo bloqueado: "Seu e-mail" (valor testado: `yuri.exemplo.com`)
- Mensagem: "Inclua um "@" no endereço de e-mail. "yuri.exemplo.com" não tem um "@"."

## Teste 4: mensagem com menos de 10 caracteres ("Oi")
- Campo bloqueado: "Mensagem"
- Mensagem: "Aumente este texto para 10 caracteres ou mais (você está usando atualmente 2 caracteres)."

# Testes de validação — Formulário de inscrição (tema)

## Teste 5: telefone fora do formato ("62999990000")
- Campo bloqueado: "Telefone (com DDD)"
- Mensagem: "Corresponda ao formato solicitado: Formato: (DD) 99999-0000"
  (a parte depois dos dois-pontos vem do atributo `title`)

## Teste 6: submeter sem escolher a modalidade
- Campo bloqueado: "Modalidade" (a primeira option tem `value=""`)
- Mensagem: "Selecione um item da lista."

## Teste 7: dias de treino por semana = 9
- Campo bloqueado: "Dias de treino por semana"
- Mensagem: "O valor deve ser menor ou igual a 7."

## Teste 8: submeter sem marcar o turno
- Campo bloqueado: "Turno preferido" (grupo de radio com `required`)
- Mensagem: "Selecione uma dessas opções."
