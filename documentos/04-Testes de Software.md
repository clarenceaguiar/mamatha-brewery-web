# Planos de Testes de Software

Casos de testes utilizados na realização da verificação e validação da aplicação. Apresenta cenários de testes que demonstram os requisitos sendo satisfeitos bem como o tratamento de erros (robustez da aplicação).

### Tipo de Teste
- **Sucesso**: Tem o objetivo de verificar se as funcionalidades funcionam corretamente.
- **Insucesso**: Tem o objetivo de verificar se o sistema trata erros de maneira correta.

Os casos de teste de sucesso são identificados por CT - xxx - S e os casos de testes de insucesso são identificados por CT - xxx - I + sequencial de insucesso.

### ETAPA 2

<table>
  <tr>
    <th colspan="2" width="1000">CT-002 - S<br>Login com credenciais válidas</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se um usuário pode fazer login com sucesso utilizando credenciais válidas.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Guilherme Henrique Martins Pereira</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-002	O sistema deve permitir a autenticação de usuários internos através de um formulário de login com usuário e senha para acesso à área administrativa
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Acessar tela de login.<br>
      2. Inserir email válido<br>
      3. Inserir a senha válida.<br>
      4. Clicar no botão "LOGAR".
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Email:</strong>Utilizar o email cadastrado<br>
      - <strong>Senha:</strong>Utilizar senha cadastrada 
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve mostrar o token gerado armazenado no localstorage do navegador do usuário</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-002 - S2<br>Login com credenciais válidas (BACKEND)</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se um usuário pode fazer login com sucesso utilizando credenciais válidas.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-002 O sistema deve permitir a autenticação de usuários internos através de um formulário de login com usuário e senha para acesso à área administrativa</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Inicializar a API.<br>
      2. Utilizar o postman para fazer o login com usuário e senha cadastrados.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Email:</strong>Utilizar o email cadastrado<br>
      - <strong>Senha:</strong>Utilizar senha cadastrada 
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O postman deve mostrar o token gerado.</td>
  </tr>
</table>

  
<table>
  <tr>
    <th colspan="2" width="1000">CT-002 - I01<br>Login com credenciais inválidas</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica o tratamento de credenciais inválidas no login.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Guilherme Henrique Martins Pereira</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-002	O sistema deve permitir a autenticação de usuários internos através de um formulário de login com usuário e senha para acesso à área administrativa</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Acessar tela de login.<br>
      2. Inserir email inválido<br>
      3. Inserir senha inválida.<br>
      4. Clicar no botão "LOGAR".
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
     - <strong>Email:</strong>Utilizar email que não foi cadastrado<br>
      - <strong>Senha:</strong>Utilizar senha que não foi cadastrada 
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar a mensagem "Email ou senha inválidos!".</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-002 - I02<br>Login com credenciais inválidas (BACKEND)</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica o tratamento de credenciais inválidas no login.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-002 O sistema deve permitir a autenticação de usuários internos através de um formulário de login com usuário e senha para acesso à área administrativa</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Inicializar a API.<br>
      2. Utilizar o postman para fazer o login com usuário e senha cadastrados.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
     - <strong>Email:</strong>Utilizar email que não foi cadastrado<br>
      - <strong>Senha:</strong>Utilizar senha que não foi cadastrada 
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O postman deve mostrar erro 401.</td>
  </tr>
</table>


<table>
  <tr>
    <th colspan="2" width="1000">CT-005 - S<br>Visualizar, editar e excluir item de estoque de produtos</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se um usuário pode acessar a página de visualização do estoque de produtos, editar os itens e excluir algum item.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Clarence Silva Aguiar</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-005: O sistema deve permitir que o gestor cadastre, visualize, edite e remova produtos acabados do estoque, registrando informações como lote, data de produção e quantidade</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link "produtos" do menu e selecionar "visualizar".<br>
      4. Visualizar a página com o estoque dos produtos registrados.<br>
      5. Clicar no ícone do lápis de um dos itens listados e editar as informações no modal aberto.<br>
      6. Clicar em salvar e visualizar a alteração efetuada na tabela do estoque dos produtos.<br>
      7. Clicar no ícone da lixeirinha de um dos itens listados e confirmar a exclusão no modal aberto.<br>
      8. Visualizar a exclusão do item na tabela do estoque dos produtos.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Quantidade:</strong> Alterar a quantidade do produto cadastrado<br>
      - <strong>Validade:</strong> Alterar a data de validade do produto cadastrado
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve permitir a visualização do estoque de produtos cadastrados, a edição dos dados de algum cadastro e a exclusão de algum item cadastrado.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-005 - S02<br>Cadastro de produtos com dados validos</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste valida o cadastro de um produto com sucesso quando todos os dados do formulário são preenchidos corretamente.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Douglas Rodrigues Araujo</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-005: O sistema deve permitir que o gestor cadastre, visualize, edite e remova produtos acabados do estoque, registrando informações como lote, data de produção e quantidade</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
     <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link "produtos" do menu e selecionar "visualizar".<br>
      4. Visualizar a página com o estoque dos produtos registrados.<br>
      5. Clicar no ícone de "mais" referente à cadastro de produto.<br>
      6. Preencher os dados do produto.<br>
      7. Clicar em Salvar<br>
      8. Clicar em confirmar para salvar o cadastro do produto.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Nome:</strong> Aurora Dourada<br>
      - <strong>Descrição:</strong> Uma cerveja artesanal de coloração âmbar dourada, com espuma cremosa e aroma marcante de malte caramelizado.<br>
      - <strong>Lote:</strong> L014<br>
      - <strong>Tipo:</strong> A<br>
      - <strong>Quantidade:</strong> 70<br>
      - <strong>Data de registro:</strong> 18/09/2025<br>
      - <strong>Data Validade:</strong> 25/11/2025
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve exibir a mensagem "Produto salvo com sucesso!" e limpar o formulário. O produto deve ser persistido no banco de dados e estar disponível na listagem de produtos.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-005 - S03<br>Cadastrar, visualizar, editar e excluir item do estoque de produtos (BACKEND)</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se o backend está respondendo as operações de CRUD corretamente.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-005: O sistema deve permitir que o gestor cadastre, visualize, edite e remova produtos acabados do estoque, registrando informações como lote, data de produção e quantidade</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Inicializar a API.<br>
      2. Utilizar o postman para fazer o login com usuário e senha cadastrados.<br>
      3. Adicionar token gerado no cabeçalho da requisição.<br>
      4. Fazer uma requisiçao do tipo GET para buscar os produtos no estoque.<br>
      5. Fazer uma requisição do tipo PUT para editar dados de um produto pelo id.<br>
      6. Fazer uma requisição do tipo DELETE para deletar um produto pelo id.<br>
      7. Fazer uma requisição do tipo POST para cadastrar um produto no banco de dados.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Create:</strong> Criar um produto no banco de dados.<br>
      - <strong>Read:</strong> Buscar produtos no banco de dados.<br>
      - <strong>Update:</strong> Alterar o nome do produto cadastrado.<br>
      - <strong>Delete:</strong> Deletar produto cadastrado.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve permitir cadastrar, visualizar editar e excluir produtos no estoque.</td>
  </tr>
</table>


