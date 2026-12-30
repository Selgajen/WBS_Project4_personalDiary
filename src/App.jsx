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
import EntryList from "./components/EntryList";
import { useEffect, useState } from "react";
import EntryForm from "./components/EntryForm";
import { loadEntries, saveEntries } from "./storage";

export default function App() {
    const [isAddEntryOpen, setIsAddEntryOpen] = useState(false);
    const [entries, setEntries] = useState([]);
    const [message, setMessage] = useState("");

    const [isLoaded, setIsLoaded] = useState(false);

    // FR012 : to load the entires in local storage
    useEffect(() => {
        const data = loadEntries(); //
        setEntries(data);
        setIsLoaded(true);
    }, []);
    useEffect(() => {
        if (isLoaded) {
            saveEntries(entries);
        }
    }, [entries, isLoaded]);

    function addEntry(newEntry) {
        setEntries([...entries, newEntry]);
        setIsAddEntryOpen(false);
        setMessage("Entry saved");
    }

    function openAddEntry() {
        setMessage("");
        setIsAddEntryOpen(true);
    }

    return (
        <main>
            <h1>Personal Diary</h1>
            <button onClick={openAddEntry}>Add Entry</button>
            {message && <p role="status">{message}</p>}
            {isAddEntryOpen && (
                <div>
                    <p>
                        <button onClick={() => setIsAddEntryOpen(false)}>
                            Close
                        </button>
                        New Entry
                    </p>
                    <EntryForm
                        entries={entries}
                        addEntry={addEntry}
                    ></EntryForm>
                </div>
            )}

            <EntryList entries={entries}></EntryList>
        </main>
    );
}
