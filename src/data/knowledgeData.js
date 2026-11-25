// Technical Knowledge Articles Repository
export const knowledgeCategories = [
  { id: "all", name: "All Topics" },
  { id: "java", name: "Java Core" },
  { id: "spring-boot", name: "Spring Boot" },
  { id: "database", name: "Database & SQL" },
  { id: "architecture", name: "Architecture" }
];

export const knowledgeArticles = [
  {
    id: "spring-boot-rest-apis",
    slug: "mastering-spring-boot-rest-apis",
    category: "spring-boot",
    categoryLabel: "Spring Boot",
    title: "Mastering Spring Boot REST APIs: DTOs, Bean Validation & Global Exception Handling",
    publishedDate: "October 2024",
    readTime: "7 min read",
    summary:
      "A complete guide to designing robust enterprise RESTful services using clean DTO projection patterns, declarative Jakarta validation, and centralized ControllerAdvice error responses.",
    tags: ["Spring Boot", "REST API", "Jakarta EE", "Validation", "Java"],
    tableOfContents: [
      { id: "introduction", title: "Why Architecture Matters in REST APIs" },
      { id: "dto-pattern", title: "The DTO Separation Pattern" },
      { id: "validation", title: "Defensive Bean Validation" },
      { id: "exception-handling", title: "Centralized Global Exception Handling" },
      { id: "key-takeaways", title: "Key Engineering Takeaways" }
    ],
    sections: [
      {
        id: "introduction",
        heading: "Why Architecture Matters in REST APIs",
        content: `In high-throughput enterprise systems, an HTTP controller should never expose JPA entities directly to the client. Direct exposure couples your database schema to public API contracts, causes serialization leaks, and introduces severe mass-assignment security vulnerabilities.
        
During my work on Kerala Government applications at Keltron ITBG, ensuring strict contract boundaries between our database models and consumer payloads was essential to maintaining zero breaking changes across distributed citizen and administrative services.`
      },
      {
        id: "dto-pattern",
        heading: "The DTO Separation Pattern",
        content: `By defining dedicated request and response records (or classes), you create an immutable contract. In modern Java 17+, records provide boilerplate-free DTOs with concise value-based semantics.`,
        codeSnippet: {
          language: "java",
          filename: "PetShopRegistrationRequest.java",
          code: `package com.keltron.animalhusbandry.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record PetShopRegistrationRequest(
    @NotBlank(message = "Shop name cannot be blank")
    @Size(min = 3, max = 100, message = "Shop name must be between 3 and 100 characters")
    String shopName,

    @NotBlank(message = "Owner name is required")
    String ownerName,

    @Email(message = "Valid email address must be provided")
    @NotBlank(message = "Email is required")
    String email,

    @NotNull(message = "District ID is mandatory")
    Long districtId,

    @NotBlank(message = "License applicant PAN / GSTIN is required")
    String taxIdentifier
) {}`
        }
      },
      {
        id: "validation",
        heading: "Defensive Bean Validation",
        content: `Annotate controller request arguments with @Valid to trigger Jakarta Bean Validation before any controller body executes. If validation fails, Spring automatically throws a MethodArgumentNotValidException that can be gracefully caught.`,
        codeSnippet: {
          language: "java",
          filename: "PetShopController.java",
          code: `@RestController
@RequestMapping("/api/v1/pet-shops")
@RequiredArgsConstructor
public class PetShopController {

    private final PetShopRegistrationService service;

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseEntity<ApiResponse<RegistrationSummaryDto>> registerPetShop(
            @Valid @RequestBody PetShopRegistrationRequest request) {
        
        RegistrationSummaryDto summary = service.processRegistration(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Pet shop registration submitted successfully", summary));
    }
}`
        }
      },
      {
        id: "exception-handling",
        heading: "Centralized Global Exception Handling",
        content: `Never leak raw stack traces or internal database SQL exceptions to API consumers. Using @RestControllerAdvice centralizes all error formats into a predictable RFC-compliant response structure.`,
        codeSnippet: {
          language: "java",
          filename: "GlobalExceptionHandler.java",
          code: `@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<ErrorResponse> handleNotFound(ResourceNotFoundException ex) {
        ErrorResponse error = new ErrorResponse(
            HttpStatus.NOT_FOUND.value(),
            "RESOURCE_NOT_FOUND",
            ex.getMessage(),
            Instant.now()
        );
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(error);
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ValidationErrorResponse> handleValidation(MethodArgumentNotValidException ex) {
        Map<String, String> fieldErrors = new HashMap<>();
        ex.getBindingResult().getFieldErrors().forEach(err -> 
            fieldErrors.put(err.getField(), err.getDefaultMessage()));

        ValidationErrorResponse response = new ValidationErrorResponse(
            HttpStatus.BAD_REQUEST.value(),
            "VALIDATION_FAILED",
            "One or more fields failed validation criteria",
            fieldErrors,
            Instant.now()
        );
        return ResponseEntity.badRequest().body(response);
    }
}`
        }
      },
      {
        id: "key-takeaways",
        heading: "Key Engineering Takeaways",
        content: `1. Always decouple database entities from HTTP payloads using DTOs.
2. Validate incoming data declaratively at the controller boundary.
3. Keep HTTP controllers thin; delegate orchestration to transactional service layers.
4. Return standardized JSON envelopes containing HTTP status, message, payload, and timestamps.`
      }
    ]
  },
  {
    id: "spring-data-jpa-hibernate",
    slug: "mastering-spring-data-jpa-and-hibernate",
    category: "database",
    categoryLabel: "Database & SQL",
    title: "Understanding Spring Data JPA & Hibernate: Transaction Boundaries and N+1 Query Resolution",
    publishedDate: "November 2024",
    readTime: "8 min read",
    summary:
      "A deep dive into JPA entity lifecycles, transactional isolation boundaries, and practical techniques to eliminate the notorious N+1 query problem using fetch joins and EntityGraphs.",
    tags: ["JPA", "Hibernate", "PostgreSQL", "SQL", "Performance"],
    tableOfContents: [
      { id: "jpa-lifecycle", title: "The JPA Persistence Context" },
      { id: "transaction-boundaries", title: "Managing @Transactional Boundaries" },
      { id: "n-plus-one", title: "The N+1 Query Anti-Pattern" },
      { id: "resolution-strategies", title: "Resolution Strategies: JOIN FETCH & EntityGraph" },
      { id: "summary", title: "Summary Checklist" }
    ],
    sections: [
      {
        id: "jpa-lifecycle",
        heading: "The JPA Persistence Context",
        content: `The Persistence Context in Hibernate acts as a first-level cache holding managed entities. When you modify a property of a managed entity inside a transaction, Hibernate automatically dirty-checks the instance and generates the UPDATE statement upon transaction commit—no explicit save() call is strictly required.`
      },
      {
        id: "transaction-boundaries",
        heading: "Managing @Transactional Boundaries",
        content: `Avoid placing @Transactional on controllers. Place it at the service boundary where business logic executes. For read-heavy operations, always mark transactions as readOnly = true to allow Hibernate to skip dirty-checking overhead and enable JDBC driver optimizations.`,
        codeSnippet: {
          language: "java",
          filename: "LabInventoryService.java",
          code: `@Service
@RequiredArgsConstructor
public class LabInventoryService {

    private final ChemicalStockRepository stockRepository;
    private final StockAuditRepository auditRepository;

    @Transactional(readOnly = true)
    public List<ChemicalStockDto> getLowStockAlerts(Long labId) {
        return stockRepository.findLowStockChemicals(labId);
    }

    @Transactional(isolation = Isolation.READ_COMMITTED)
    public StockIssueResult issueChemicalStock(StockIssueRequest request) {
        ChemicalStock stock = stockRepository.findByIdWithLock(request.stockId())
            .orElseThrow(() -> new ResourceNotFoundException("Chemical stock not found"));

        stock.decrementQuantity(request.quantity());
        auditRepository.save(new StockAuditLog(stock, request.issuedTo(), Instant.now()));

        return new StockIssueResult(stock.getId(), stock.getRemainingQuantity());
    }
}`
        }
      },
      {
        id: "n-plus-one",
        heading: "The N+1 Query Anti-Pattern",
        content: `When querying parent entities with a lazy @OneToMany relationship, iterating over children triggers an individual SELECT query for every parent record. If you query 100 pet shops, Hibernate executes 1 query for the list and 100 individual queries for the certificates (101 total queries), choking database throughput.`
      },
      {
        id: "resolution-strategies",
        heading: "Resolution Strategies: JOIN FETCH & EntityGraph",
        content: `Resolve N+1 problems using explicit JPQL JOIN FETCH or declarative @EntityGraph annotations. This forces Hibernate to retrieve both parent and related children in a single optimized SQL join.`,
        codeSnippet: {
          language: "java",
          filename: "PetShopRepository.java",
          code: `public interface PetShopRepository extends JpaRepository<PetShop, Long> {

    // Resolves N+1 using explicit JPQL JOIN FETCH
    @Query("SELECT DISTINCT ps FROM PetShop ps LEFT JOIN FETCH ps.licenses WHERE ps.district.id = :districtId")
    List<PetShop> findByDistrictWithLicenses(@Param("districtId") Long districtId);

    // Alternative: Declarative EntityGraph
    @EntityGraph(attributePaths = {"licenses", "district", "inspectionRecords"})
    Optional<PetShop> findDetailedById(Long id);
}`
        }
      },
      {
        id: "summary",
        heading: "Summary Checklist",
        content: `• Always default @OneToMany and @ManyToOne to FetchType.LAZY.
• Use @Transactional(readOnly = true) on query service methods.
• Utilize JOIN FETCH or @EntityGraph whenever navigating relationships in collections.
• Enable spring.jpa.show-sql and SQL comment formatting during development to inspect query counts.`
      }
    ]
  },
  {
    id: "microservices-spring-cloud",
    slug: "architecting-microservices-with-spring-cloud",
    category: "architecture",
    categoryLabel: "Architecture",
    title: "Architecting Microservices with Spring Cloud: API Gateway, Eureka & Centralized Config",
    publishedDate: "November 2024",
    readTime: "9 min read",
    summary:
      "Practical architecture guide covering distributed service registration, dynamic routing via Spring Cloud Gateway, client-side load balancing, and centralized external configuration.",
    tags: ["Microservices", "Spring Cloud", "API Gateway", "Eureka", "Architecture"],
    tableOfContents: [
      { id: "gateway-role", title: "The Role of Spring Cloud Gateway" },
      { id: "service-discovery", title: "Dynamic Service Registration with Eureka" },
      { id: "routing-config", title: "Route Predicates and Gateway Filters" },
      { id: "resilience", title: "Fault Tolerance and Circuit Breakers" },
      { id: "takeaways", title: "Architecture Principles" }
    ],
    sections: [
      {
        id: "gateway-role",
        heading: "The Role of Spring Cloud Gateway",
        content: `In multi-service systems, exposing individual microservice endpoints directly to web and mobile clients introduces high coupling, CORS complexities, and fragmented authentication logic. An API Gateway acts as the unified reverse-proxy entry point, handling cross-cutting concerns like token validation, rate limiting, and request transformation.`
      },
      {
        id: "service-discovery",
        heading: "Dynamic Service Registration with Eureka",
        content: `Rather than hardcoding IP addresses or DNS endpoints, microservices register their host, port, and health check URLs with a Netflix Eureka Service Registry upon boot. The gateway inspects Eureka dynamically to route requests without manual configuration when instances scale.`,
        codeSnippet: {
          language: "yaml",
          filename: "application.yml (Gateway Service)",
          code: `server:
  port: 8080

spring:
  application:
    name: api-gateway
  cloud:
    gateway:
      discovery:
        locator:
          enabled: true
          lower-case-service-id: true
      routes:
        - id: animal-service
          uri: lb://ANIMAL-HUSBANDRY-SERVICE
          predicates:
            - Path=/api/v1/animals/**, /api/v1/pet-shops/**
          filters:
            - AddRequestHeader=X-Gateway-Source, Athul-API-Gateway
            - name: CircuitBreaker
              args:
                name: animalServiceBreaker
                fallbackUri: forward:/fallback/animal-service

eureka:
  client:
    service-url:
      defaultZone: http://localhost:8761/eureka/`
        }
      },
      {
        id: "routing-config",
        heading: "Route Predicates and Gateway Filters",
        content: `Spring Cloud Gateway routes requests based on predicates (Path, Header, Method, Query). Gateway filters enable intercepting inbound requests before forwarding them to downstream services—for example, verifying JWT claims or measuring latency.`,
        codeSnippet: {
          language: "java",
          filename: "JwtAuthenticationFilter.java",
          code: `@Component
public class JwtAuthenticationFilter extends AbstractGatewayFilterFactory<JwtAuthenticationFilter.Config> {

    @Autowired
    private JwtUtils jwtUtils;

    public JwtAuthenticationFilter() {
        super(Config.class);
    }

    @Override
    public GatewayFilter apply(Config config) {
        return (exchange, chain) -> {
            ServerHttpRequest request = exchange.getRequest();
            
            if (!request.getHeaders().containsKey(HttpHeaders.AUTHORIZATION)) {
                return onError(exchange, "Missing Authorization Header", HttpStatus.UNAUTHORIZED);
            }

            String authHeader = request.getHeaders().getFirst(HttpHeaders.AUTHORIZATION);
            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                return onError(exchange, "Invalid Authorization Token Format", HttpStatus.UNAUTHORIZED);
            }

            String token = authHeader.substring(7);
            if (!jwtUtils.validateToken(token)) {
                return onError(exchange, "Expired or Invalid JWT Token", HttpStatus.UNAUTHORIZED);
            }

            String username = jwtUtils.extractUsername(token);
            ServerHttpRequest mutatedRequest = request.mutate()
                .header("X-Authenticated-User", username)
                .build();

            return chain.filter(exchange.mutate().request(mutatedRequest).build());
        };
    }

    public static class Config {}
}`
        }
      },
      {
        id: "resilience",
        heading: "Fault Tolerance and Circuit Breakers",
        content: `When a downstream service degrades, cascading failures can bring down the entire cluster. By integrating Resilience4j Circuit Breakers into Spring Cloud Gateway, failing calls trip the breaker and return fallback responses instantly while giving the failing service room to recover.`
      },
      {
        id: "takeaways",
        heading: "Architecture Principles",
        content: `• Never expose internal microservice ports to public networks; route via the Gateway.
• Centralize authentication and token verification at the Gateway layer.
• Decouple service locations using dynamic discovery (Eureka).
• Implement circuit breakers to guarantee graceful degradation under peak load.`
      }
    ]
  },
  {
    id: "postgresql-schema-modeling",
    slug: "postgresql-relational-modeling-and-indexing",
    category: "database",
    categoryLabel: "Database & SQL",
    title: "PostgreSQL Relational Modeling: Indexing Strategies, Constraints & ACID Guarantees",
    publishedDate: "December 2024",
    readTime: "7 min read",
    summary:
      "Practical schema design patterns for PostgreSQL: B-Tree and GIN indexing, foreign key cascade strategies, check constraints, and writing performant analytical queries.",
    tags: ["PostgreSQL", "SQL", "Indexing", "Database", "Performance"],
    tableOfContents: [
      { id: "constraints", title: "Integrity Through Database Constraints" },
      { id: "indexing-strategies", title: "Index Types & When to Use Them" },
      { id: "query-optimization", title: "EXPLAIN ANALYZE & Query Optimization" },
      { id: "schema-sample", title: "Production Schema Walkthrough" }
    ],
    sections: [
      {
        id: "constraints",
        heading: "Integrity Through Database Constraints",
        content: `Application-level validation can be bypassed by direct database connections or concurrent race conditions. Hardening your PostgreSQL schema with CHECK constraints, foreign key referential actions, and UNIQUE composite indexes ensures your data remains self-defending and incorruptible.`
      },
      {
        id: "indexing-strategies",
        heading: "Index Types & When to Use Them",
        content: `Default B-Tree indexes excel at equality (=) and range (<, >, BETWEEN) comparisons on numerical, date, and string columns. For text search or tag arrays, PostgreSQL's Generalized Inverted Index (GIN) provides sub-millisecond lookups across complex collections.`
      },
      {
        id: "schema-sample",
        heading: "Production Schema Walkthrough",
        content: `Here is an enterprise table definition illustrating sensible UUID primary keys, foreign key constraints with indexes, and custom validation checks.`,
        codeSnippet: {
          language: "sql",
          filename: "V1__create_pet_shop_registry.sql",
          code: `-- PostgreSQL 15 Enterprise Schema Definition
CREATE TABLE districts (
    id SERIAL PRIMARY KEY,
    name VARCHAR(80) NOT NULL UNIQUE,
    state_code VARCHAR(10) NOT NULL DEFAULT 'KL',
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE pet_shops (
    id BIGSERIAL PRIMARY KEY,
    registration_number VARCHAR(60) NOT NULL UNIQUE,
    shop_name VARCHAR(120) NOT NULL,
    owner_name VARCHAR(100) NOT NULL,
    email VARCHAR(120) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    district_id INT NOT NULL REFERENCES districts(id) ON DELETE RESTRICT,
    status VARCHAR(30) NOT NULL DEFAULT 'PENDING_VERIFICATION',
    inspection_score NUMERIC(5,2) CHECK (inspection_score >= 0.00 AND inspection_score <= 100.00),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_status_valid CHECK (status IN ('PENDING_VERIFICATION', 'INSPECTION_SCHEDULED', 'APPROVED', 'REJECTED', 'SUSPENDED'))
);

-- Compound Index for filtered search operations
CREATE INDEX idx_pet_shops_district_status ON pet_shops(district_id, status);
CREATE INDEX idx_pet_shops_email ON pet_shops(email);`
        }
      },
      {
        id: "query-optimization",
        heading: "EXPLAIN ANALYZE & Query Optimization",
        content: `Always run EXPLAIN (ANALYZE, BUFFERS) before deploying critical queries to production. Watch out for Sequential Scans on large tables where an index was expected, and look for Hash Joins converting to slow Nested Loops when cardinality estimations diverge.`
      }
    ]
  },
  {
    id: "java-17-streams-functional",
    slug: "java-17-streams-and-functional-pipelines",
    category: "java",
    categoryLabel: "Java Core",
    title: "Java 17 Streams & Functional Pipelines: Writing Clean, High-Throughput Business Logic",
    publishedDate: "January 2025",
    readTime: "6 min read",
    summary:
      "How to leverage Java Streams, Collectors, Method References, and Optional chains to write expressive, null-safe, and performant functional data transformations.",
    tags: ["Java 17", "Streams", "Functional Programming", "OOP", "Clean Code"],
    tableOfContents: [
      { id: "imperative-vs-functional", title: "Imperative Loops vs. Functional Streams" },
      { id: "collectors", title: "Advanced Grouping & Partitioning with Collectors" },
      { id: "stream-performance", title: "Stream Performance Pitfalls to Avoid" },
      { id: "real-world-example", title: "Real-World Pipeline Example" }
    ],
    sections: [
      {
        id: "imperative-vs-functional",
        heading: "Imperative Loops vs. Functional Streams",
        content: `Imperative code requires managing loop counters, mutable accumulator collections, and nested conditional guards. Java Streams express WHAT transformations to apply rather than HOW to iterate, eliminating off-by-one errors and dramatically improving code review readability.`
      },
      {
        id: "real-world-example",
        heading: "Real-World Pipeline Example",
        content: `Here is a practical stream transformation aggregating laboratory inventory chemicals by manufacturer, filtering expired stocks, and calculating total monetary valuation.`,
        codeSnippet: {
          language: "java",
          filename: "InventoryMetricsCalculator.java",
          code: `public record StockMetrics(
    String manufacturer,
    long activeBatchCount,
    BigDecimal totalValuation
) {}

public List<StockMetrics> calculateManufacturerMetrics(List<ChemicalStock> stocks) {
    LocalDate today = LocalDate.now();

    return stocks.stream()
        .filter(Objects::nonNull)
        .filter(s -> s.getExpiryDate().isAfter(today)) // exclude expired batches
        .filter(s -> s.getQuantity() > 0)
        .collect(Collectors.groupingBy(
            ChemicalStock::getManufacturer,
            Collectors.collectingAndThen(
                Collectors.toList(),
                batchList -> {
                    long count = batchList.size();
                    BigDecimal totalVal = batchList.stream()
                        .map(b -> b.getUnitPrice().multiply(BigDecimal.valueOf(b.getQuantity())))
                        .reduce(BigDecimal.ZERO, BigDecimal::add);
                    return new StockMetrics(batchList.get(0).getManufacturer(), count, totalVal);
                }
            )
        ))
        .values()
        .stream()
        .sorted(Comparator.comparing(StockMetrics::totalValuation).reversed())
        .toList();
}`
        }
      },
      {
        id: "collectors",
        heading: "Advanced Grouping & Partitioning with Collectors",
        content: `Using Collectors.partitioningBy splits a stream into two lists based on a Predicate in a single pass. Collectors.toMap, summarizingDouble, and joining are essential utilities for backend report generation.`
      },
      {
        id: "stream-performance",
        heading: "Stream Performance Pitfalls to Avoid",
        content: `• Do not use .parallelStream() by default; parallel streams share the common ForkJoinPool and can starve HTTP request worker threads.
• For primitive numeric streams, always prefer IntStream and LongStream over Stream<Integer> to avoid boxing overhead.
• Streams are single-use; attempting to traverse a consumed stream throws an IllegalStateException.`
      }
    ]
  },
  {
    id: "spring-security-jwt-rbac",
    slug: "spring-security-and-jwt-stateless-rbac",
    category: "spring-boot",
    categoryLabel: "Spring Boot",
    title: "Spring Security & JWT Authentication: Stateless Role-Based Access Control (RBAC)",
    publishedDate: "February 2025",
    readTime: "8 min read",
    summary:
      "Implementing modern, stateless JWT security in Spring Boot 3 without deprecated WebSecurityConfigurerAdapter, featuring custom authentication entry points and granular role guards.",
    tags: ["Spring Security", "JWT", "Spring Boot", "Authentication", "RBAC"],
    tableOfContents: [
      { id: "stateless-security", title: "Stateless Authentication in Modern Architecture" },
      { id: "security-filter-chain", title: "Configuring the SecurityFilterChain" },
      { id: "jwt-verification", title: "Custom JWT Request Filter" },
      { id: "method-security", title: "Granular Method Security with @PreAuthorize" }
    ],
    sections: [
      {
        id: "stateless-security",
        heading: "Stateless Authentication in Modern Architecture",
        content: `Traditional HTTP sessions rely on server-side state stored in memory or distributed caches (Redis). In stateless microservices, every request carries a digitally signed JSON Web Token (JWT) in the Authorization header. Downstream services cryptographically verify the token signature without querying an authentication database on every call.`
      },
      {
        id: "security-filter-chain",
        heading: "Configuring the SecurityFilterChain",
        content: `Spring Security 6 (Spring Boot 3) deprecates extending WebSecurityConfigurerAdapter in favor of defining a component-based SecurityFilterChain bean with lambda-style DSL configuration.`,
        codeSnippet: {
          language: "java",
          filename: "SecurityConfig.java",
          code: `@Configuration
@EnableWebSecurity
@EnableMethodSecurity(prePostEnabled = true)
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;
    private final AuthenticationProvider authenticationProvider;
    private final CustomAuthenticationEntryPoint unauthorizedHandler;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
            .cors(Customizer.withDefaults())
            .exceptionHandling(ex -> ex.authenticationEntryPoint(unauthorizedHandler))
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/v1/auth/**", "/actuator/health", "/v3/api-docs/**").permitAll()
                .requestMatchers("/api/v1/admin/**").hasRole("ADMIN")
                .requestMatchers("/api/v1/inspector/**").hasAnyRole("INSPECTOR", "ADMIN")
                .anyRequest().authenticated()
            )
            .authenticationProvider(authenticationProvider)
            .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}`
        }
      },
      {
        id: "method-security",
        heading: "Granular Method Security with @PreAuthorize",
        content: `Enable @EnableMethodSecurity to guard service methods using Spring Expression Language (SpEL). This ensures that even if a URL route is improperly opened, business logic remains protected by declarative permission checks.`,
        codeSnippet: {
          language: "java",
          filename: "BreederApprovalService.java",
          code: `@Service
public class BreederApprovalService {

    @PreAuthorize("hasRole('ADMIN') or hasAuthority('BREEDER_APPROVE')")
    public ApprovalDecision approveBreederLicense(Long applicationId, ApprovalNotes notes) {
        // Business logic guarded by role authority
        return processApproval(applicationId, notes);
    }
}`
        }
      }
    ]
  }
];