<table>
  <tr>
    <th colspan="2" width="1000">CT-005 - I01<br>Edição de cadastro de produto com informação inválida</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica o tratamento de informação inválida na edição de produto cadastrado.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Clarence Silva Aguiar</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-005: O sistema deve permitir que o gestor cadastre, visualize, edite e remova produtos acabados do estoque, registrando informações como lote, data de produção e quantidade</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link "produtos" do menu e selecionar "visualizar".<br>
      4. Visualizar a página com o estoque dos produtos registrados.<br>
      5. Clicar no ícone do lápis de um dos itens listados.<br>
      6. Alterar o campo "Validade" para uma data inválida.<br>
      7. Clicar em salvar.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Validade:</strong> Colocar uma data inválida
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar a mensagem de erro por conteúdo inválido.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-005 - I02<br>Cadastro de produto com dados incompletos</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica o tratamento de erro quando os campos obrigatórios do produto não são preenchidos.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Douglas Rodrigues Araujo</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-005: O sistema deve permitir que o gestor cadastre, visualize, edite e remova produtos acabados do estoque, registrando informações como lote, data de produção e quantidade</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
     <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link "produtos" do menu e selecionar "visualizar".<br>
      4. Visualizar a página com o estoque dos produtos registrados.<br>
      5. Clicar no ícone de "mais" referente à cadastro de produto.<br>
      6. Preencher os dados, mas deixando o campo quantidade em branco.<br>
      7. Clicar em Salvar
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Nome:</strong> Aurora Dourada<br>
      - <strong>Descrição:</strong> Uma cerveja artesanal de coloração âmbar dourada, com espuma cremosa e aroma marcante de malte caramelizado.<br>
      - <strong>Lote:</strong> L014<br>
      - <strong>Tipo:</strong> A<br>
      - <strong>Quantidade:</strong> (Deixar em branco) <br>
      - <strong>Data de registro:</strong> 18/09/2025<br>
      - <strong>Data Validade:</strong> 25/11/2025
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve exibir a mensagem "Por favor, preencha todos os campos antes de continuar." e não deve permitir seguir com o cadastro.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-005 - I03<br>Cadastrar, visualizar, editar e excluir item do estoque de produtos com infomações inválidas (BACKEND)</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica o tratamento de informação inválida no backend.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-005: O sistema deve permitir que o gestor cadastre, visualize, edite e remova produtos acabados do estoque, registrando informações como lote, data de produção e quantidade</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Inicializar a API.<br>
      2. Utilizar o postman para fazer o login com usuário e senha cadastrados.<br>
      3. Adicionar token gerado no cabeçalho da requisição.<br>
      4. Fazer uma requisiçao do tipo GET para buscar os produtos no estoque.<br>
      5. Fazer uma requisição do tipo PUT para editar dados de um produto pelo id.<br>
      6. Fazer uma requisição do tipo DELETE para deletar um produto pelo id.<br>
      7. Fazer uma requisição do tipo POST para cadastrar um produto no banco de dados.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Create:</strong> Retornar erro ao tentar criar um produto com campos inválidos no banco de dados.<br>
      - <strong>Read:</strong>Erro ao buscar produtos com uma url incorreta.<br>
      - <strong>Update:</strong> Erro ao alterar produtos que não existem no banco de dados.<br>
      - <strong>Delete:</strong> Erro ao deletar produtos que não existem no banco de dados.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar a mensagem de erro por conteúdo inválido.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-012 - S<br>Cadastro de Usuário com dados válidos</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se um usuário pode ser cadastrado com sucesso utilizando dados válidos no formulário de cadastro.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel de Oliveira Pinto</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td> Nenhum </td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Acessar a tela de cadastro de usuário.<br>
      2. Inserir um nome válido.<br>
      3. Selecionar um perfil válido (Administrador ou Usuário).<br>
      4. Inserir um e-mail válido.<br>
      5. Inserir um telefone válido.<br>
      6. Inserir uma senha válida.<br>
      7. Repetir a senha corretamente.<br>
      8. Clicar no botão SALVAR.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Nome:</strong> João da Silva<br>
      - <strong>Perfil:</strong> Administrador<br>
      - <strong>Email:</strong> joao.silva@email.com<br>
      - <strong>Telefone:</strong> 31999998888<br>
      - <strong>Senha:</strong> 123456 <br>
      - <strong>Repetir Senha:</strong> 123456
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve exibir a mensagem "Usuário cadastrado com sucesso!" e limpar o formulário. O usuário deve ser persistido no banco de dados e estar disponível na listagem de usuários.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-012 - I01<br>Cadastro de Usuário com senhas divergentes</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica o tratamento de erro quando o usuário tenta se cadastrar informando senhas diferentes nos campos "Senha" e "Repetir senha".</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel de Oliveira Pinto</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td> Nenhum </td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Acessar a tela de cadastro de usuário.<br>
      2. Inserir um nome válido.<br>
      3. Selecionar um perfil válido (Administrador ou Usuário).<br>
      4. Inserir um e-mail válido.<br>
      5. Inserir um telefone válido.<br>
      6. Inserir uma senha válida.<br>
      7. Inserir uma senha diferente no campo Repetir senha.<br>
      8. Clicar no botão SALVAR.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Nome:</strong> Maria Souza<br>
      - <strong>Perfil:</strong> Usuário<br>
      - <strong>Email:</strong> maria.souza@email.com<br>
      - <strong>Telefone:</strong> 31988887777<br>
      - <strong>Senha:</strong> 123456 <br>
      - <strong>Repetir Senha:</strong> 654321
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve exibir a mensagem "As senhas não coincidem!" e não deve permitir o cadastro do usuário no sistema.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-012 - S02<br>Visualizar, editar e excluir usuários</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se é possível acessar a página de visualização de usuários, editar e excluir algum usuário cadastrado</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Estevão Cota</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td> Nenhum </td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link "usuários" do menu.<br>
      4. Visualizar a página com a lista de usuários cadastrados<br>
      5. Clicar no ícone do lápis de um dos usuários listados e editar as informações no modal aberto.<br>
      6. Clicar em Salvar Alterações e visualizar a alteração efetuada na tabela de usuários.<br>
      7. Clicar no ícone da lixeirinha de um dos usuários listados e confirmar a exclusão no modal aberto.<br>
      8. Visualizar a exclusão do usuário na tabela.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Nome:</strong> Alterar o nome do usuário cadastrado<br>
      - <strong>E-mail:</strong> Alterar o e-mail do usuário cadastrado
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve permitir a visualização dos usuários cadastrados, a edição dos dados de algum cadastro e a exclusão de algum usuário cadastrado.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-012 - I02<br>Edição de cadastro de usuários com informação inválida</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica o tratamento de informação inválida na edição de usuário cadastrado.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Estevão Cota</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td> Nenhum </td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link "usuários" do menu.<br>
      4. Visualizar a página com a lista de usuários cadastrados<br>
      5. Clicar no ícone do lápis de um dos usuários listados.<br>
      6. Alterar o campo "Email" para um texto qualquer que não contenha "@".<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>E-mail:</strong> Colocar um e-mail inválido
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar a mensagem de erro por conteúdo inválido.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-012 - S03<br>Cadastrar, visualizar, editar e excluir usuários (BACKEND)</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se o backend está respondendo as operações de CRUD corretamente.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>Nenhum</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Inicializar a API.<br>
      2. Utilizar o postman para fazer o login com usuário e senha cadastrados.<br>
      3. Adicionar token gerado no cabeçalho da requisição.<br>
      4. Fazer uma requisiçao do tipo GET para buscar usuários no estoque.<br>
      5. Fazer uma requisição do tipo PUT para editar dados de um usuário pelo id.<br>
      6. Fazer uma requisição do tipo DELETE para deletar um usuário pelo id.<br>
      7. Fazer uma requisição do tipo POST para cadastrar um usuário no banco de dados.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Create:</strong> Criar um usuário no banco de dados.<br>
      - <strong>Read:</strong> Buscar usuários no banco de dados.<br>
      - <strong>Update:</strong> Alterar o nome do usuário cadastrado.<br>
      - <strong>Delete:</strong> Deletar usuário cadastrado.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve permitir cadastrar, visualizar editar e excluir usuários.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-012 - I03<br>Cadastrar, visualizar, editar e excluir usuários com infomações inválidas (BACKEND)</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica o tratamento de informação inválida no backend.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>Nenhum</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Inicializar a API.<br>
      2. Utilizar o postman para fazer o login com usuário e senha cadastrados.<br>
      3. Adicionar token gerado no cabeçalho da requisição.<br>
      4. Fazer uma requisiçao do tipo GET para buscar os usuários no estoque.<br>
      5. Fazer uma requisição do tipo PUT para editar dados de um usuário pelo id.<br>
      6. Fazer uma requisição do tipo DELETE para deletar um usuário pelo id.<br>
      7. Fazer uma requisição do tipo POST para cadastrar um usuário no banco de dados.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Create:</strong> Retornar erro ao tentar criar um usuário com campos inválidos no banco de dados.<br>
      - <strong>Read:</strong>Erro ao buscar usuários com uma url incorreta.<br>
      - <strong>Update:</strong> Erro ao alterar usuários que não existem no banco de dados.<br>
      - <strong>Delete:</strong> Erro ao deletar usuários que não existem no banco de dados.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar a mensagem de erro por conteúdo inválido.</td>
  </tr>
