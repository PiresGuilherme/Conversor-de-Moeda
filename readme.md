API desenvovida com Node.JS para conversão de moeda.
Projeto desenvolvido como parte de teste para a Egadnet.


Foi utilizado:
Node.Js
Typescript
Axios
AwesomeApi
Express


A aplicação utiliza Bearer Token como autenticação
Authorization: Bearer TOKEN


Requisição:
POST /convert
exemplo de requisição:
{
    "from": "USD",
    "to": "BRL",
    "value": 100
}
Exemplo de retorno:{
    "convertedValue": 512.9,
    "rate": 5.129,
    "cache": false
}

É feito validação no cache antes de consultar novamente a API do AwesomeApi.

Execução pro projeto:
Instale dependencias:
    npm install 

Verifique a qualidade do código (Lint):
npm run lint

Compile o código
    npm run build

Inicie o servidor:
    npm run start