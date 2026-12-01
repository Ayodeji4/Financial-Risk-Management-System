package com.financialrisk.riskapi;

import org.springframework.boot.SpringApplication;

public class TestRiskApiApplication {

	public static void main(String[] args) {
		SpringApplication.from(RiskApiApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
