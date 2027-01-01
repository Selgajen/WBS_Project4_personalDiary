// FR014: displays the full entry when its card is clicked

export default function EntryDetails({entry}) {
  return (
<div>
    <h2>{entry.title}</h2>
    <p>{entry.date1}</p>
    <img src={entry.img1} alt={entry.title} />
    <p>{entry.content}</p>
</div>


  )
}