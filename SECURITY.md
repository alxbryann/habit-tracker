# Security

## Informar una vulnerabilidad

Si encuentras un problema de seguridad, **no** abras un issue público en GitHub.

Después de publicar el repositorio, usa [Security advisories](https://docs.github.com/code-security/security-advisories) del repo: en GitHub, **Security → Report a vulnerability** (o el equivalente según la configuración del proyecto).

Incluye pasos para reproducir, impacto estimado y, si aplica, versión afectada.

## Secretos y configuración

- No subas `.env`, `.env.local` ni claves **service role** de Supabase.
- La clave **anon** puede ir en el cliente solo si RLS está bien configurada (como en las migraciones de este proyecto). La clave **service role** no debe usarse en el navegador.
