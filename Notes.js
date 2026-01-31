import './Notes.css';
import Note from './Note';

const Notes = (props) => {
  return (
    <div className="notes">
      {props.notes.map((note, index) => (
        <Note key={index} title={note.title} text={note.text} onDelete={() => props.onDelete(index)} onUpdate={(updatedNote) => props.onUpdate(index, updatedNote)} />
      ))}
    </div>
  );
}

export default Notes;




      
          