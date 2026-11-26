# Especificações do Projeto

<span style="color:red">Pré-requisitos: <a href="01-Documentação de Contexto.md"> Documentação de Contexto</a></span>

Definição do problema e ideia de solução a partir da perspectiva do usuário.

## Usuários

| Tipo de Usuário | Descrição                                                         | Responsabilidades                                                                          |
| --------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **Gestor**      | Responsável pela administração dos dados e usuários da aplicação. | Gerenciar dados da aplicação, Cadastrar usuarios e gerar relatórios para controle interno. |

## Arquitetura e Tecnologias

A arquitetura do software está estruturada em termos dos componentes que fazem parte da solução, conforme diagrama abaixo.

![Arquitetura Mamatha Brewery](./img/Diagrama%20arquitetura%20de%20software%20distribuida.drawio.png) <br>
Figura 01: Arquitetura de Software Distribuída - Mamatha Brewery

As tecnologias utilizadas para implementar a solução são:

- `IDEs de desenvolvimento`: Visual Studio Community 2022 e Visual Studio Code;
- `Linguagem de programação do Back-End`: C# com o .NET;
- `Linguagem de programação do Front-End`: JavaScript com React e Vite;
- `Banco de dados`: MongoDB Atlas;
- `Ferramenta de Diagramação`: Lucid.app e Draw.io;
- `Ferramenta de versionamento`: Git;
- `Ferramenta de hospedagem do Repositório`: GitHub;
- `Ferramenta de Gestão de Projeto`: Github Projects;
- `Plataforma para hospedagem da aplicação`: API no Render e Front-End na Vercel.

Integração das ferramentas: <br>
![Diagrama de integração entre as tecnologias utilizadas](./img/Tecnologias%20Utilizadas%20-%20Mamatha.drawio.png) <br>
Figura 02: Diagrama de integração entre as tecnologias utilizadas.

## Project Model Canvas

<img width="1821" height="832" alt="image" src="https://github.com/user-attachments/assets/4ef0783f-f807-4668-bf54-7eff9378bf6f" /> <br>
Figura 03: Project Model Canvas.

## Requisitos

As tabelas que se seguem apresentam os requisitos funcionais e não funcionais que detalham o escopo do projeto. Para determinar a prioridade de requisitos, aplicar uma técnica de priorização de requisitos e detalhar como a técnica foi aplicada.

Para mais informações, consulte os microfundamentos Fundamentos de Engenharia de Software e Engenharia de Requisitos de Software.

### Requisitos Funcionais

| ID     | Descrição do Requisito                                                                                                                                                  | Prioridade |
| ------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------- |
| RF-001 | O sistema deve exibir uma página inicial com informações gerais da empresa, produtos e uma seção para contato                                                           | Alta       |
| RF-002 | O sistema deve permitir a autenticação de usuários internos através de um formulário de login com usuário e senha para acesso à área administrativa                     | Média      |
| RF-003 | O sistema deve apresentar um dashboard principal para gestores com indicadores visuais de vendas, despesas e alertas de estoque baixo                                   | Alta       |
| RF-004 | O sistema deve permitir que o gestor cadastre, visualize, edite e remova insumos do estoque, detalhando informações como tipo, quantidade e custo                       | Alta       |
| RF-005 | O sistema deve permitir que o gestor cadastre, visualize, edite e remova produtos acabados do estoque, registrando informações como lote, data de produção e quantidade | Alta       |
| RF-006 | O sistema deve possibilitar o registro, a consulta, a edição e a exclusão de todas as despesas em geral da cervejaria                                                   | Média      |
| RF-007 | O sistema deve permitir o registro de vendas, detalhando os produtos vendidos, faturamento obtido e atualizando automaticamente o estoque de produtos acabados          | Alta       |
| RF-008 | O sistema deve ser capaz de gerar relatórios de vendas, despesas e estoque, com uma funcionalidade para exportar estes dados para uma planilha no formato Excel         | Baixa      |
| RF-009 | O sistema deve permitir a visualização em tempo real do status atual de cada venda, apresentando informações como: "Aguardando máquina", "Em produção" e "Finalizado"   | Alta       |
| RF-010 | O sistema deve permitir que o gestor cadastre, visualize, edite e remova fornecedores, registrando informações como nome, telefone, CPF ou CNPJ e endereço              | Alta       |
| RF-011 | O sistema deve permitir que o gestor cadastre, visualize, edite e remova clientes, registrando informações como nome, telefone, CPF ou CNPJ e endereço                  | Alta       |

