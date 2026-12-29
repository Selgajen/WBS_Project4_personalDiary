import { useState } from "react";

// Today's date in local time as year-month-day, the format a date field needs.
function getToday() {
    return new Date().toLocaleDateString("en-CA");
}

export default function EntryForm({addEntry}) {
    const [title, setTitle] = useState("");
    const [date1, setDate1] = useState(getToday());
    const [img1, setImg1] = useState("");
    const [content, setContent] = useState("");

    function handleSubmit(e) {
        e.preventDefault(); // stops the browser from reloading the page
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
            <button type="submit">Save</button>
        </form>
    );
}
