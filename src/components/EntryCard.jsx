// EntryCard.jsx — one entry, as it appears on the homepage. Yours to write.
//
// The marker below names a requirement from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads it.

// FR013 — Card layout.
// A single diary entry rendered as a card: its preview image, its date and its
// title. Clicking it is what opens the detail modal (FR014), so this component
// needs some way to say it was clicked.

export default function EntryCard({title,img1,date1,content}) {
  return (
    <div>
      <h2>{title}</h2>
      <img className="diary-image" 
      src={img1} 
      alt="sunset"/>
      <p>{date1}</p>
       <p>{content}</p>
    </div>

  )
}
