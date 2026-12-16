import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Entrada from './pages/entrada/Entrada.jsx';
import Login from './pages/auth/Login.jsx';
import Registo from './pages/auth/Registo.jsx';
import EmConstrucao from './pages/painel/EmConstrucao.jsx';

export default function App() {
  const location = useLocation();

  // A "key" faz a transição de entrada repetir-se em cada mudança de rota.
  return (
    <div key={location.pathname} className="animate-page">
      <Routes location={location}>
        <Route path="/" element={<Entrada />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registo" element={<Registo />} />
        <Route path="/dashboard" element={<EmConstrucao titulo="Dashboard do Coordenador" />} />
        <Route path="/director" element={<EmConstrucao titulo="Área do Director de Turma" />} />
        <Route path="/admin" element={<EmConstrucao titulo="Painel do Administrador" />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
