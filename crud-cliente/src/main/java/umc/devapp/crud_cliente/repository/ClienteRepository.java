package umc.devapp.crud_cliente.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import umc.devapp.crud_cliente.entity.Cliente;

public interface ClienteRepository extends JpaRepository<Cliente, Long> {
    boolean existsByCpfAndIdNot(String cpf, Long id);
    boolean existsByCpf(String cpf);
}
