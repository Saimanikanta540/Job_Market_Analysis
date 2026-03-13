package com.jobmarket.config;

import com.jobmarket.model.*;
import com.jobmarket.repository.JobRepository;
import com.jobmarket.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataSeeder implements CommandLineRunner {

    private final JobRepository jobRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (jobRepository.count() == 0) {
            log.info("Seeding initial job data...");
            List<Job> jobs = List.of(
                Job.builder().jobTitle("Data Scientist").location("Bangalore").salary(1200000.0)
                    .skills("python,machine learning,tensorflow,sql,deep learning").description("Analyze complex datasets and build ML models").build(),
                Job.builder().jobTitle("Backend Developer").location("Mumbai").salary(900000.0)
                    .skills("java,spring boot,mysql,docker,rest api").description("Design and develop scalable backend services").build(),
                Job.builder().jobTitle("Frontend Developer").location("Pune").salary(800000.0)
                    .skills("react,javascript,typescript,css,html").description("Build responsive and dynamic user interfaces").build(),
                Job.builder().jobTitle("ML Engineer").location("Bangalore").salary(1500000.0)
                    .skills("python,pytorch,mlops,docker,kubernetes").description("Deploy and maintain ML models in production").build(),
                Job.builder().jobTitle("DevOps Engineer").location("Hyderabad").salary(1100000.0)
                    .skills("docker,kubernetes,aws,ci/cd,terraform").description("Manage cloud infrastructure and CI/CD pipelines").build(),
                Job.builder().jobTitle("Full Stack Developer").location("Delhi").salary(1000000.0)
                    .skills("react,node.js,mongodb,typescript,graphql").description("End-to-end web application development").build(),
                Job.builder().jobTitle("Data Engineer").location("Bangalore").salary(1300000.0)
                    .skills("python,spark,kafka,sql,aws").description("Build and maintain data pipelines").build(),
                Job.builder().jobTitle("Cloud Architect").location("Mumbai").salary(2000000.0)
                    .skills("aws,azure,gcp,kubernetes,microservices").description("Design cloud-native architectures").build(),
                Job.builder().jobTitle("AI Research Scientist").location("Bangalore").salary(2500000.0)
                    .skills("python,deep learning,nlp,tensorflow,pytorch").description("Conduct AI research and publish papers").build(),
                Job.builder().jobTitle("Software Engineer").location("Chennai").salary(750000.0)
                    .skills("java,spring boot,sql,git,agile").description("Develop enterprise software solutions").build(),
                Job.builder().jobTitle("Cybersecurity Analyst").location("Hyderabad").salary(950000.0)
                    .skills("cybersecurity,python,networking,cloud computing").description("Monitor and protect digital assets").build(),
                Job.builder().jobTitle("React Developer").location("Pune").salary(850000.0)
                    .skills("react,redux,javascript,css,rest api").description("Build modern web applications with React").build(),
                Job.builder().jobTitle("Python Developer").location("Delhi").salary(700000.0)
                    .skills("python,django,flask,sql,rest api").description("Develop Python-based web applications").build(),
                Job.builder().jobTitle("Data Analyst").location("Mumbai").salary(600000.0)
                    .skills("python,sql,excel,tableau,data science").description("Analyze business data and create reports").build(),
                Job.builder().jobTitle("NLP Engineer").location("Bangalore").salary(1800000.0)
                    .skills("python,nlp,transformers,deep learning,tensorflow").description("Build NLP pipelines and language models").build()
            );
            jobRepository.saveAll(jobs);
            log.info("Seeded {} jobs", jobs.size());
        }

        if (userRepository.count() == 0) {
            log.info("Creating default admin user...");
            User admin = User.builder()
                    .name("Admin")
                    .email("admin@jobmarket.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ADMIN)
                    .build();
            userRepository.save(admin);
            log.info("Default admin created: admin@jobmarket.com / admin123");
        }
    }
}
