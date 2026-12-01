package com.financialrisk.riskapi;

import jakarta.validation.Valid;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/risk-profiles")
@CrossOrigin(origins = {"http://localhost:4200", "http://127.0.0.1:4200"})
@Tag(name = "Risk profiles", description = "Create and view credit risk profiles")
public class RiskProfileController {
    private final RiskProfileRepository repository;

    public RiskProfileController(RiskProfileRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    @Operation(summary = "List risk profiles")
    public List<RiskProfile> list() {
        return repository.findAll();
    }

    @PostMapping
    @Operation(summary = "Create a risk profile")
    @ResponseStatus(HttpStatus.CREATED)
    public RiskProfile create(@Valid @RequestBody CreateRiskProfileRequest request) {
        RiskProfile profile = new RiskProfile(
                request.name(),
                request.type(),
                request.creditExposure(),
                request.riskScore(),
                request.riskLevel()
        );
        return repository.save(profile);
    }
}
