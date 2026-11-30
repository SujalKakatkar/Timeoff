package com.example.EmployeeManagement.repository;

import com.example.EmployeeManagement.entity.User;
import com.example.EmployeeManagement.enums.Role;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UserRepository extends JpaRepository<User, Integer> {
    Boolean existsByEmail(String email);
    @EntityGraph(attributePaths = "department")
    Optional<User> findByEmailAndEnabledTrue(String email);
    Optional<User> findByUserIdAndEnabledTrue(Integer userId);

    @EntityGraph(attributePaths = {"manager", "department"})
    Optional<User> findWithManagerAndDepartmentByUserIdAndEnabledTrue(Integer userId);
    boolean existsByUserIdAndManager_userIdAndEnabledTrue(Integer userId,Integer managerId);
    @EntityGraph(attributePaths = "department")
    List<User> findAllByRoleInAndEnabledTrue(List<Role> roles);

    @EntityGraph(attributePaths = {"manager", "department"})
    List<User> findAllByManager_UserId(Integer ManagerId);

    Long countByEnabledTrue();
    Long countByRoleAndEnabledTrue(Role role);
    Long countByManager_userId(Integer managerId);
}