</table>

### ETAPA 3

<table>
  <tr>
    <th colspan="2" width="1000">CT-004 - S01<br>Visualizar, editar e excluir item de estoque de insumos.</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste valida se as funcionalidades de edição e exclusão estão operando corretamente, permitindo a edição do produto ao clicar no ícone de lápis e removendo os insumos do sistema ao acionar o ícone de lixeira.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Douglas Rodrigues Araujo</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-004: O sistema deve permitir que o gestor cadastre, visualize, edite e remova insumos do estoque, detalhando informações como tipo, quantidade e custo</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
     <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link "insumos" do menu.<br>
      4. Visualizar a página com o estoque dos insumos registrados.<br>
      5. Clicar no ícone do lápis de um dos itens listados e editar as informações no modal aberto.<br>
      6. Clicar em salvar e visualizar a alteração efetuada na tabela do estoque dos insumos.<br>
      7. Clicar no ícone da "lixeirinha" de um dos itens listados e confirmar a exclusão no modal aberto.<br>
      8. Visualizar a exclusão do item na tabela do estoque de insumos.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Valor:</strong> Altera o valor do Insumo cadastrado.<br>
      - <strong>Descrição:</strong> Alterar descrição do Insumo cadastrado. 
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve permitir a visualização do estoque de insumos cadastrados, a edição dos dados de algum cadastro e a exclusão de algum item cadastrado.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-004 - I01<br>Edição do cadastro de insumo com informação inválida.</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste valida se o sistema trata corretamente informações inválidas inseridas durante o processo de edição de um insumo já cadastrado.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Douglas Rodrigues Araujo</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-004: O sistema deve permitir que o gestor cadastre, visualize, edite e remova insumos do estoque, detalhando informações como tipo, quantidade e custo</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
     <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link "insumos" do menu.<br>
      4. Visualizar a página com o estoque dos insumos registrados.<br>
      5. Clicar no ícone do lápis de um dos itens listados e editar as informações no modal aberto.<br>
      6. Vamos deixar o campo quantidade como zerado.<br>
      7. Clicar em salvar e aguardar a sinalização de que o campo deve ser preenchido. 
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Quantidade:</strong> Vamos deixar o campo vazio.<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve retornar uma mensagem como "Preencha este campo." em baixo do campo pendente. </td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-004 - S03 <br>Cadastrar novo insumo</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se é possível cadastrar um novo Insumo</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel de Oliveira Pinto</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-004	sistema deve permitir o cadastro de novos insumos informando nome, tipo, descrição, quantidade, fornecedor, valor unitário, validade e data de registro.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link Insumos do menu.<br>
      4. Clicar no botão Cadastrar Insumo.<br>
      5. Preencher todos os campos obrigatórios do formulário.<br>
      6. Clicar no botão Salvar.<br>
      7. No modal de confirmação exibido, clicar em Confirmar.<br>
      8. Verificar se a mensagem “Insumo cadastrado com sucesso!” é exibida.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Nome:</strong> Preencher o campo nome<br>
      - <strong>Tipo:</strong> Selecionar o tipo de insumo<br>
      - <strong>Descrição:</strong> Preencher a descrição do insumo<br>
      - <strong>Quantidade:</strong> Preencher a quantidade<br>
      - <strong>Fornecedor:</strong> Preencher o fornecedor do insumo<br>
      - <strong>Valor Unitário:</strong> Preencher o valor unitário<br>
      - <strong>Validade:</strong>Preencher a data de validade do insumo<br>
      - <strong>Data de Registro:</strong> Preencher a data de registro do insumo<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve permitir o cadastro de um novo Insumo.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-007 - S01 <br>Cadastro de vendas</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se é possível cadastrar uma nova venda</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Guilherme Henrique</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-007	O sistema deve permitir o registro de vendas, detalhando os produtos vendidos, faturamento obtido e atualizando automaticamente o estoque de produtos acabados</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link "Vendas" do menu.<br>
      4. Visualizar a página com a lista de vendas cadastradas<br>
      5. Clicar no ícone "mais" no canto superior da tela.<br>
      6. Preencher todos os campos.<br>
      7. Clicar em salvar e aguardar a mensagem de confirmação no canto direio inferior da tela.<br>
      8. Visualizar a inclusão na tela anterior, clicando na seta de voltar.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Data:</strong> Preencher a data da venda<br>
      - <strong>Nome:</strong> Preencher o nome do cliente<br>
      - <strong>Produto:</strong> Preencher o nome do produto<br>
      - <strong>Quantidade:</strong> Preencher a quantidade<br>
      - <strong>Preço unitário:</strong> Preencher o preço unitário do produto<br>
      - <strong>Desconto:</strong> Preencher o desconto sobre a venda<br>
      - <strong>Forma de pagamento:</strong>Escolher a forma de pagamento<br>
      - <strong>Valor Total:</strong> Preencher o valor total da venda<br>
      - <strong>Vendedor:</strong> Preencher o vendedor responsável pela venda<br>
      - <strong>Transportadora:</strong> Preencher o nome da trasnportadora<br>
      - <strong>Unidade:</strong> Selecionar a unidade de medida do produto <br>
      - <strong>Status:</strong> Selecionar o status da venda<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve permitir o cadastro de uma nova venda.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-010 - S<br>Visualizar, editar e excluir item de fornecedores pelo Swagger do Backend</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se é possível listar os fornecedores através do Swagger do Backend.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Clarence Silva Aguiar</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-010: O sistema deve permitir que o gestor cadastre, visualize, edite e remova fornecedores, registrando informações como nome, telefone, CPF ou CNPJ e endereço.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o Visual Studio 2022 e acessar o Swagger da API.<br>
      2. No Swagger, clicar em "Fornecedores", "GET", "Try it out" e "Execute".<br>
      3. Verificar o "server response" e visualizar a listagem dos fornecedores registrados.<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Sem dado</strong> Apenas visualização.<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve permitir a visualização os fornecedores cadastrados no banco de dados usando o Swagger da API</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-010 - I01<br>Edição de cadastro de fornecedor com informação inválida pelo Swagger da API</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica o tratamento de informação inválida na edição de fornecedor cadastrado.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Clarence Silva Aguiar</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-010: O sistema deve permitir que o gestor cadastre, visualize, edite e remova fornecedores, registrando informações como nome, telefone, CPF ou CNPJ e endereço.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir o Visual Studio 2022 e acessar o Swagger da API.<br>
      2. No Swagger, clicar em "Fornecedores", "PUT", "Try it out", preencher o ID de um dos fornecedores, alterar o tipo para uma string e clicar em "Execute".<br>
      3. Verificar o "server response" e visualizar o erro apresentado devido ao tipo ser um campo enum e não aceitar string.<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Tipo:</strong> Colocar um texto entre aspas no campo.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar a mensagem de erro por conteúdo inválido.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-010 - S02<br>Cadastrar, visualizar, editar e excluir fornecedores</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se um usuário pode acessar a página de visualização de fornecedores, cadastrar editar e excluir os fornecedores.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-010: O sistema deve permitir que o gestor cadastre, visualize, edite e remova fornecedores, registrando informações como nome, telefone, CPF ou CNPJ e endereço</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link "fornecedores" do menu.<br>
      4. Visualizar a página com a lista dos fornecedores registrados.<br>
      5. Clicar no ícone de "mais" referente à cadastro de fornecedores.<br>
      6. Preencher os dados do fornecedor.<br>
      7. Clicar em Salvar<br>
      8. Clicar em confirmar para salvar o cadastro do fornecedor.<br>
      9. Clicar no ícone do lápis de um dos fornecedores listados e editar as informações no modal aberto.<br>
      10. Clicar em salvar e visualizar a alteração efetuada na tabela de fornecedores.<br>
      11. Clicar no ícone da lixeirinha de um dos fornecedores listados e confirmar a exclusão no modal aberto.<br>
      12. Visualizar a exclusão do fornecedor na tabela de fornecedores.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>CREATE:</strong> Cadastrar um novo fornecedor.<br>
      - <strong>UPDATE:</strong> Atualizar informações de um fornecedor cadastrado.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve permitir a visualização de fornecedores cadastrados, cadastro de novos fornecedores, edição dos dados de algum cadastro e a exclusão de algum fornecedor cadastrado.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-010 - I02<br>Edição e cadastro de fornecedor com informação inválida</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica o tratamento de informação inválida na edição de fornecedor cadastrado e cadastro de um fornecedor.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-010: O sistema deve permitir que o gestor cadastre, visualize, edite e remova fornecedores, registrando informações como nome, telefone, CPF ou CNPJ e endereço</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link "fornecedores" do menu.<br>
      4. Visualizar a página com os fornecedores registrados.<br>
      5. Clicar no ícone de "mais" referente à cadastro de fornecedores.<br>
      6. Preencher os dados, mas deixando o campo CNPJ em branco.<br>
      7. Clicar em Salvar.<br>
      8. Clicar no ícone do lápis de um dos fornecedores listados.<br>
      9. Não preencher o campo "CNPJ".<br>
      10. Clicar em salvar.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>CNPJ:</strong> Deixar CNPJ em branco para cadastrado.<br>
      - <strong>CNPJ:</strong> Deixar de preencher campo na edição.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar a mensagem de erro por conteúdo inválido.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-011 - S<br>Visualizar, pesquisar, editar e excluir item de clientes</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se um usuário pode acessar a página de visualização de clientes, pesquisar termos, editar os itens e excluir algum item.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Clarence Silva Aguiar</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-011: O sistema deve permitir que o gestor cadastre, visualize, edite e remova clientes, registrando informações como nome, telefone, CPF ou CNPJ e endereço.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link "clientes" do menu lateral.<br>
      4. Visualizar a página com os clientes registrados.<br>
      5. Clicar no ícone do lápis de um dos itens listados e editar as informações no modal aberto.<br>
      6. Clicar em salvar e visualizar a alteração efetuada na tabela de clientes.<br>
      7. Clicar no ícone da lixeirinha de um dos itens listados e confirmar a exclusão no modal aberto.<br>
      8. Visualizar a exclusão do item na tabela de clientes.<br>
      9. Utilizar a barra de pesquisa para filtrar algum item da lista.
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Endereço:</strong> Alterar o endereço do primeiro cliente cadastrado;<br>
      - <strong>Telefone:</strong> Alterar o telefone do primeiro cliente cadastrado.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve permitir a visualização dos clientes cadastrados, a edição dos dados de algum cadastro, a exclusão de algum item cadastrado, além da pesquisa de itens na lista.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-011 - I01<br>Edição de cadastro de cliente com informação inválida</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica o tratamento de informação inválida na edição de cliente cadastrado.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Clarence Silva Aguiar</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-011: O sistema deve permitir que o gestor cadastre, visualize, edite e remova clientes, registrando informações como nome, telefone, CPF ou CNPJ e endereço.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link "clientes" do menu lateral.<br>
      4. Visualizar a página com os clientes registrados.<br>
      5. Clicar no ícone do lápis de um dos itens listados.<br>
      6. Alterar o campo "telefone" para um texto qualquer que não contenha números.<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Telefone:</strong> Colocar um texto qualquer que não contenha números.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar a mensagem de erro por conteúdo inválido.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-012 - I02<br>Cadastrar Clientes</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica o tratamento de informação inválida ao cadastrar um cliente.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Estevão Cota</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td> RF-011 O sistema deve permitir que o gestor cadastre, visualize, edite e remova clientes, registrando informações como nome, telefone, CPF ou CNPJ e endereço </td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. No dashboard, clicar no link "Clientes" do menu.<br>
      4. Visualizar a página com a lista de clientes cadastrados<br>
      5. Clicar no ícone "mais" no canto superior da tela.<br>
      6. Não preencher os campos "Nome", "CPF/CNPJ", "Telefone" ou todos eles.<br>
      7. Clicar em salvar e aguardar que o sistema sinalize abaixo de cada campo sua obrigatoriedade de preenchimento.<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Nome, CPF/CNPJ e Telefone</strong> vazios
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar mensagem abaixo de cada campo com a sua obrigatoriedade de preenchimento.</td>
  </tr>
