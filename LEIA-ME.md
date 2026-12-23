# Como colocar o site no ar

Só você pode fazer estes passos, porque usam as suas contas. Tudo cabe nos planos gratuitos.

## 1. Firebase (login e nuvem)
1. Em https://console.firebase.google.com crie um projeto.
2. Authentication > Começar > ative **E-mail/senha**.
3. Authentication > Usuários > **Adicionar usuário**: crie o seu e o da sua prima.
4. Authentication > Configurações > Ações do usuário: **deixe "Ativar criação (inscrição)" marcado** para o cadastro pelo site funcionar.
5. Firestore Database > Criar (modo produção). Em **Regras**, cole o conteúdo de `firestore.rules` e publique.
6. Configurações do projeto > Seus apps > Web (</>): copie apiKey, authDomain, projectId e appId.

## 2. Google Drive
1. Em https://console.cloud.google.com escolha o mesmo projeto.
2. APIs e serviços > Biblioteca > ative **Google Drive API**.
3. Tela de consentimento OAuth: tipo Externo, em teste; adicione o seu Gmail e o da sua prima como **usuários de teste**.
4. Credenciais > Criar > ID do cliente OAuth > Aplicativo da Web. Em "Origens JavaScript autorizadas" coloque o endereço do site (ex.: https://SEUUSUARIO.github.io). Copie o ID do cliente.

## 3. GitHub (publicar e deixar o Claude atualizar)
1. Crie uma conta em https://github.com e um repositório público.
2. Conecte o GitHub nas configurações do claude.ai e dê acesso ao repositório.
3. Mande para o Claude: os 4 valores do Firebase, o ID do cliente e o nome do repositório.
4. Firebase > Authentication > Configurações > Domínios autorizados: adicione SEUUSUARIO.github.io.

## Depois
- Entre no site, vá em Mais > Backup e importe o seu arquivo de dados (só na sua conta).
- Toque em **Enviar ao Drive agora** e escolha o seu Google. Sua prima faz o mesmo com o dela.
