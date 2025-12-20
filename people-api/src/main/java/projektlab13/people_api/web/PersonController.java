package projektlab13.people_api.web;



import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import projektlab13.people_api.model.AddressEmbeddable;
import projektlab13.people_api.model.PersonEntity;
import projektlab13.people_api.repo.PersonRepository;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/people")
@CrossOrigin(origins = "http://localhost:4200")
public class PersonController {

    private final PersonRepository repo;

    public PersonController(PersonRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<PersonEntity> getAll() {
        return repo.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<PersonEntity> getOne(@PathVariable Long id) {
        return repo.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<PersonEntity> create(@RequestBody PersonEntity person) {
        if (person.getAddress() == null) {
            person.setAddress(new AddressEmbeddable());
        }
        PersonEntity saved = repo.save(person);
        return ResponseEntity
                .created(URI.create("/api/people/" + saved.getId()))
                .body(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (!repo.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        repo.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