</table>

### ETAPA 4

<table>
  <tr>
    <th colspan="2" width="1000">CT-001 - S<br>Encaminhamento para contato via WhatsApp</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se ao clicar no botão "Conversar no WhatsApp" o cliente será direcionado para contato via WhatsApp.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Estevão Cota</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-001 O sistema deve exibir uma página inicial com informações gerais da empresa, produtos e uma seção para contato.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Rolar a página até o final e clicar no botão "Conversar no WhatsApp".<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Não se aplica.<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O navegador deve abrir uma nova aba para que o usuário do site possa logar em sua conta do WhatsApp.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-001 - I01<br>Encaminhamento para contato via WhatsApp</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica o não encaminhamento do usuário do site para contato via WhatsApp caso a conexão com a internet tenha sido interrompiada.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Estevão Cota</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td> RF-001 O sistema deve exibir uma página inicial com informações gerais da empresa, produtos e uma seção para contato. </td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Rolar a página até o final e clicar no botão "Conversar no WhatsApp".<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Não se aplica.</strong> vazios
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O navegador deve exibir a falta de conexão de rede e não haverá o encaminhamento para o WhatsApp.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-002 - S<br>Perfil de usuário</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste verifica se existe uma diferenciação de pefis de usuários admin e user.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-002 O sistema deve permitir a autenticação de usuários internos através de um formulário de login com usuário e senha para acesso à área administrativa</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
    <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Logar com perfil admin ou user.<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - - <strong>Sem dados</strong> Apenas visualização.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>Caso admin, mostrar barra lateral com todas as informações, caso user bloquear certas áreas.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-003 - S01<br>Visualizar informações como vendas, despesas e estoque no DashBoard</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste valida se o Dashboard está exibindo corretamente as informações de total de vendas, total de despesas e estoque crítico.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Douglas Rodrigues Araujo</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-003: O sistema deve apresentar um dashboard principal para gestores com indicadores visuais de vendas, despesas e alertas de estoque baixo.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
     <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. Visualizar informações do DashBoard.<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Sem dados</strong> Apenas visualização.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve trazer as informações corretas de acordo com a gravação de novos dados.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-003 - I01<br>Cadastrar venda com data anterior as mostradas inicialmente no DashBoard</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste valida se o Dashboard está trazendo as transações cadastradas com uma data mais antiga do que as mostradas na tela.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Douglas Rodrigues Araujo</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-003: O sistema deve apresentar um dashboard principal para gestores com indicadores visuais de vendas, despesas e alertas de estoque baixo.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
     <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. Visualizar informações do DashBoard.<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Sem dados</strong> Apenas visualização.
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema não deve trazer a venda cadastrada com uma data mais antiga no dashboard.</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="2" width="1000">CT-006 - S01<br>Cadastrar despesas da cervejaria</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste valida se o cadastro de despesas está funcionando corretamente, armazenando os dados e exibindo.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Clarence Silva Aguiar</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Sucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-006: O sistema deve possibilitar o registro, a consulta, a edição e a exclusão de todas as despesas em geral da cervejaria.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
     <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. Clicar em "Despesas" no menu lateral esquerdo.<br>
      4. Visualizar a página com a lista de despesas cadastradas.<br>
      5. Clicar no ícone de "mais" referente à cadastro de despesas.<br>
      6. Preencher os dados da despesa.<br>
      7. Clicar em Salvar<br>
      8. Clicar em confirmar para salvar a despesa.<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Valor</strong>: 1500,00.<br>
      - <strong>Número da Nota</strong>: 45612398.<br>
      - <strong>Chave da Nota</strong>: 01234567890123456789012345678901234567890123.<br>
      - <strong>Observações</strong>: Mensal.<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar uma mensagem de confirmação de cadastro e listar a despesa cadastrada.</td>
  </tr>
