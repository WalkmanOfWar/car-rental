package pl.dcms.masipl.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import pl.dcms.masipl.controller.dto.AdminUserResponseDto;
import pl.dcms.masipl.service.AdminUserService;

import java.util.List;

@RestController
@RequestMapping("/api/admin/users")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ROLE_ADMIN')")
public class AdminUserController {

    private final AdminUserService adminUserService;

    @GetMapping
    public List<AdminUserResponseDto> getUsers() {
        return adminUserService.getAllUsers();
    }

    @PostMapping("/{id}/block")
    public void blockUser(@PathVariable("id") Long id) {
        adminUserService.setBlocked(id, true);
    }

    @PostMapping("/{id}/unblock")
    public void unblockUser(@PathVariable("id") Long id) {
        adminUserService.setBlocked(id, false);
    }
}