package pl.dcms.masipl.service;

import pl.dcms.masipl.domain.AppUser;

import java.util.List;
import java.util.Optional;

public interface AppUserService {
    void addAppUser(AppUser user);
    void editAppUser(AppUser user);
    List<AppUser> listAppUser();
    void removeAppUser(long id);
    AppUser getAppUser(long id);
    Optional<AppUser> getAppUserByEmail(String email);
    boolean existsByEmail(String email);
}
