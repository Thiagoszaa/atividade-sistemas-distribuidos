Um middleware em sistemas distribuídos é responsável por intermediar a comunicação entre cliente e servidor, tratando requisições, respostas e adicionando camadas extras de lógica (como autenticação ou transformação de dados).

Neste exercício, você deve simular o funcionamento de um middleware utilizando HTML e JavaScript, criando uma página que envia dados para uma “camada intermediária” (middleware) em JavaScript, que processa a informação antes de exibir o resultado final para o usuário.

Requisitos

Crie uma página HTML com:

Um campo de entrada de texto para o usuário digitar uma mensagem.

Um botão para enviar a mensagem.

Uma área para exibir a resposta processada.

No código JavaScript:

Crie uma função que atue como o middleware, recebendo a mensagem digitada.

Essa função deve aplicar pelo menos duas transformações à mensagem (por exemplo: converter para maiúsculas e adicionar um carimbo de data/hora).

Após o processamento, retorne a mensagem tratada para ser exibida na página.

Exemplo esperado de fluxo:

Usuário digita: olá mundo

Middleware processa: Mensagem recebida: OLÁ MUNDO - Processada em: 25/08/2025 19:30

Página exibe a mensagem processada.

Altere o middleware para também verificar se a mensagem está vazia e retornar um aviso ao usuário.

Adicione um “log” das últimas três mensagens processadas.

Implemente uma transformação extra (ex.: substituir palavras proibidas por ***).