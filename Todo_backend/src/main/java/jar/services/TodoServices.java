package jar.services;

import jar.model.Todo;
import jar.repo.TodoRepo;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TodoServices {

    private final TodoRepo repo;

    public TodoServices(TodoRepo repo) {
        this.repo = repo;
    }

    public Todo create(Todo todo) {
        return repo.save(todo);
    }

    public List<Todo> getAll() {
        return repo.findAll();
    }

    public Todo getById(Long id) {
        return repo.findById(id).orElseThrow();
    }

    public Todo update(Long id, Todo updated) {
        Todo todo = repo.findById(id).orElseThrow();
        todo.setTitle(updated.getTitle());
        todo.setDescription(updated.getDescription());
        todo.setCompleted(updated.isCompleted());
        return repo.save(todo);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }
}