</table>
 
<table>
  <tr>
    <th colspan="2" width="1000">CT-006 - I01<br>Cadastrar despesa com valor negativo</th>
  </tr>
  <tr>
    <td width="150"><strong>Descrição</strong></td>
    <td>Este caso de teste valida se o cadastro de despesas permite cadastros com valor negativo.</td>
  </tr>
  <tr>
    <td><strong>Responsável Caso de Teste </strong></td>
    <td width="430">Clarence Silva Aguiar</td>
  </tr>
 <tr>
    <td><strong>Tipo do Teste</strong></td>
    <td width="430">Insucesso</td>
  </tr> 
  <tr>
    <td><strong>Requisitos associados</strong></td>
    <td>RF-006: O sistema deve possibilitar o registro, a consulta, a edição e a exclusão de todas as despesas em geral da cervejaria.</td>
  </tr>
  <tr>
    <td><strong>Passos</strong></td>
     <td>
      1. Abrir um navegador web e digitar o endereço eletrônico da aplicação.<br>
      2. Fazer o login com usuário e senha cadastrados.<br>
      3. Clicar em "Despesas" no menu lateral esquerdo.<br>
      4. Visualizar a página com a lista de despesas cadastradas.<br>
      5. Clicar no ícone de "mais" referente à cadastro de despesas.<br>
      6. Preencher os dados da despesa, com valor negativo.<br>
      7. Clicar em Salvar<br>
      </td>
  </tr>
    <tr>
    <td><strong>Dados de teste</strong></td>
    <td>
      - <strong>Valor</strong>: -500.<br>
      - <strong>Número da Nota</strong>: 45612398.<br>
      - <strong>Chave da Nota</strong>: 01234567890123456789012345678901234567890123.<br>
      - <strong>Observações</strong>: Papel.<br>
  </tr>
    <tr>
    <td><strong>Critérios de êxito</strong></td>
    <td>O sistema deve apresentar uma mensagem informando que o valor deve ser maior ou igual a 0,01.</td>
  </tr>
</table>

# Evidências de Testes de Software

Apresenta imagens e/ou vídeos que comprovam que um determinado teste foi executado, e o resultado esperado foi obtido.

## Parte 1 - Testes de desenvolvimento
Cada funcionalidade desenvolvida foi testada pelo próprio desenvolvedor, utilizando casos de teste, tanto de sucesso quanto de insucesso, elaborados pelo mesmo.

### ETAPA 2

<table>
  <tr>
    <th colspan="6" width="1000">CT-02 S<br>Login com credencial válida</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve autenticar informações de login</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Guilherme Henrique Martins Pereira </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">17/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está autenticando as informações passadas pelo usuário</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1912" height="1026" alt="image" src="https://github.com/user-attachments/assets/e2157555-41aa-4bfb-8a5f-be45a995f0a6"</td>
  </tr>

  <table>
  <tr>
    <th colspan="6" width="1000">CT-02 I01<br>Login com credencial invalida</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve autenticar informações de login</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Guilherme Henrique Martins Pereira </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">17/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está autenticando as informações passadas pelo usuário</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
 
  <tr>
    <td colspan="6" align="center"><img width="1912" height="1026" alt="image" src="https://github.com/user-attachments/assets/ac79c993-575b-4002-ab17-67ce50503cba"</td>
  </tr>

</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-002 - S02 <br>Login com credenciais válidas (BACKEND)</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O postman deve mostrar o token gerado.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">19/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema gerou um token único para um usuário autenticado com sucesso.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/backendAutenticacaoSucesso.jpg"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-002 - I02 <br>Login com credenciais inválidas (BACKEND)</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O postman deve mostrar erro 401.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">19/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema retornou um erro ao tentar autenticar com informações incorretas.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/backendAutenticacaFalha.jpg"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-005 - S <br>Visualizar, editar e excluir item de estoque de produtos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir a visualização do estoque de produtos cadastrados, a edição dos dados de algum cadastro e a exclusão de algum item cadastrado.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Clarence Silva Aguiar</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">18/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema permitiu a visualização dos itens de estoque existentes no banco de dados, assim como a edição de um item e exclusão de outro.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_estoque_prod_01.png"/></td>
  </tr>
  <tr>
     <td colspan="6" align="center"><img src="./img/print_teste_estoque_prod_02.png"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_estoque_prod_03.png"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_estoque_prod_04.png"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_estoque_prod_05.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-005 - S02 <br>Cadastro de produtos com dados validos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir a mensagem "Produto salvo com sucesso!" e limpar o formulário. O produto deve ser persistido no banco de dados e estar disponível na listagem de produtos.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Douglas Rodrigues Araujo</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">18/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema permitiu o cadastro do produto com sucesso após o preenchimento de todos os dados, enviando as informações corretamente para o banco de dados.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1915" height="1031" alt="image" src="https://github.com/user-attachments/assets/556c3a01-0679-413d-b40e-19b3e22f7191" /></td>
  </tr>
  <tr>
     <td colspan="6" align="center"><img width="1912" height="1029" alt="print_teste_cadastroproduto2" src="https://github.com/user-attachments/assets/5017d756-8ea8-4ae0-8567-6cdcce273695" /></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1418" height="701" alt="print" src="https://github.com/user-attachments/assets/25681520-e872-4a34-8ec1-44b2e1e36338" /></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-005 - S03 <br>Cadastrar, visualizar, editar e excluir item do estoque de produtos (BACKEND)</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir cadastrar, visualizar editar e excluir produtos no estoque.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">19/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema permitiu a realizaçõa do CRUD completo.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/backendCreateReadProdutosSucesso.jpg"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/backendUpdateDeleteProdutosSucesso.jpg"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-005 - I01 <br>Editar item de estoque com data inválida</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve apresentar a mensagem de erro por conteúdo inválido.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Clarence Silva Aguiar</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">18/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema apresentou mensagem de erro ao editar um item com uma data inválida.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_insucesso_estoque_prod_01.png"/></td>
  </tr>
  <tr>
     <td colspan="6" align="center"><img src="./img/print_teste_insucesso_estoque_prod_02.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-005 - I02 <br>Cadastro de produtos com dados validos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir a mensagem "Por favor, preencha todos os campos antes de continuar." e não deve permitir seguir com o cadastro.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Douglas Rodrigues Araujo</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">18/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema apresentou a mensagem "Por favor, preencha todos os campos antes de continuar", impedindo o cadastro do produto.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1919" height="1032" alt="print_teste_cadastroproduto3" src="https://github.com/user-attachments/assets/89356b21-6806-46ed-8bc1-6fe50559f45e" /></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-005 - I03 <br>Cadastrar, visualizar, editar e excluir item do estoque de produtos com infomações inválidas (BACKEND)</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve apresentar a mensagem de erro por conteúdo inválido.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">19/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema retornou um erro para cada CRUD.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/backendCreateReadProdutosFalha.jpg"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/backendUpdateDeleteProdutosFalha.jpg"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-012 - S<br>Cadastro de Usuário com dados válidos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema verifica se um usuário pode ser cadastrado com sucesso utilizando dados válidos no formulário de cadastro.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Gabriel de Oliveira Pinto </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">20/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema deve exibir a mensagem "Usuário cadastrado com sucesso!" e limpar o formulário. O usuário deve ser persistido no banco de dados e estar disponível na listagem de usuários.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1912" height="1026" alt="Captura de tela 2025-09-20 142830" src="https://github.com/user-attachments/assets/07407ee3-4a29-4e23-bd1c-568bac9a6282" />
