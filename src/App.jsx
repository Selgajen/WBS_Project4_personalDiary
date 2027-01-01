// App.jsx — the top of your component tree, and yours to write.
//
// The markers below name requirements from README.md. They are here so the
// brief, your Issues, the agent and this file all use the same words for the
// same thing — nothing reads them, and you can move or delete them once the
// code they name exists.
//
// What lives here is your decision. The suggested tree in the README puts the
// entries, the selected entry and the modal flags in this file; that is one
// answer, not the answer.

// FR006 — Add Entry button.
// Something on the page opens the entry-creation modal, and whether that modal
// is open is held in state rather than in the DOM.

// FR012 — Load entries on startup.
// When the app first mounts, the entries already in localStorage are read and
// rendered. A refresh should show the same diary, not an empty one.

// import EntryCard from './components/EntryCard'
import EntryDetails from "./components/EntryDetails";
import EntryList from "./components/EntryList";
import { useEffect, useState } from "react";
import EntryForm from "./components/EntryForm";
import { loadEntries, saveEntries } from "./storage";

export default function App() {
  // FR006: is the "New Entry" window open?
  const [isAddEntryOpen, setIsAddEntryOpen] = useState(false);
// FR014: the entry that was clicked, or null if none is open
  const [selectedEntry, setSelectedEntry] = useState(null);

  // FR005, FR008: all diary entries, as one array
  const [entries, setEntries] = useState([]);

  // FR007: the text shown after saving, e.g. "Entry saved"
  const [message, setMessage] = useState("");

  // FR012: have the stored entries been loaded yet?
  const [isLoaded, setIsLoaded] = useState(false);

  // FR012: load the entries from local storage once, when the app opens
  useEffect(() => {
    const data = loadEntries();
    setEntries(data);
    setIsLoaded(true);
  }, []);

  // FR008: save the entries whenever they change, but only after loading,
  // so the empty starting list never overwrites the stored diary
  useEffect(() => {
    if (isLoaded) {
      saveEntries(entries);
    }
  }, [entries, isLoaded]);

  // FR007: add the new entry, close the window and show the message
  function addEntry(newEntry) {
    setEntries([...entries, newEntry]);
    setIsAddEntryOpen(false);
    setMessage("Entry saved");
  }

  // FR006: open the window and clear the old message
  function openAddEntry() {
    setMessage("");
    setIsAddEntryOpen(true);
  }
  return (
    <main>
      <h1>Personal Diary</h1>

      {/* FR006: the button that opens the window */}
      <button onClick={openAddEntry}>Add Entry</button>

      {/* FR007: the message after saving */}
      {message && <p role="status">{message}</p>}

      {/* FR006: the window, only shown while isAddEntryOpen is true */}
      {isAddEntryOpen && (
        <div>
          <p>
            <button onClick={() => setIsAddEntryOpen(false)}>Close</button>
            New Entry
          </p>

          {/* FR007: the form (FR009 and FR010 are checked inside it) */}
          <EntryForm entries={entries} addEntry={addEntry}></EntryForm>
        </div>
      )}

      {/* FR011: shown instead of cards while the diary is empty */}
      {isLoaded && entries.length === 0 && (
        <p>No entries yet. Click "Add Entry" to save your memories.</p>
      )}

      {/* FR014: show details of only selected entry */}
      {selectedEntry && (
        <div>
          <p>
            <button onClick={() => setSelectedEntry(null)}>Close</button>
            Entry Details
          </p>
          <EntryDetails entry={selectedEntry} />
        </div>
      )}

      {/* FR011: the cards, newest first (each card is FR013) */}
      <EntryList entries={entries} onSelect={setSelectedEntry}></EntryList>
    </main>
  );
}
