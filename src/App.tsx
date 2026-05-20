import { useEffect, useState } from "react";
import {
  createSpectacol,
  deleteSpectacol,
  getSpectacole,
  updateSpectacol
} from "./api/spectacoleApi";
import { SpectacolFilter } from "./components/SpectacolFilter";
import { SpectacolForm } from "./components/SpectacolForm";
import { SpectacolTable } from "./components/SpectacolTable";
import { StatusMessage } from "./components/StatusMessage";
import type { Spectacol, SpectacolInput } from "./types/Spectacol";
import "./styles.css";

type Status = {
  kind: "success" | "error";
  message: string;
};

export default function App() {
  const [spectacole, setSpectacole] = useState<Spectacol[]>([]);
  const [filter, setFilter] = useState("");
  const [activeFilter, setActiveFilter] = useState("");
  const [selected, setSelected] = useState<Spectacol | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<Status | null>(null);

  async function loadSpectacole(artist = activeFilter) {
    try {
      setLoading(true);
      setSpectacole(await getSpectacole(artist));
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "Nu s-au putut incarca spectacolele."
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadSpectacole("");
  }, []);

  async function handleSubmit(spectacol: SpectacolInput) {
    try {
      setSaving(true);

      if (selected?.id) {
        await updateSpectacol(selected.id, spectacol);
        setSelected(null);
        setStatus({ kind: "success", message: "Spectacol modificat." });
      } else {
        await createSpectacol(spectacol);
        setStatus({ kind: "success", message: "Spectacol adaugat." });
      }

      await loadSpectacole(activeFilter);
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "Operatia nu a reusit."
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(spectacol: Spectacol) {
    if (!spectacol.id) {
      return;
    }

    const confirmed = window.confirm(`Stergi spectacolul "${spectacol.numeArtist}"?`);
    if (!confirmed) {
      return;
    }

    try {
      await deleteSpectacol(spectacol.id);
      if (selected?.id === spectacol.id) {
        setSelected(null);
      }
      setStatus({ kind: "success", message: "Spectacol sters." });
      await loadSpectacole(activeFilter);
    } catch (error) {
      setStatus({
        kind: "error",
        message: error instanceof Error ? error.message : "Stergerea nu a reusit."
      });
    }
  }

  return (
    <main className="app-shell">
      <header>
        <div>
          <h1>Spectacole</h1>
          <p>Client web React pentru serviciile REST Festival.</p>
        </div>
        <button type="button" onClick={() => void loadSpectacole(activeFilter)} disabled={loading}>
          Reincarca
        </button>
      </header>

      {status && <StatusMessage kind={status.kind} message={status.message} />}

      <section className="content-grid">
        <aside>
          <SpectacolForm
            selected={selected}
            saving={saving}
            onSubmit={handleSubmit}
            onCancel={() => setSelected(null)}
          />
        </aside>

        <section className="list-section">
          <SpectacolFilter
            value={filter}
            loading={loading}
            onChange={setFilter}
            onSearch={() => {
              setActiveFilter(filter);
              void loadSpectacole(filter);
            }}
            onClear={() => {
              setFilter("");
              setActiveFilter("");
              void loadSpectacole("");
            }}
          />

          <SpectacolTable
            spectacole={spectacole}
            loading={loading}
            onEdit={setSelected}
            onDelete={(spectacol) => void handleDelete(spectacol)}
          />
        </section>
      </section>
    </main>
  );
}
