//permite mostrar componentes de React en el navegador.
import ReactDOM from 'react-dom/client';

import App from './App.jsx';
import './index.css';
//Le dice a React:buscá el elemento HTML que tiene el ID root,
//creá una raíz de React ahí., mostrá el componente App.
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
