package coop.ch.md.service;

import coop.ch.md.data.Note;
import coop.ch.md.repository.NoteRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class NoteService {

    private final NoteRepository noteRepo;

    public NoteService(NoteRepository noteRepo) {
        this.noteRepo = noteRepo;
    }

    public Note findById(long id) throws EntityNotFoundException {
        Optional<Note> optNote = noteRepo.findById(id);
        if (optNote.isEmpty()) throw new EntityNotFoundException();
        return optNote.get();
    }

    public List<Note> findAll() {
        return noteRepo.findAll();
    }

    public Note save(Note newNote) {
        return noteRepo.save(newNote);
    }

    public void deleteById(long id) {
        noteRepo.deleteById(id);
    }

    public boolean idExists(long id) {
        return noteRepo.existsById(id);
    }

}
