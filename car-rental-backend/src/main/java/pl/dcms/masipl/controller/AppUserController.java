package pl.dcms.masipl.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import pl.dcms.masipl.domain.AppUser;
import pl.dcms.masipl.service.AppUserService;

import java.util.List;

@RestController
@RequestMapping("/api/appUsers")
@RequiredArgsConstructor

public class AppUserController {
    private final AppUserService appUserService;
//    private AppUserValidator appUserValidator = new AppUserValidator();

    @GetMapping
    public ResponseEntity<List<AppUser>> getUsers() {
        List<AppUser> users = appUserService.listAppUser();
        return ResponseEntity.ok(users);
    }
    @GetMapping("/{id}")
    public ResponseEntity<AppUser> getUserById(@PathVariable long id) {
        AppUser user = appUserService.getAppUser(id);
        return (user != null) ? ResponseEntity.ok(user) : ResponseEntity.notFound().build();
    }
    @PostMapping
    public ResponseEntity<AppUser> createUser(@Valid @RequestBody AppUser appUser/*, BindingResult result*/) {

        //        appUserValidator.validate(appUser,result);
//        if(result.hasErrors()) {
//            return ResponseEntity.badRequest().build();
//        }
        appUserService.addAppUser(appUser);
        return ResponseEntity.ok(appUser);
    }
    @PutMapping
    public ResponseEntity<AppUser> updateUser(@Valid @RequestBody AppUser appUser/*, BindingResult result*/) {
        if(appUser.getId() == null) {
            return ResponseEntity.badRequest().build();
        }
        appUserService.editAppUser(appUser);
        return ResponseEntity.ok(appUser);
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable long id) {
        appUserService.removeAppUser(id);
        return ResponseEntity.noContent().build();
    }
}
