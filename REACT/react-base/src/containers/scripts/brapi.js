// 8HWr9ShczHWRsq2XWcqr4J

/*
npm install brapi
# ou
yarn add brapi
# ou
p  npm add brapi
# ou
bun add brapi
*/

// url base -> https://brapi.dev/api/quote/PETR4

//https://brapi.dev/api/quote/GARE11?token=8HWr9ShczHWRsq2XWcqr4JX  
//import promptSync from 'prompt-sync'
 //npm install prompt-sync
export async function ChamarApi(ticker) {

    const URL = "https://brapi.dev/api/quote/"

    window.alert("Ticket recebido: " + ticker)

    //const prompt = promptSync()

    //let ticker = prompt("Digite o ticker da ação/fundo : ").toUpperCase()

    const token = "8HWr9ShczHWRsq2XWcqr4J"
    //
    window.alert("URL de consulta: " + URL + ticker + "?token=" + token)
    try{
        const response = await fetch(
            URL + ticker + "?token=" + token
        )
        let status = response.status
        window.alert("Resposta da requisição: " + status)
        const obj = await response.json() // objeto recebe os dados da resposta
        // // exibe o objeto no console
        return obj
    }catch(erro){
        window.alert("Erro na requisição: " + erro.message)
    }
}
export default ChamarApi;
/*
    if (response.status == 200) {

        console.log("Requisição bem sucedida")

        const obj = await response.json()

        console.log(obj)
        const prompt = promptSync();  // contante prompt vai receber a atribuição de pergunta
        let pergunta = prompt("Deseja continuar? [S/N] ").toUpperCase()
        console.log(pergunta)
        if (pergunta=="S"){
            console.log("Boa , iremos fazer outra consulta ")
            while (pergunta=="S"){
                pergunta = prompt("Deseja Continuar? [S/N] ").toUpperCase()
                if(pergunta=="N"){
                    break
                }
                let ticker = prompt("Digite o ticker da ação/fundo : ").toUpperCase()
                console.log(URL + ticker + "?token=" + token)
                const response = await fetch(
                URL + ticker + "?token=" + token)
                const obj = await response.json()
                console.log(obj)
                //return console.log("FIM teste ")
            }
            console.log("Obrigada pelas consultas ! ")
        }else if (pergunta=="N"){
            console.log("Fim do programa! ")
        }

    } else {

        console.log("Requisição falhou")
        console.log(response.status)

        if (response.status == 401) {

            console.log("Token inválido")

        } else if (response.status == 404) {

            console.log("Ticker não encontrado")

        } else {

            console.log("Erro desconhecido")

        } */
   // }
//}

//export default ChamarApi;
// projeto on !
