import React from 'react';


export default function GamesTable({ games, teams, isAdmin, onEdit, onRemove, onOpenChooseWinner, exportCSV, exportPDF }) {
return (
<section className="bg-white dark:bg-gray-800 rounded shadow p-4">
<h2 className="text-xl font-semibold mb-3">Tabela de Jogos</h2>


<div className="overflow-auto">
<table className="w-full table-auto">
<thead>
<tr className="text-left">
<th className="px-2 py-1">Nº</th>
<th className="px-2 py-1">Times</th>
<th className="px-2 py-1">Horário</th>
<th className="px-2 py-1">Tipo</th>
<th className="px-2 py-1">Vencedor</th>
<th className="px-2 py-1">Ações</th>
</tr>
</thead>
<tbody>
{games.sort((a,b)=>a.number-b.number).map(g => (
<tr key={g.id} className="border-t">
<td className="px-2 py-1">{g.number}</td>
<td className="px-2 py-1">{g.teamA} x {g.teamB}</td>
<td className="px-2 py-1">{g.time}</td>
<td className="px-2 py-1">{g.type}</td>
<td className="px-2 py-1">{g.winner || "-"}</td>
<td className="px-2 py-1">
{isAdmin ? (
<div className="flex gap-2">
<button onClick={() => onOpenChooseWinner(g)} className="px-2 py-1 rounded border">Definir Vencedor</button>
<button onClick={() => onEdit(g)} className="px-2 py-1 rounded border">Editar</button>
<button onClick={() => onRemove(g.id)} className="px-2 py-1 rounded border">Remover</button>
</div>
) : (
<span>Somente leitura</span>
)}
</td>
</tr>
))}
</tbody>
</table>
</div>


<div className="mt-3 flex gap-2">
<button onClick={exportCSV} className="px-3 py-1 rounded border">Exportar Jogos CSV</button>
<button onClick={exportPDF} className="px-3 py-1 rounded border">Exportar Jogos (PDF/imprimir)</button>
</div>
</section>
);
}