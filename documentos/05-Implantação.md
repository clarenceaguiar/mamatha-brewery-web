# Implantação do Software

## Planejamento da implantação

A implantação se dará em duas fases. A primeira do ambiente de homologação, a partir do repositório acadêmico, onde primeiramente serão implementadas as funcionalidades, com validações e aprovações, para posteriormente implantarmos em produção, a partir de um repositório do cliente, onde será o acesso final do cliente.

Ferramentas:

- [GitHub](https://github.com);
- [MongoDB Atlas](https://www.mongodb.com/products/platform);
- [Render](https://render.com/);
- [Uptimerobot](https://uptimerobot.com/);
- [Vercel](https://vercel.com/);
- [name.com](https://www.name.com/).

1ª Fase(Ambiente de Homologação):

- Revisão do código-fonte;
- Configuração do deploy do Back-End no [Render](https://render.com/);
- Acompanhamento do deploy, efetuando testes e ajustes necessários;
- Criação de monitor de acompanhamento do serviço no [Uptimerobot](https://uptimerobot.com/);
- Configuração do deploy do Front-End\* no [Render](https://render.com/);
- Acompanhamento do deploy, efetuando testes e ajustes necessários.

\* Por se tratar de um repositório acadêmico privado, a implementação do Front-End na Vercel se tornou inviável, já que necessita de autorização de acesso da Vercel ao repositório.

2ª Fase(Ambiente de Produção):

- Revisão do código-fonte;
- Espelhamento do repositório para conta do cliente;
- Criação do Banco de Dados final para o cliente no Atlas;
- Ajustes de string de conexão com o novo BD;
- Configuração do deploy do Back-End no [Render](https://render.com/);
- Acompanhamento do deploy, efetuando testes e ajustes necessários;
- Criação de monitor de acompanhamento do serviço no [Uptimerobot](https://uptimerobot.com/);
- Configuração do deploy do Front-End na [Vercel](https://vercel.com/);
- Acompanhamento do deploy, efetuando testes e ajustes necessários;
- Registro de domínio na [name.com](https://www.name.com/);
- Configuração do DNS do domínio no [Render](https://render.com/) e na [Vercel](https://vercel.com/) e redeploy;
- Checagem final.

## Ambientes de acesso da aplicação

### Ambiente de Homologação

A aplicação em ambiente de homologação pode ser acessada através dos links abaixo:<br>
[HomePage - Mamatha Brewery](https://mamathametrics-hml.onrender.com/) <br>
[Login - Mamatha Metrics](https://mamathametrics-hml.onrender.com/login/)

### Ambiente de Produção

A aplicação em ambiente de produção pode ser acessada através dos links abaixo:<br>
[HomePage - Mamatha Brewery](https://mamathabrewery.app/) <br>
[Login - Mamatha Metrics](https://mamathabrewery.app/login/)

## Planejamento de evolução da aplicação

A partir do uso da aplicação pelo cliente, espera-se que sejam idetificadas novas melhorias e implementações que atendam apropriadamente sua necessidade. A equipe de desenvolvimento vislumbrou alguns ajustes que futuramente podem ser implantados como:

- Ajuste automático do estoque a partir de vinculações aos cadastros de produtos e vendas;
- Cadastro de tipos de despesas e formas de pagamento diretamente pelo usuário;
- Integrar o sistema de emissão de notas fiscais do cliente com a parte de vendas da aplicação.
