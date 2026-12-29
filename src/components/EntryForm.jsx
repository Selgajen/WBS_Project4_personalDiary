import { useState } from "react";

// Today's date in local time as year-month-day, the format a date field needs.
function getToday() {
    return new Date().toLocaleDateString("en-CA");
}

export default function EntryForm({entries, addEntry}) {
    const [title, setTitle] = useState("");
    const [date1, setDate1] = useState(getToday());
    const [img1, setImg1] = useState("");
    const [content, setContent] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(e) {
        e.preventDefault(); // stops the browser from reloading the page
        // FR010: all four fields must be filled

        const missing = [];
        if(!title.trim()) missing.push("Title");
        if(!date1) missing.push("Date");
        if(!img1) missing.push("Image URL");
        if(!content.trim()) missing.push("Content");
        if(missing.length>0) {
            setError("Please fill in : " + missing.join(", "));
            return;
        }

        
        // FR009: only one entry per date chosen in the form
        const isDateTaken = entries.some((entry) => entry.date1 === date1);
        if (isDateTaken) {
            setError("You already have an entry for this day. Please choose another date.");
            return;
        }

        addEntry({ title, date1, img1, content });
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="title">Title</label>
                <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)}/>
            </div>
            <div>
                <label htmlFor="date1">Date</label>
                <input id="date1" type="date" value={date1} onChange={(e) => setDate1(e.target.value)}/>
            </div>
            <div>
                <label htmlFor="img1">Image URL</label>
                <input id="img1" type="url" value={img1} onChange={(e) => setImg1(e.target.value)}/>
            </div>
            <div>
                <label htmlFor="content">Content</label>
                <textarea id="content" value={content} onChange={(e) => setContent(e.target.value)}/>
            </div>
            {error && <p role="alert">{error}</p>}
            <button type="submit">Save</button>
        </form>
    );
}