### Requisitos não Funcionais

| ID      | Descrição do Requisito                                                                  | Prioridade |
| ------- | --------------------------------------------------------------------------------------- | ---------- |
| RNF-001 | O sistema deverá ser responsiva, capaz de se adequar em diferentes modelos de telas web | Média      |
| RNF-002 | O sistema deverá ter fácil navegação, de forma que seja manipulado facilmente na web    | Alta       |
| RNF-003 | Deve processar requisições do usuário em no máximo 3s                                   | Alta       |
| RNF-004 | Estar disponível "fulltime", com interrupções para manutenção                           | Média      |
| RNF-005 | Os dados sensíveis de usuários devem ser criptografados                                 | Alta       |

## Restrições

O projeto está restrito pelos itens apresentados na tabela a seguir.

| ID  | Restrição                                                                                                                                                                                        |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 01  | O projeto seguirá os prazos de entrega conforme o andamento do eixo.                                                                                                                             |
| 02  | O projeto terá como foco a distribuição e gestão de dados/informações em ambiente Web.                                                                                                           |
| 03  | O projeto será desenvolvido desde a documentação até a entrega da aplicação pela equipe responsável, não sendo permitido a subcontratação de meios para o desenvolvimento/realização do projeto. |

## Diagrama de Caso de Uso

<img width="1018" height="776" alt="image" src="https://github.com/user-attachments/assets/773e615f-e375-4ebd-8581-5c092e509545" /> <br>
Figura 04: Diagrama de Caso de Uso.

## Projeto da Base de Dados

### Documentação do Banco de Dados MongoDB

Este documento descreve a estrutura e o esquema do banco de dados não relacional utilizado por nosso projeto, baseado em MongoDB. O MongoDB é um banco de dados NoSQL que armazena dados em documentos JSON (ou BSON, internamente), permitindo uma estrutura flexível e escalável para armazenar e consultar dados.

### Esquema do Banco de Dados

#### Coleção: Fornecedores

Armazena as informações dos fornecedores cadastrados.

Estrutura do Documento

```Json
  {
    "id": "string",
    "razaoSocial": "string",
    "nomeFantasia": "string",
    "cnpj": "string",
    "inscricaoMunicipal": "string",
    "endereco": "string",
    "telefone": "string",
    "email": "string",
    "representante": "string",
    "cpfRepresentante": "string",
    "telefoneRepresentante": "string",
    "emailRepresentante": "string",
    "tipoFornecimento": "string",
    "dataRegistro": "DateTime",
  }

```

#### Descrição dos Campos

> - <strong>id:</strong> Identificador único do Fornecedor gerado automaticamente pelo MongoDB.
> - <strong>razaoSocial:</strong> Razão Social da empresa fornecedora.
> - <strong>nomeFantasia:</strong> Nome Fantasia da empresa fornecedora.
> - <strong>cnpj:</strong> Cadastro Nacional da Pessoa Jurídica da empresa fornecedora.
> - <strong>inscricaoMunicipal:</strong> Inscrição Municipal da empresa fornecedora.
> - <strong>endereco:</strong> Endereço da empresa fornecedora.
> - <strong>telefone:</strong> Telefone de contato da empresa fornecedora.
> - <strong>email:</strong> Email de contato da empresa fornecedora.
> - <strong>representante:</strong> Nome do representante comercial da empresa fornecedora.
> - <strong>cpfRepresentante:</strong> CPF do representante comercial da empresa fornecedora.
> - <strong>telefoneRepresentante:</strong> Telefone do representante comercial da empresa fornecedora.
> - <strong>emailRepresentante:</strong> Email do representante comercial da empresa fornecedora.
> - <strong>tipoFornecimento:</strong> Tipo de fornecimento oferecido pela empresa fornecedora.
> - <strong>dataRegistro:</strong> Data de registro da empresa fornecedora no sistema.