</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-012 - I01 <br>Cadastro de Usuário com senhas divergentes</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema não deve permitir o cadastro do usuário com senhas que não coincidem</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Gabriel de Oliveira Pinto </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">20/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema deve exibir a mensagem "As senhas não coincidem!" e não deve permitir o cadastro do usuário no sistema.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1912" height="1026" alt="Captura de tela 2025-09-20 142924" src="https://github.com/user-attachments/assets/94a9aa15-fbcb-475f-998d-4df0ac1a9996" />
</td>

  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-012 - S02 <br>Visualizar, editar e excluir usuários</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve salvar as informações editadas do usuário.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Estevão Cota </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">17/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo a edição de dados do usuário corretamente.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1912" height="1026" alt="image" src="https://github.com/user-attachments/assets/36477e5b-d093-48be-b66c-2267ae5c3262" />
</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-012 - S03 <br>Cadastrar, visualizar, editar e excluir usuários (BACKEND)</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir cadastrar, visualizar editar e excluir usuários.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">19/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema permitiu a realizaçõa do CRUD completo.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/backendCreateReadUsersSucesso.jpg"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/backendUpdateDeleteUsersSucesso.jpg"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-012 - I03 <br>Cadastrar, visualizar, editar e excluir usuários com infomações inválidas (BACKEND)</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve apresentar a mensagem de erro por conteúdo inválido.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">19/09/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema retornou um erro para cada CRUD.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/backendCreateReadUsersFalha.jpg"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/backendUpdateDeleteUsersFalha.jpg"/></td>
  </tr>
</table>

### ETAPA 3

<table>
  <tr>
    <th colspan="6" width="1000">CT-004 - S01 <br>Visualizar, editar e excluir item de estoque de insumos.</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir a visualização, edição e exclusão do item.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Douglas Rodrigues Araujo </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">16/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema irá permitir a edição e exclusão do insumo</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1916" height="1032" alt="image" src="https://github.com/user-attachments/assets/f10c9f3a-7095-4cb9-98ee-438c972fc803" />
    <img width="1917" height="1032" alt="image" src="https://github.com/user-attachments/assets/8647d5f2-6c8e-4709-83c7-8f3c1702c1bc" />
    <img width="1919" height="1031" alt="image" src="https://github.com/user-attachments/assets/ca1d6168-f1be-4c38-a56d-2ab669c4324d" />
      
</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-004 - I01 <br>Edição do cadastro de insumo com informação inválida.</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir uma mensagem dizendo que os campos devem ser preenchido</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Douglas Rodrigues Araujo </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">16/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema irá exibir uma mensagem que os campos devem ser preenchidos</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1917" height="1031" alt="image" src="https://github.com/user-attachments/assets/bc006bc7-7228-4ed4-865b-cc8e3b1eaeaf" />  
</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-004 - S03 <br>Cadastrar Insumos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve salvar as informações da novo insumo cadastrado.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Gabriel de Oliveira Pinto </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">17/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo a criação de um novo insumo</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1897" height="941" alt="cadastro" src="https://github.com/user-attachments/assets/321eaf33-6c25-4b72-8839-8e8c6fb7b714" />

  </tr>
    <tr>
    <td colspan="6" align="center"><img width="1893" height="940" alt="realizado" src="https://github.com/user-attachments/assets/2290583d-c29a-40a4-a33d-73d3bfc28328" />

</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1897" height="941" alt="cadastro" src="https://github.com/user-attachments/assets/ee495d48-510e-423e-bc32-0d982c2b6e5f" />

  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-004 - I03 <br>Cadadastrar insumos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve sinalizar os campos que devem ser preenchidos</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430"> Gabriel de Oliveira Pinto </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">17/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está sinalizando os campos que devem ser preenchidos.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1898" height="943" alt="Captura de tela 2025-10-16 211516" src="https://github.com/user-attachments/assets/7e60759f-54a5-4e47-a73f-7f758899d10e" />

</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-007 - S02 <br>Cadastrar Vendas</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve salvar as informações da nova venda cadastrada.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Guilherme Henrique </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">16/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo a criação de uma nova venda.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1897" height="941" alt="cadastro" src="https://github.com/user-attachments/assets/63f1f65b-639b-4426-a345-2fd911c29ed8" />

  </tr>
    <tr>
    <td colspan="6" align="center"><img width="1893" height="940" alt="realizado" src="https://github.com/user-attachments/assets/60de7262-3ad4-4602-a935-91f4b663b429" />

</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-007 - I01 <br>Cadadastrar Venda</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve sinalizar os campos que devem ser preenchidos</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430"> Guilherme Henrique </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">16/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está sinalizando os campos que devem ser preenchidos.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1898" height="943" alt="Captura de tela 2025-10-16 211516" src="https://github.com/user-attachments/assets/805cf01c-f7a4-4866-b3ca-1f78414d0d33" />

