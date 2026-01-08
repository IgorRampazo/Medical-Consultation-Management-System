//criar uma coleção de icones com as imagens 
// dos tipos de consultas em um vetor

//importar os icones das imagens
import iconePadrao from '../assets/padrao.png'
import iconePadrao2 from '../assets/retorno.png'
import iconePadrao3 from '../assets/urgente.png'
import iconePadrao4 from '../assets/emergencia.png'

const tipoIcones = {
    'Normal': iconePadrao,
    'Retorno': iconePadrao2,   
    'Urgência': iconePadrao3, 
    'Cirurgia': iconePadrao4   
};

export default tipoIcones