#### Coleção: Cliente

Armazena as informações dos clientes cadastrados.

Estrutura do Documento

```Json
  {
    "id": "string",
    "Cliente": "string",
    "CPF_CNPJ": "string",
    "Endereço": "string",
    "Telefone": "string",
  }

```

#### Descrição dos Campos

> - <strong>id:</strong> Identificador único do cliente gerado automaticamente pelo MongoDB.
> - <strong>Cliente:</strong> Nome do cliente comprador(Pessoa ou Empresa).
> - <strong>CPF_CNPJ:</strong> Dados da Empresa compradora ou Pessoa.
> - <strong>Endereço:</strong> Endereço do cliente.
> - <strong>Telefone:</strong> Telefone do cliente).

#### Coleção: Insumos

Armazena as informações dos insumos cadastrados.

Estrutura do Documento

```Json
  {
    "id": "string",
    "nome": "string",
    "tipo": "string",
    "descrição": "string",
    "quantidade": "string",
    "validade": "DateTime",
    "dataRegistro": "DateTime"
  }

```

#### Descrição dos Campos

> - <strong>id:</strong> Identificador único do Insumo gerado automaticamente pelo MongoDB.
> - <strong>nome:</strong> Nome do insumo.
> - <strong>tipo:</strong> Tipo do insumo.
> - <strong>descrição:</strong> Descrição do insumo.
> - <strong>quantidade:</strong> Quantidade de insumo.
> - <strong>validade:</strong> Validade do insumo.
> - <strong>dataRegistro:</strong> Data de registro do insumo.

#### Coleção: Produtos

Armazena as informações dos produtos cadastrados.

Estrutura do Documento

```Json
  {
    "id": "string",
    "lote": "string",
    "nome": "string",
    "tipo": "string",
    "descrição": "string",
    "quantidade": "string",
    "validade": "DateTime",
    "dataRegistro": "DateTime"
  }

```

#### Descrição dos Campos

> - <strong>id:</strong> Identificador único do produto gerado automaticamente pelo MongoDB.
> - <strong>lote:</strong> Código do lote de produção.
> - <strong>nome:</strong> Nome do produto.
> - <strong>tipo:</strong> Tipo do produto.
> - <strong>descrição:</strong> Descrição do produto.
> - <strong>quantidade:</strong> Quantidade produzida.
> - <strong>validade:</strong> Validade do produto.
> - <strong>dataRegistro:</strong> Data de registro do produto.

#### Coleção: Vendas

Armazena as informações das vendas

Estrutura do Documento

```Json
{
  "id": "string",
  "data_venda": "string",
  "cliente_id": "string",
  "vendedor_id": "string",
  "transportador_id": "string",
  "produtos": [
    {
      "produto_id": "string",
      "quantidade": "string",
      "preco_unitario": "string",
      "desconto": "string"
    }
  ],
  "informacoes_financeiras": {
    "forma_pagamento": "string",
    "prazo": "string",
    "valor_total": "string"
  },
  "status": "string"
}
```

#### Descrição dos Campos

