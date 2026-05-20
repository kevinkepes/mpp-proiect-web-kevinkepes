import type { Spectacol } from "../types/Spectacol";

type SpectacolTableProps = {
  spectacole: Spectacol[];
  loading: boolean;
  onEdit: (spectacol: Spectacol) => void;
  onDelete: (spectacol: Spectacol) => void;
};

function formatDate(value: string) {
  return value ? value.replace("T", " ").slice(0, 16) : "";
}

export function SpectacolTable({
  spectacole,
  loading,
  onEdit,
  onDelete
}: SpectacolTableProps) {
  if (loading) {
    return <p className="empty-state">Se incarca spectacolele...</p>;
  }

  if (spectacole.length === 0) {
    return <p className="empty-state">Nu exista spectacole pentru filtrul curent.</p>;
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Id</th>
            <th>Artist</th>
            <th>Locatie</th>
            <th>Data</th>
            <th>Disponibile</th>
            <th>Vandute</th>
            <th>Actiuni</th>
          </tr>
        </thead>
        <tbody>
          {spectacole.map((spectacol) => (
            <tr key={spectacol.id}>
              <td>{spectacol.id}</td>
              <td>{spectacol.numeArtist}</td>
              <td>{spectacol.locatie}</td>
              <td>{formatDate(spectacol.dataSpectacol)}</td>
              <td>{spectacol.locuriDisponibile}</td>
              <td>{spectacol.locuriVandute}</td>
              <td className="actions">
                <button type="button" className="secondary" onClick={() => onEdit(spectacol)}>
                  Modifica
                </button>
                <button type="button" className="danger" onClick={() => onDelete(spectacol)}>
                  Sterge
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

