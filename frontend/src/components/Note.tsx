import { useState } from "react";
import { NoteDto, NoteType } from "../types";

type NoteProps = {
    note: NoteType;
    onDelete: (id: number) => void;
    onUpdate: (id: number, newNote: NoteDto) => void;
}

export default function Note(props: NoteProps) {
    const [editClass, setEditClass] = useState<string>("");
    const [note, setNote] = useState<NoteType>(props.note);

    const toggleEditMode = () => {
        setEditClass(editClass ? "" : "edit");
        setNote(props.note);
    }

    const updateNote = (e: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>) => {
        setNote(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    }

    const onSubmit = () => {
        props.onUpdate(props.note.id, note);
        toggleEditMode();
    }

    return <div className={`note ${editClass}`}>
        <button className="delete" onClick={() => props.onDelete(props.note.id)}>x</button>
        <div className="content">
            <div className="display">
                <p className="title">{props.note.title}</p>
                <p className="content">{props.note.content}</p>
                <button onClick={toggleEditMode} className="edit">edit</button>
            </div>
            <form className="form" onSubmit={onSubmit}>
                <input className="edit-text" type="text" name="title" value={note.title} onChange={updateNote} />
                <textarea className="edit-text" name="content" value={note.content} onChange={updateNote} /><br />
                <button onClick={toggleEditMode}>cancel</button>
                <input type="submit" value="save" />
            </form>
        </div>
    </div>
}
