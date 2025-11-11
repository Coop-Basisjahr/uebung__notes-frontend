package coop.ch.md.controller;

import coop.ch.md.data.Note;
import coop.ch.md.data.dto.NewNoteDto;
import coop.ch.md.service.NoteService;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

import static org.springframework.http.HttpStatus.NOT_FOUND;

@RestController
@RequestMapping("/api/note")
public class NoteController {

    private final NoteService noteService;

    public NoteController(NoteService noteService) {
        this.noteService = noteService;
    }

    @GetMapping
    public List<Note> getAllNotes() {
        return noteService.findAll();
    }

    @GetMapping("/{id}")
    public Note getNoteById(@PathVariable long id) {
        try {
            return noteService.findById(id);
        } catch (EntityNotFoundException e) {
            throw new ResponseStatusException(NOT_FOUND, e.getMessage());
        }
    }

    @PostMapping
    public Note saveNewNote(@RequestBody NewNoteDto dto) {
        return noteService.save(new Note(dto));
    }

    @PutMapping("/{id}")
    public Note saveNote(@PathVariable long id, @RequestBody Note note) {
        if (!noteService.idExists(id)) throw new ResponseStatusException(NOT_FOUND);
        return noteService.save(note);
    }

    @DeleteMapping("/{id}")
    public void deleteNote(@PathVariable long id) {
        noteService.deleteById(id);
    }
}
