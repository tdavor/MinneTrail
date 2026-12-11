import java.nio.file.*;
import java.security.*;
import java.security.cert.*;
import java.security.spec.*;

// Convert the existing DER signing credentials without installing OpenSSL on Windows.
class MakeSigningStore {
    public static void main(String[] args) throws Exception {
        char[] password = System.getenv("MINNETRAIL_SIGN_PASS").toCharArray();
        if (password.length < 32) throw new IllegalArgumentException("Missing signing password");
        PrivateKey key = KeyFactory.getInstance("RSA").generatePrivate(
            new PKCS8EncodedKeySpec(Files.readAllBytes(Path.of(args[0]))));
        java.security.cert.Certificate cert;
        try (var input = Files.newInputStream(Path.of(args[1]))) {
            cert = CertificateFactory.getInstance("X.509").generateCertificate(input);
        }
        KeyStore store = KeyStore.getInstance("PKCS12");
        store.load(null, password);
        store.setKeyEntry("minnetrail-upload", key, password,
            new java.security.cert.Certificate[] {cert});
        try (var output = Files.newOutputStream(Path.of(args[2]))) { store.store(output, password); }
        java.util.Arrays.fill(password, '\0');
    }
}
