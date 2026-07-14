import { Link } from 'react-router-dom'
import { Consultar} from './Consulta'
import "../App.css"

export function Menu(){
    return(
        <>
        <div className="teste">
            <nav>
                <ul>
                    <h1>
                        Seja, Bem-vindo ! 
                    </h1>
                    <p>
                        Projeto focado em React , trazendo uma aplicação que faz o uso de Api , para obter dados de ações ou fundos imobiliários
                    </p>
                    <li>
                        <Link to='/contato'>Contato</Link>
                    </li>
                    <li>
                        <Link to='/suporte'>Suporte</Link>
                    </li>
                </ul>
            </nav>
        </div>
        <main>
            <Consultar />
        </main>
        </>
    )
}


export default Menu;


