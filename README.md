## Cara Menjalankan Backend

1. Buat database baru dengan nama `article` di MySQL:
   
	Contoh perintah MySQL:
	```bash
	CREATE DATABASE article;
	```

2. Masuk ke folder `backend`:
	```bash
	cd backend
	```

3. Install module Go yang dibutuhkan:
	```bash
	go mod tidy
	```

3. Jalankan migration untuk membuat tabel yang diperlukan:
   
	(Pastikan sudah mengatur koneksi database di file konfigurasi jika ada)
   
	Contoh menggunakan migrate (atau sesuaikan dengan tools yang digunakan):
	```bash
	# Contoh jika menggunakan golang-migrate
	migrate -path db/migrations -database "mysql://user:password@tcp(localhost:3306)/article" up
	```

4. Jalankan aplikasi (pastikan Go sudah terinstal):
	```bash
	go run main.go
	```

## Cara Menjalankan Frontend

1. Masuk ke folder `frontend`:
	```bash
	cd frontend
	```
2. Install dependencies:
	```bash
	npm install
	```
3. Jalankan aplikasi Next.js:
	```bash
	npm run dev
	```

## Daftar Endpoint API Backend

Berikut beberapa endpoint yang tersedia (pastikan backend berjalan di port default, misal `localhost:8080`):

base url : `localhost:8080/api`

- `GET /article` — Mendapatkan daftar artikel/post.
- `GET /article/{id}` — Mendapatkan detail artikel/post berdasarkan ID.
- `POST /article` — Menambah artikel/post baru.
- `PATCH /article/{id}` — Mengubah artikel/post berdasarkan ID.
- `DELETE /article/{id}` — Menghapus artikel/post berdasarkan ID.

Catatan: Endpoint dapat berubah sesuai implementasi di backend.
