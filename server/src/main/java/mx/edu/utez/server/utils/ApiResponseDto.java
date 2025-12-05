package mx.edu.utez.server.utils;

import lombok.Data;
import org.springframework.http.HttpStatus;

@Data
public class ApiResponseDto {

    public Object data;
    public HttpStatus status;
    public boolean error;
    public String message;
}
