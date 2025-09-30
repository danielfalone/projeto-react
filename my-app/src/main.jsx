import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.jsx'
import Menu from './Menu/Menu.jsx'
import Rodape from './Rodape/Rodape.jsx'
import Galeria from './Galeria/Galeria.jsx'
import Produtos from './Produtos/Produtos.jsx'
import Noticias from './Noticias/Noticias.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Menu/>
    <Galeria/>
    <Produtos/>
    <Noticias/>
    <Rodape/>
  </StrictMode>,
)
