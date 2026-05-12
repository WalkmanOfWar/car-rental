package pl.dcms.masipl.service;


import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import pl.dcms.masipl.domain.AppUser;
import pl.dcms.masipl.domain.UserStatus;
import pl.dcms.masipl.repository.AppUserRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AppUserDetailsService implements UserDetailsService {

    private final AppUserRepository repo;

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {

        AppUser u = repo.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        boolean locked = u.getStatus() == UserStatus.BLOCKED;
        boolean disabled = !u.isEnabled();

        return User.withUsername(u.getEmail())
                .password(u.getPassword())
                .authorities(new SimpleGrantedAuthority(u.getRole().name()))
                .accountLocked(locked)
                .accountExpired(false)
                .credentialsExpired(false)
                .disabled(disabled)
                .build();
    }
}