> - <strong>id:</strong> Identificador único da venda gerado automaticamente pelo MongoDB.
> - <strong>data_venda:</strong> Data em que a venda foi realizada.
> - <strong>cliente_id:</strong> ID do cliente que fez a compra, referenciando a tabela de clientes.
> - <strong>vendedor_id:</strong> ID do vendedor responsável pela venda, referenciando a tabela de usuários.
> - <strong>transportador_id:</strong> ID da empresa transportadora, referenciando a tabela de fornecedores.
> - <strong>produtos:</strong> Lista de produtos incluídos na venda.
> - <strong>informacoes_financeiras:</strong> Objeto com dados financeiros da transação.
> - <strong>status:</strong> Situação atual da venda (por exemplo, "Em produção" ou "Finalizado").

#### Coleção: Despesas

Armazena as informações das Despesas lançadas.

Estrutura do Documento

```Json
  {
    "id": "string",
    "descricao": "string",
    "valor": "string",
    "data_despesa": "Datetime",
    "id_fornecedor": "string",
    "forma_pagamento": "string",
    "status_pagamento": "string",
    "data_vencimento": "Datetime",
    "data_pagamento": "Datetime",
    "numero_nota": "string",
    "observacoes": "string"
  }

```

#### Descrição dos Campos

> - <strong>id:</strong> Identificador único da despesa gerado automaticamente pelo MongoDB.
> - <strong>descricao:</strong> Descrição da despesa. (Energia Elétrica, Aluguel, Insumos, etc.).
> - <strong>valor:</strong> Qual o valor em Real da despesa.
> - <strong>data_despesa:</strong> Data em que a despesa foi lançada/registrada no sistema.
> - <strong>id_fornecedor:</strong> Id do Fornecedor referente a despesa, caso tenha.
> - <strong>forma_pagamento:</strong> Meio pelo qual será ou foi paga a despesa.
> - <strong>status_pagamento:</strong> Situação atual da despesa (pendente, paga, atrasada, etc.)
> - <strong>data_vencimento:</strong> Data limite para pagamento da despesa. Usado para controle de fluxo de caixa e avisos de contas a pagar.
> - <strong>data_pagamento:</strong> Data efetiva em que o pagamento foi realizado. Pode ficar vazio (null) até que a despesa seja quitada.
> - <strong>numero_nota:</strong> Número da nota fiscal ou documento fiscal relacionado à despesa.
> - <strong>observacoes:</strong> Campo livre para registrar observações adicionais.

### Coleção: Users

Armazena as informações dos Usuários do sistema.

Estrutura do Documento

```Json
 {
    "id": "00aaa0aaa00a0a0a0aa00000",
    "name": "string",
    "email": "string",
    "password": "string",
    "phone": "string",
    "role": "string"
  }
```

#### Descrição dos Campos

> - <strong>\_id:</strong> Identificador único do usuário gerado automaticamente pelo MongoDB.
> - <strong>name:</strong> Nome do usuário cadastrado no sistema.
> - <strong>email:</strong> Email do usuário cadastrado no sistema utilizado para login.
> - <strong>password:</strong> Senha do usuário cadastrado no sistema utilizado para login.
> - <strong>phone:</strong> Número de telefone do usuário cadastrado no sistema.
> - <strong>role:</strong> Tipo de usuário cadastrado no sistema(admin ou user).

## Planejamento das Sprints

### Sprint 1

![Kanban Sprint 1](./img/print_kanban_sprint1.png) </br>
Figura 05: Kanban da Sprint 1

Responsabilidades individuais:

- `Clarence:` Kanban, Wireframes, Procuração NIT, Ata da Sprint, Arquitetura e Tecnologias e Projeto da Base de Dados relacionado cadastro de Fornecedores.
- `Douglas:` Restrições, Usuários e Projeto da Base de Dados relacionado cadastro de Despesas.
- `Estevão:` Introdução, Requisitos Funcionais e Não Funcionais, Preenchimento do Project Model Canvas e Projeto da Base de Dados relacionado cadastro de Estoques.
- `Gabriel Mendonça:` Relação com Extensão Universitária, Descrição do Parceiro, Desenho do Diagrama de Casos de Uso e Projeto da Base de Dados relacionado cadastro de Usuários.
- `Gabriel Pinto:` Problema, Objetivos e Projeto da Base de Dados relacionado cadastro de Vendas.
- `Guilherme:` Justificativa, Projeto da Base de Dados relacionado cadastro de Clientes e Apresentação Inicial do Projeto.

