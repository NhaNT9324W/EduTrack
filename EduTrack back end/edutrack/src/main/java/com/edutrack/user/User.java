package com.edutrack.user;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    @Column(length = 100, nullable = false, unique = true)
    private String username;

    @Column(length = 255, nullable = false)
    private String password;

    @Column(length = 255)
    private String fullName;

    @Column(length = 255, unique = true)
    private String email;

    @ManyToOne(fetch = FetchType.EAGER) // EAGER để luôn tải Role khi tải User
    @JoinColumn(name = "role_id", referencedColumnName = "id")
    private Role role;
}