</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-010 - S01 <br>Visualizar fornecedores - Backend</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir a visualização de fornecedores cadastrados através do Swagger da API.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Clarence Silva Aguiar</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">17/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema permitiu a visualização dos fornecedores existentes no banco de dados.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_fornecedores_sucesso_01.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-010 - S02 <br>Cadastrar, visualizar, editar e excluir fornecedores</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir a visualização de fornecedores cadastrados, cadastro de novos fornecedores, edição dos dados de algum cadastro e a exclusão de algum fornecedor cadastrado.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">17/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema permitiu a visualização dos fornecedores existentes no banco de dados, assim como o cadastrado a edição de um fornecedor e exclusão de outro.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/listagemFornecedores.png"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/cadadastroFornecedores.jpg"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/edicaoFornecedores.png"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/exclusaoFornecedor.png"/></td>
  </tr>
  
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-010 - I01 <br>Cadastro de fornecedor com informação inválida - Backend</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve apresentar a mensagem de erro por conteúdo inválido.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Clarence Silva Aguiar</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">17/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema apresentou mensagem de erro ao criar um fornecedor com tipo como string.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_fornecedores_insucesso_01.png"/></td>
  </tr>
  <tr>
     <td colspan="6" align="center"><img src="./img/print_teste_fornecedores_insucesso_02.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-010 - I02 <br>Edição e cadastro de fornecedor com informação inválida</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve apresentar a mensagem de erro por conteúdo inválido.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">17/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema apresentou mensagem de erro ao editar um fornecedor com CNPJ em branco e cadastrar um fornecedor com campos em branco.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/cadastroFornecedorInsucesso.png"/></td>
  </tr>
  <tr>
     <td colspan="6" align="center"><img src="./img/edicaoForcenecedorInsucesso.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-011 - S01 <br>Listar, pesquisar, editar e excluir cliente</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir a visualização dos clientes cadastrados, pesquisar termos, editar cliente cadastrado e excluir.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Clarence Silva Aguiar</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">18/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo listagem, pesquisa, edição e exclusão de clientes.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_clientslist_sucesso_01.png"/>
    </td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_clientslist_sucesso_02.png"/>
    </td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_clientslist_sucesso_03a.png"/>
    </td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_clientslist_sucesso_03b.png"/>
    </td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_clientslist_sucesso_04a.png"/>
    </td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_clientslist_sucesso_04b.png"/>
    </td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-011 - I01 <br>Erro ao inserir informação inválida na edição de cliente</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve apresentar uma mensagem de erro ao inserir informação inválida na edição do cliente cadastrado.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Clarence Silva Aguiar</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">18/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está apresentando a mensagem de erro na edição de clientes quando colocado texto em campo que só permite números.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_clientslist_insucesso_01.png"/>
    </td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-012 - S02 <br>Cadastrar Clientes</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve salvar as informações do novo cliente cadastrado.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Estevão Cota </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">09/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo a criação de um novo cliente.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1917" height="1025" alt="image" src="https://github.com/user-attachments/assets/186b4c07-f0d0-4997-8a6e-4baa974be4ba" />
</td>
  </tr>
    <tr>
    <td colspan="6" align="center"><img width="1915" height="1027" alt="image" src="https://github.com/user-attachments/assets/fd78e4ac-fe99-4518-9eb6-09398bfeb89b" />

</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-012 - I02 <br>Cadadastrar clientes</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve sinalizar os campos que devem ser preenchidos</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Estevão Cota </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">09/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está sinalizando os campos que devem ser preenchidos.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1918" height="1029" alt="image" src="https://github.com/user-attachments/assets/680467a8-733a-4776-a422-3209014bfffe" />

</td>
  </tr>
</table>

### ETAPA 4
Colocar evidências de teste da etapa 4

<table>
  <tr>
    <th colspan="6" width="1000">CT-002 - S01 <br>Perfil de usuário</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">Caso admin, mostrar barra lateral com todas as informações, caso user bloquear certas áreas.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Gabriel de Oliveira Mendonça </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">16/11/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está diferenciando corretamente os perfis de usuários</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/testePerfilAdmin.png"/></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/testePerfilUser.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-003 - S01 <br>Visualizar DashBoard</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir corretamente as informações no DashBoard conforme cadastrado nas tabelas de vendas, despesas e estoque.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Douglas Rodrigues Araujo </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">13/11/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está trazendo corretamente as informações no DashBoard, após cadastrar uma nova despesa.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1919" height="991" alt="image" src="https://github.com/user-attachments/assets/d7722c15-4151-4fc6-a6e5-91451bbc7d63" />
</td>
  </tr>
   <tr>
    <td colspan="6" align="center"><img width="1915" height="992" alt="image" src="https://github.com/user-attachments/assets/3bce0f2b-b663-4a13-9f25-43f1957a4017" />
 </td>
  </tr>
     <tr>
    <td colspan="6" align="center"><img width="1915" height="992" alt="image" src="https://github.com/user-attachments/assets/6f7c2a95-8446-40bb-9199-747337945d82" />

 </td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-003 - I01 <br>Visualizar DashBoard</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O DashBoard mão deve exibir informação com data mais antiga que as transações mostradas no dashboard</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Douglas Rodrigues Araujo </td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">13/11/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema não está listando a transação cadastrada quando sua data é anterior às transações listadas no DashBoard.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1915" height="992" alt="image" src="https://github.com/user-attachments/assets/475b8672-c3cb-40be-81b7-c834801f2e45" />

</td>
  </tr>
   <tr>
    <td colspan="6" align="center"><img width="1911" height="994" alt="image" src="https://github.com/user-attachments/assets/d321c6ae-8665-47a5-ad0e-a3dbc3f2aa08" />
 </td>
  </tr>
     <tr>
    <td colspan="6" align="center"><img width="1919" height="992" alt="image" src="https://github.com/user-attachments/assets/65f57991-0ee9-431b-b940-5ad4d3e65da8" />
 </td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-006 - S01 <br>Cadastrar despesa</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir o cadastro de despesas.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Clarence Silva Aguiar</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">14/11/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo o cadastro de uma nova despesa.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_cadastro_despesa_sucesso_01.png"/></td>
  </tr>
   <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_cadastro_despesa_sucesso_02.png"/></td>
  </tr>
     <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_cadastro_despesa_sucesso_03.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-006 - I01 <br>Cadastrar despesa com valor negativo</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve apresentar mensagem de erro ao tentar cadastrar uma despesa com valor negativo.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Clarence Silva Aguiar</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">14/11/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema não permite o cadastro de despesa com valor negativo, apresentando mensagem de erro.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_cadastro_despesa_insucesso_01.png"/></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-007 - S01 <br>Encaminhamento para contato via WhatsApp</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve encaminhar o usuário do site para uma conversa no WhatsApp.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Estevão Cota</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">14/11/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está encaminhando o usuário do site para uma conversa no WhatsApp.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1916" height="1028" alt="image" src="https://github.com/user-attachments/assets/4ef86c38-2802-43a4-b6ca-d824fbf010ff" /></td>
  </tr>
   <tr>
    <td colspan="6" align="center"><img width="1914" height="1028" alt="image" src="https://github.com/user-attachments/assets/c8499c52-b09d-4ba4-a827-c8fbe26f6f94" /></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-007 - I01 <br>Clicar no botão de contato via WhatsApp sem rede de internet</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O navegador não deve responder quando não houver rede de internet.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Estevão Cota</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">14/11/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema não realiza o encaminhamento para o WhatApp enquanto não houver rede de internet.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1914" height="1028" alt="image" src="https://github.com/user-attachments/assets/25fc92b3-1436-4c8b-ae6d-9fb30cdc34ab" />
</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-006 - S01 <br>Backend despesa</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir visualizar as despesas cadastradas através do Swagger da API.</td>
  </tr>
    <tr>
    <td><strong>Responsável pela funcionalidade (desenvolvimento e teste)</strong></td>
    <td width="430">Gabriel de Oliveira Pinto</td>
     <td width="100"><strong>Data do Teste</strong></td>
    <td width="150">16/11/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O Swagger está exibindo corretamente as informações existentes no banco de dados.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1914" height="1028" alt="image" src="https://github.com/user-attachments/assets/26255d6f-75b6-45ba-b48d-fecb60c17e87" />
  </tr>
</table>


