package com.financialrisk.riskapi;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.web.context.WebApplicationContext;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest(
        webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
        properties = {
                "spring.datasource.url=jdbc:postgresql://127.0.0.1:1/riskdb?connectTimeout=1",
                "spring.datasource.driver-class-name=org.postgresql.Driver",
                "spring.datasource.hikari.connection-timeout=1000",
                "spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect",
                "spring.jpa.hibernate.ddl-auto=none"
        }
)
class DatabaseUnavailableIntegrationTests {
    @Autowired
    private WebApplicationContext webApplicationContext;

    @Test
    void startsWithoutDatabaseAndReturnsReadableUnavailableResponse() throws Exception {
        MockMvc mockMvc = org.springframework.test.web.servlet.setup.MockMvcBuilders
                .webAppContextSetup(webApplicationContext)
                .build();

        mockMvc.perform(get("/api/risk-profiles"))
                .andExpect(status().isServiceUnavailable())
                .andExpect(jsonPath("$.code").value("DATABASE_UNAVAILABLE"))
                .andExpect(jsonPath("$.message").value(
                        "The database is not connected. Start or connect the database, then retry."
                ));
    }
}
