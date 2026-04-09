import './App.module.css';
import TitulosDuplos from './components/titulosDuplos';
import CartaoUsuario from './components/CartaoUsuario';
import ContadorTravado from './components/ContadorTravado';
import ListaInvisivel from './components/ListaInvisivel';
import PainelAlunos from './components/PainelAlunos';
import ListagemAntiga from './components/ListagemAntiga';
import AlertaPerigoso from  './components/AlertaPerigoso';
import BuscaSegura from './components/BuscaSegura';
import Mural from './components/Mural';
import PuxadorInfinito from './components/PuxadorInfinito';
import Caixavermelha from './components/CaixaVermelha';
import AtualizaOcupacao from './components/AtualizaOcupacao';
import Catalogo from './components/Catalogo';
import PainelVip from './components/PainelVip';
import DepositoDuplo from './components/DepositoDuplo';

function App() {
    return (
        <>
        <TitulosDuplos/>
        <CartaoUsuario nomePerfil ={"Ana Giulia"} idade={17} />
        <ContadorTravado />
        <ListaInvisivel />
        <PainelAlunos />
        <ListagemAntiga />
        <AlertaPerigoso />
        <BuscaSegura />
        <Mural />
        <PuxadorInfinito />
        <Caixavermelha />
        <AtualizaOcupacao />
        <Catalogo produtos={[{id: 1, nome: "camiseta"}]}  />
        <PainelVip />
        <DepositoDuplo />
        </>
    )
}
export default App