### Sprint 2

![Kanban Sprint 2](./img/print_kanban_sprint2.png) </br>
Figura 06: Kanban da Sprint 2

Responsabilidades individuais:

- `Clarence:` Kanban, Ata da Sprint, Desenvolvimento do Front-End, plano de testes e registro de testes da página de visualização do estoque de produtos.
- `Douglas:` Desenvolvimento do Front-End, plano de testes e registro de testes da página de cadastro de produtos no estoque.
- `Estevão:` Desenvolvimento do Front-End, plano de testes e registro de testes da página de visualização dos usuários cadastrados.
- `Gabriel Mendonça:` Desenvolvimento do Back-End, plano de testes e registro de testes do funcionamento do login, usuários e produtos.
- `Gabriel Pinto:` Desenvolvimento do Front-End, plano de testes e registro de testes da página de cadastro de usuários.
- `Guilherme:` Desenvolvimento do Front-End, plano de testes e registro de testes da página de login.

- ### Sprint 3

![Imagem do WhatsApp de 2025-09-29 à(s) 10 49 40_2af53cff](https://github.com/user-attachments/assets/5ecb4349-01ec-41d5-a589-30fad617a295)</br>
Figura 07: Kanban da Sprint 3

Responsabilidades individuais:

- `Clarence:` Back-End - Fornecedores; Front-End - lista de Clientes; Atualização do Kanban.
- `Douglas:` Back-End - Insumos; Front-End - lista de Insumos; Apresentação da Sprint.
- `Estevão:` Front-End - cadastro de Clientes; Back-End Clientes; Ata intermediária da Sprint.
- `Gabriel Mendonça:` Front-End - cadastro de Fornecedores; Front-End - lista de Fornecedores; Navegação entre as telas.
- `Gabriel Pinto:` Front-End - cadastro de Vendas; Front-End - cadastro de Insumos; Análise da Hospedagem.
- `Guilherme:` Back-End Vendas; Front-End - lista de Vendas; Registro das contribuições.

- ### Sprint 4

![Imagem do WhatsApp de 2025-11-16 à(s) 13 13 19_42832658](https://github.com/user-attachments/assets/655d68b5-2636-4470-83e6-7df74bbb0ef3) <br>
Figura 08: Kanban da Sprint 4

Responsabilidades individuais:

- `Clarence:` Front-End- cadastro de despesas;Implementação da Hospedagem;Registro de testes da página -Listagem de Despesas.
- `Douglas:` Front-End - lista de Despesas;Front-End - Dashboard com integração;Registro de testes do Back-End de Despesas.
- `Estevão:` Front-End - HomePage;Registro de testes do Menu por usuário.
- `Gabriel Mendonça:` Configuração dos acessos dos usuários conforme perfil;Ata intermediária da Sprint;Registro de testes da LandingPage.
- `Gabriel Pinto:` Back-End Despesas;Registro de testes da página para Cadastro de despesas.
- `Guilherme:` Registro das contribuições;Atualização do Kanban;Registro de testes da página DashBoard.

### Sprint 5

![Kanban Sprint 5](./img/print_kanbam_sprint5.png) <br>
Figura 09: Kanban da Sprint 5

Responsabilidades individuais:

- `Clarence:` Documentação do PROEX e Termo de Avaliação do Projeto.
- `Douglas:` Apresentação para mostra de extensão e apresentação final.
- `Estevão:` Termo Marco de Entrega (Homologação e Implantação).
- `Gabriel Mendonça:` Ata de reunião com parceiro para entrega final.
- `Gabriel Pinto:` Vídeo de apresentação da aplicação.
- `Guilherme:` Apresentação para mostra de extensão e vídeo de feedback do parceiro.
