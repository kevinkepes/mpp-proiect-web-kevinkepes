import { useEffect, useState } from "react";
import type { Spectacol, SpectacolInput } from "../types/Spectacol";

type SpectacolFormProps = {
  selected: Spectacol | null;
  saving: boolean;
  onSubmit: (spectacol: SpectacolInput) => Promise<void>;
  onCancel: () => void;
};

const emptyForm: SpectacolInput = {
  numeArtist: "",
  locatie: "",
  dataSpectacol: "",
  locuriDisponibile: 0,
  locuriVandute: 0
};

function toInputDate(value: string) {
  return value ? value.slice(0, 16) : "";
}

export function SpectacolForm({ selected, saving, onSubmit, onCancel }: SpectacolFormProps) {
  const [form, setForm] = useState<SpectacolInput>(emptyForm);

  useEffect(() => {
    if (selected) {
      setForm({
        numeArtist: selected.numeArtist,
        locatie: selected.locatie,
        dataSpectacol: toInputDate(selected.dataSpectacol),
        locuriDisponibile: selected.locuriDisponibile,
        locuriVandute: selected.locuriVandute
      });
      return;
    }

    setForm(emptyForm);
  }, [selected]);

  function updateField<K extends keyof SpectacolInput>(key: K, value: SpectacolInput[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  return (
    <form
      className="spectacol-form"
      onSubmit={async (event) => {
        event.preventDefault();
        await onSubmit({
          ...form,
          numeArtist: form.numeArtist.trim(),
          locatie: form.locatie.trim()
        });

        if (!selected) {
          setForm(emptyForm);
        }
      }}
    >
      <div className="form-title">
        <h2>{selected ? "Modifica spectacol" : "Adauga spectacol"}</h2>
        {selected && (
          <button type="button" className="secondary" onClick={onCancel}>
            Renunta
          </button>
        )}
      </div>

      <label>
        Artist
        <input
          required
          value={form.numeArtist}
          onChange={(event) => updateField("numeArtist", event.target.value)}
        />
      </label>

      <label>
        Locatie
        <input
          required
          value={form.locatie}
          onChange={(event) => updateField("locatie", event.target.value)}
        />
      </label>

      <label>
        Data
        <input
          required
          placeholder="2026-08-20T19:00"
          value={form.dataSpectacol}
          onChange={(event) => updateField("dataSpectacol", event.target.value)}
        />
      </label>

      <div className="two-columns">
        <label>
          Locuri disponibile
          <input
            required
            min="0"
            type="number"
            value={form.locuriDisponibile}
            onChange={(event) => updateField("locuriDisponibile", event.target.valueAsNumber || 0)}
          />
        </label>

        <label>
          Locuri vandute
          <input
            required
            min="0"
            type="number"
            value={form.locuriVandute}
            onChange={(event) => updateField("locuriVandute", event.target.valueAsNumber || 0)}
          />
        </label>
      </div>

      <button type="submit" disabled={saving}>
        {selected ? "Salveaza" : "Adauga"}
      </button>
    </form>
  );
}
