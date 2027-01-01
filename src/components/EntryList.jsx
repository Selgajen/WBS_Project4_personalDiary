// EntryList.jsx — the homepage list of entries. Yours to write.
//
// The marker below names a requirement from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads it.

// FR011 — Homepage list.
// The entries, rendered newest first. The sorting is a comparator over dates —
// the agent can write that part with you. Turning the sorted data into cards on
// the page is the part that is yours.
import EntryCard from "./EntryCard";

// FR011: shows all entries as a list of cards
export default function EntryList({ entries, onSelect }) {
    // FR011: sort by date, newest first (makes a sorted copy)
    const sortedEntries = entries.toSorted((a, b) =>
        b.date1.localeCompare(a.date1),
    );
    return (
        <div>
            {/* FR011: turn each entry into a card (FR013) */}
            {sortedEntries.map((i) => (
                <EntryCard 
                    onClick={() => onSelect(i)}
                    key={i.date1}
                    title={i.title}
                    img1={i.img1}
                    date1={i.date1}
                ></EntryCard>
            ))}
        </div>
    );
}