## Parte 2 - Testes por pares
A fim de aumentar a qualidade da aplicação desenvolvida, cada funcionalidade deve ser testada por um colega e os testes devem ser evidenciados. O colega "Tester" deve utilizar o caso de teste criado pelo desenvolvedor responsável pela funcionalidade (desenvolveu a funcionalidade e criou o caso de testes descrito no plano de testes) e caso perceba a necessidade de outros casos de teste, deve acrescentá-los na sessão "Plano de Testes".

### ETAPA 3

<table>
  <tr>
    <th colspan="6" width="1000">CT-004<br>Listagem de insumos</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve listar insumos cadastrados no banco de dados.</td>
  </tr>
    <tr>
      <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Douglas Araújo</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">17/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está listando insumos cadastrados.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1917" height="1031" alt="image" src="./img/listagemInsumos.png" /></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-004<br>Criação de Insumo</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir a criação de um insumo.</td>
  </tr>
    <tr>
      <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Gabriel De Oliveira Pinto</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Guilherme Henrique</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">16/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está registrando as informações corretamente</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1888" height="1018" alt="criação" src="https://github.com/user-attachments/assets/ac5c3d6c-4651-4c71-877a-90e6780f092f" />


  <tr>
    <td colspan="6" align="center"><img width="1917" height="946" alt="regitro" src="https://github.com/user-attachments/assets/ab7950a1-eed2-4edd-bfc8-e7109f00cd53" />

</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-007<br>Cadastro de Vendas</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir cadastrar corretamente a venda ao preencher todos os campos.</td>
  </tr>
    <tr>
      <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Guilherme Henrique Martins</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Gabriel de Oliveira Pinto</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">17/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está cadastrando corretamente a venda.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1917" height="1032" alt="image" src="https://github.com/user-attachments/assets/a007ce71-334b-4ebf-b17a-a66e45eb416a" />

  <tr>
    <td colspan="6" align="center"><img width="1916" height="1032" alt="image" src="https://github.com/user-attachments/assets/eedf47eb-7fa7-4c5a-9a07-41d08fdab79a" />


  <tr>
    <td colspan="6" align="center"><img width="1917" height="1032" alt="image" src="https://github.com/user-attachments/assets/cd1f277f-60f8-4957-9564-306b34672a79" />

</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-010<br>Cadastro de Fornecedores</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir cadastrar corretamente o Fornecedor ao preencher todos os campos.</td>
  </tr>
    <tr>
      <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Gabriel De Oliveira Mendonça</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Douglas Rodrigues Araujo</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">16/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está cadastrando corretamente o fornecedor.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1917" height="1032" alt="image" src="https://github.com/user-attachments/assets/320c437f-d1be-4042-88cc-e5ab3c9901ca" />


  <tr>
    <td colspan="6" align="center"><img width="1916" height="1032" alt="image" src="https://github.com/user-attachments/assets/b4248192-703d-45f2-960c-b2923290f233" />

</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-011<br>Pesquisar Clientes</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve pesquisar/filtrar as informações digitadas pelo usuário na tela de Clientes.</td>
  </tr>
    <tr>
      <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Clarence Silva Aguiar</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Estevão Cota</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">16/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está pesquisando/filtrando corretamente as informações.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1917" height="1031" alt="image" src="https://github.com/user-attachments/assets/cd667937-c1b5-4752-be34-edaf64c2e17a" /></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1917" height="1031" alt="image" src="https://github.com/user-attachments/assets/edf29baf-7f14-44b6-b5b4-4f0220cbf8b6" /></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-012<br>Cadastrar Clientes</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir o cadastro de clientes.</td>
  </tr>
    <tr>
      <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Estevão Cota</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Clarence Silva Aguiar</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">18/10/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está permitindo o cadastro de clientes.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_cadclient_sucesso_01.png"/>
    </td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_cadclient_sucesso_02.png"/>
    </td>
  </tr>
</table>

### ETAPA 4

<table>
  <tr>
    <th colspan="6" width="1000">CT-001<br>Encaminhamento para contato via WhatsApp</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve encaminhar o usuário do site para uma conversa no WhatsApp.</td>
  </tr>
    <tr>
      <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Estevão Cota</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Gabriel de Oliveira Mendonça</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">16/11/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está encaminhando o usuário do site para uma conversa no WhatsApp.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/testeWpp1.png" /></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/testeWpp2.png" /></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-002<br>Perfil de usuário</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir as opções do menu lateral conforme o perfil do usuário logado e suas permissões.</td>
  </tr>
    <tr>
      <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Gabriel De Oliveira Mendonça</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Estevão Cota</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">11/11/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está exibindo as opções do menu lateral conforme o perfil do usuário logado e suas permissões concedidas.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1914" height="1026" alt="image" src="https://github.com/user-attachments/assets/cfab568c-042a-481b-9091-d3c212ceb279" /></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1915" height="1031" alt="image" src="https://github.com/user-attachments/assets/1e3cf07b-0c36-4ae3-bac2-7c45b234c807" /></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-003<br>Dashboard</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir as alterações realizadas com as vendas no dashboard</td>
  </tr>
    <tr>
      <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Douglas Rodrigues Araújo</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Guilherme Henrique Martins Pereira</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">15\11\2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está exibindo as alterações feitas em vendas corretamente</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/testedash1.jpg" /></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/testedash2.jpg" /></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/testedash3.jpg" /></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-006<br>BackEnd de Despesas</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve permitir visualizar as despesas cadastradas através do Swagger da API.</td>
  </tr>
    <tr>
      <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Gabriel De Oliveira Pinto</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Douglas Rodrigues Araujo</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">13/11/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O Swagger está exibindo corretamente as informações existentes no banco de dados.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1919" height="1036" alt="Sem título" src="https://github.com/user-attachments/assets/bcffc83e-dcd8-41f6-9f69-3cec0e8ffc8b" />
</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img width="1452" height="333" alt="image" src="https://github.com/user-attachments/assets/9890b5c1-9109-4325-90d5-53ddadd6e368" />
</td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-006<br>Listagem de despesas</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir as despesas cadastradas, permitindo a edição/exclusão e pesquisa.</td>
  </tr>
    <tr>
      <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Guilherme Henrique Martins Pereira</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Clarence Silva Aguiar</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">14/11/2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está exibindo as despesas cadastradas, permitindo a edição/exclusão e pesquisa.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_cadastro_despesa_sucesso_03.png" /></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_listagem_despesas_sucesso_01.png" /></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_listagem_despesas_sucesso_02.png" /></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/print_teste_listagem_despesas_sucesso_03.png" /></td>
  </tr>
</table>

<table>
  <tr>
    <th colspan="6" width="1000">CT-008<br>Cadastro de despesas</th>
  </tr>
  <tr>
    <td width="170"><strong>Critérios de êxito</strong></td>
    <td colspan="5">O sistema deve exibir a despesa cadastrada na lista</td>
  </tr>
    <tr>
      <td><strong>Responsável pela funcionalidade</strong></td>
    <td width="430">Clarence Silva Aguiar</td>
      <td><strong>Responsável pelo teste</strong></td>
    <td width="430">Guilherme Henrique Martins Pereira</td>
     <td width="100"><strong>Data do teste</strong></td>
    <td width="150">15\11\2025</td>
  </tr>
    <tr>
    <td width="170"><strong>Comentário</strong></td>
    <td colspan="5">O sistema está exibindo as despesas cadastradas corretamente.</td>
  </tr>
  <tr>
    <td colspan="6" align="center"><strong>Evidência</strong></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/testedespesa1.jpg" /></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/testedespesa2.jpg" /></td>
  </tr>
  <tr>
    <td colspan="6" align="center"><img src="./img/testedespesa3.jpg" /></td>
  </tr>
</table>

