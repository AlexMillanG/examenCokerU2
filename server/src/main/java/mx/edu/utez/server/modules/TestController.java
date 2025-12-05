package mx.edu.utez.server.modules;

import mx.edu.utez.server.utils.ApiResponseDto;
import mx.edu.utez.server.utils.RequestDto;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/examen")
public class TestController {

    @Autowired
    private TestService testService;

    @PostMapping
    public ResponseEntity<ApiResponseDto> saludo (@RequestBody RequestDto dto){
        return testService.saludo(dto.getNombre(), dto.getApellido());
    }

}
