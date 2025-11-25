// src/main/java/umc/devapp/crud_cliente/service/DuplicateCpfException.java
package umc.devapp.crud_cliente.service;

public class DuplicateCpfException extends RuntimeException {
    public DuplicateCpfException(String message) { super(message); }
}
