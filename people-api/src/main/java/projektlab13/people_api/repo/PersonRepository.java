package projektlab13.people_api.repo;



import org.springframework.data.jpa.repository.JpaRepository;
import projektlab13.people_api.model.PersonEntity;

public interface PersonRepository extends JpaRepository<PersonEntity, Long> {
}