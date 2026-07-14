import { ChamarApi } from '../containers/scripts/brapi.js'
import "../App.css"
import {useState} from 'react' // addic o use state 

export function Consultar(){
    const [ticker, setTicker] = useState("") // addic o use state para armazenar o valor do input
    // por padrão o valor do tiker vai ser " " vazio , e iremos definir o valor do mesmo pelo setTicker
    const [resultado, setResultado] = useState(null) // addic o use state para armazenar o resultado da consulta
    async function Coon(){
        const dados = await ChamarApi(ticker)
        setResultado(dados)
    }
    return(
        <>
        <form action="" method="post">
            <label htmlFor="acao">Digite o código da ação ou fundo imobiliário:</label>
            <input type="text" id="acao" name="acao" value={ticker} onChange={(e) => setTicker(e.target.value)} />
            <p>
                Dado digitado:  {ticker}
            </p>
            <button type="button" onClick={Coon}>Consultar</button>
            {
                resultado && (
                    <div>
                        <h3>
                            Resultado da Consulta
                        </h3>
                        <pre>
                            <p>O nome do fundo : {JSON.stringify(resultado.results[0].symbol)} </p>
                            <p>Empresa ministradora: {JSON.stringify(resultado.results[0].longName)}</p>
                            <p>Preço Hoje R$: {JSON.stringify(resultado.results[0].regularMarketPreviousClose)}</p>
                            <p>Máxima do dia: R$ {resultado.results[0].regularMarketDayHigh}</p>
                            <p>Máxima do dia: R$ {resultado.results[0].regularMarketDayLow}</p>
                            <p>Variação (%): {resultado.results[0].regularMarketChangePercent}</p>
                        </pre>
                    </div>
                )
            }
        </form>
        </>
    )
}


export default Consultar;


// JSON.strinfify,null,2 ->  transforma um array em texto