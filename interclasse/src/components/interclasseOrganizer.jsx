import React from 'react';


export default function RankingTable({ ranking, isAdmin, onEditPoints, onEditPenalties, addTeam, exportCSV, exportPDF }) {
return (
<section className="bg-white dark:bg-gray-800 rounded shadow p-4">
<h2 className="text-xl font-semibold mb-3">Ranking - Tabela de Times</h2>


<div className="overflow-auto">
<table className="w-full table-auto">
<thead>
<tr className="text-left">
<th className="px-2 py-1">Pos</th>
<th className="px-2 py-1">Time</th>
<th className="px-2 py-1">Pontos</th>
<th className="px-2 py-1">Penalidades</th>
{isAdmin && <th className="px-2 py-1">Ações</th>}
</tr>
</thead>
<tbody>
{ranking.map((t, i) => (
<tr key={t.id} className="border-t">
<td className="px-2 py-1">{i + 1}</td>
<td className="px-2 py-1">{t.name}</td>
<td className="px-2 py-1">{t.points}</td>
<td className="px-2 py-1">{t.penalties}</td>
{isAdmin && (
<td className="px-2 py-1">
<div className="flex gap-2">
<button onClick={() => onEditPoints(t.id)} className="px-2 py-1 rounded border">Editar Pontos</button>
<button onClick={() => onEditPenalties(t.id)} className="px-2 py-1 rounded border">Editar Penalidade</button>
</div>
</td>
)}
</tr>
))}
</tbody>
</table>
</div>


{isAdmin && (
<div className="mt-3 flex gap-2 items-center">
<input placeholder="Nome do novo time" id="newTeamInput" className="input" />
<button onClick={() => { const el = document.getElementById('newTeamInput'); if (el) { addTeam(el.value); el.value = ''; } }} className="px-3 py-1 rounded border">Adicionar Time</button>
</div>
)}


<div className="mt-3 flex gap-2">
<button onClick={exportCSV} className="px-3 py-1 rounded border">Exportar Ranking CSV</button>
<button onClick={exportPDF} className="px-3 py-1 rounded border">Exportar Ranking (PDF/imprimir)</button>
</div>
</section>
);
}