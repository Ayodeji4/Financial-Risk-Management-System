package com.financialrisk.riskapi;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;

import java.math.BigDecimal;

public record CreateRiskProfileRequest(
        @NotBlank String name,
        @NotBlank String type,
        @PositiveOrZero BigDecimal creditExposure,
        @DecimalMin("0") int riskScore,
        RiskLevel riskLevel
) {
}
