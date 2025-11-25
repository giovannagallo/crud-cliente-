package umc.devapp.crud_cliente.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import umc.devapp.crud_cliente.entity.Cliente;
import umc.devapp.crud_cliente.repository.ClienteRepository;

import java.util.List;

@Service
public class ClienteService {
    private final ClienteRepository repo;
    public ClienteService(ClienteRepository repo) { this.repo = repo; }

    public List<Cliente> listar() { return repo.findAll(); }
    public Cliente buscar(Long id) { return repo.findById(id).orElse(null); }

    @Transactional
    public Cliente criar(Cliente c) {
        c.setId(null); // garante INSERT
        if (repo.existsByCpf(c.getCpf())) {
            throw new DuplicateCpfException("CPF já cadastrado: " + c.getCpf());
        }
        return repo.save(c);
    }

    @Transactional
    public Cliente atualizar(Long id, Cliente c) {
        Cliente existente = buscar(id);
        if (existente == null) return null;

        if (c.getCpf() != null && repo.existsByCpfAndIdNot(c.getCpf(), id)) {
            throw new DuplicateCpfException("CPF já cadastrado: " + c.getCpf());
        }

        c.setId(id);
        return repo.save(c);
    }

    public void deletar(Long id) { repo.deleteById(id); }
    
    public Cliente salvar(Cliente c) {
    // comportamento “genérico”: cria se id==null, atualiza se id!=null
    if (c.getId() == null) {
        return criar(c);        // aplica validação de CPF do criar(...)
    } else {
        return atualizar(c.getId(), c); // valida e atualiza
    }
}
}
