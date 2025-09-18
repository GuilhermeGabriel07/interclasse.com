import React from 'react';


export default function LoginModal({ visible, onClose, onLogin, password, setPassword }) {
if (!visible) return null;
return (
<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
<div className="bg-white dark:bg-gray-700 p-4 rounded shadow w-full max-w-sm">
<h3 className="font-semibold mb-2">Login Administrador</h3>
<form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
<input
type="password"
value={password}
onChange={(e) => setPassword(e.target.value)}
className="w-full input mb-2"
placeholder="Senha"
/>
<div className="flex gap-2 justify-end">
<button type="button" onClick={onClose} className="px-3 py-1 rounded border">Cancelar</button>
<button type="submit" className="px-3 py-1 rounded border">Entrar</button>
</div>
</form>
</div>
</div>
);
}