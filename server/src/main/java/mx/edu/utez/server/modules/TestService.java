package mx.edu.utez.server.modules;

import mx.edu.utez.server.utils.ApiResponseDto;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

@Service
public class TestService {

    public ResponseEntity<ApiResponseDto> saludo (String nombre, String apellido){
        ApiResponseDto body = new ApiResponseDto();
        body.setData("hola " + nombre + " "+ apellido+ " como has estau¿");
        body.setError(false);
        body.setStatus(HttpStatus.OK);
        body.setMessage("operación realizada con éxito");

        return new ResponseEntity<>(body, body.getStatus());
    }
}
