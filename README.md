# Pasos para ejecutar

Todos los comandos se ejecutan dentro de la carpeta del proyecto ya extraída.

1. Levantar los cuatro contenedores (espera a que las bases de datos estén listas):

```sh
docker compose up -d --build --wait
```

2. Crear el esquema de la base de datos (en la principal; la réplica lo recibe sola):

```sh
docker compose exec db mariadb -uroot -proot appdb -e "source /db/schema.sql"
```

3. Abrir el frontend en el navegador: http://localhost:8080

Para apagar todo y borrar los datos:

```sh
docker compose down -v
```

# API

| Metodo | Ruta               | Cuerpo (ejemplo)                                | Respuesta                         |
|--------|--------------------|-------------------------------------------------|-----------------------------------|
| POST   | /api/contactos     | {"nombre": "Mateo", "email": "mateo@mail.com"}  | 201 + objeto (nuevo contacto)     |
| GET    | /api/contactos     | ---                                             | 200 + lista de contactos          |
| GET    | /api/contactos/1   | ---                                             | 200 + objeto (contacto)           |
| PUT    | /api/contactos/1   | {"nombre": "Mateo P", "email": "mp@mail.com"}   | 200 + objeto (contacto actualizado) |
| DELETE | /api/contactos/1   | ---                                             | 200 + objeto (contacto eliminado) |

La API está en http://localhost:3000

# Verificar datos en la base principal

```sh
docker compose exec db mariadb -uroot -proot appdb -e "SELECT * FROM contactos;"
```

# Verificar datos en la replica

```sh
docker compose exec db-replica mariadb -uroot -proot appdb -e "SELECT * FROM contactos;"
```

Estado de la replicación (debe decir `Slave_IO_Running: Yes` y `Slave_SQL_Running: Yes`):

```sh
docker compose exec db-replica mariadb -uroot -proot -e "SHOW REPLICA STATUS\G"
```

# Arquitectura

| Contenedor | Imagen         | Tecnologia           | Puerto |
|------------|----------------|----------------------|--------|
| frontend   | imagen propia (nginx:alpine) | HTML/JS | 8080   |
| backend    | imagen propia (node:22-alpine) | Node.js + Express | 3000 |
| db         | mariadb:11.4   | MariaDB (primaria)   | 3307   |
| db-replica | mariadb:11.4   | MariaDB (replica)    | 3308   |
