# Contas da Casa

Finanças do casal: lançar gastos pelo celular, ver o mês e receber alertas de gasto excessivo. Dá para ler comprovantes por foto.

## Passo a passo (uma vez só)
1. **Banco:** no Supabase, abra *SQL Editor*, cole o conteúdo de `schema.sql` e rode.
2. **Contas:** em *Authentication > Users > Add user*, crie o login de vocês dois (e-mail + senha, marque "Auto confirm"). Depois, em *Authentication > Sign In / Providers*, **desligue "Allow new users to sign up"**. Isso é obrigatório: sem isso, qualquer pessoa com o link poderia criar conta e ver os dados.
3. **Chave:** em *Project Settings > API*, copie a chave **publishable** e cole em `config.js`. Nunca use a `service_role` aqui.
4. **Leitura de comprovante (opcional):** publique a função `supabase/functions/ler-comprovante` (painel *Edge Functions* ou CLI) e crie o secret `ANTHROPIC_API_KEY` com uma chave de console.anthropic.com. É um serviço pago à parte (centavos por comprovante). Sem isso, o app funciona normalmente, só o botão de ler comprovante falha.
5. **Site:** no GitHub, *Settings > Pages > Deploy from a branch > main / (root)*. O endereço será `https://vagteixeira2.github.io/CONTASCOUPLE/`.

## No celular
Abra o endereço e use "Adicionar à tela inicial". No Android (Chrome), o app instalado também aparece no menu Compartilhar de imagens. No iPhone, abra o app e toque em "Ler comprovante".

6. **Compromissos (contas com vencimento):** rode também `schema-compromissos.sql` no SQL Editor.
