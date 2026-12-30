# Mading Digital Regulasi Pendidikan — Dinas Pendidikan

Repositori ini berisi arsitektur **Opsi B** untuk Mading Digital Regulasi Pendidikan:
- **Database:** Google Sheets (`1mgihepR_tZNe4V7b6iMBE0Rbr2W0_VjvCHP_YCWivfI`) dengan tab `Regulasi` dan `AuditLog`.
- **Portal Publik (`public-web/`):** Apps Script Web App *read-only* (hanya menampilkan baris `TERBIT`, lengkap dengan tombol tautan resmi dan tautan file Google Drive).
- **Panel Admin (`admin-app/`):** Apps Script Web App terpisah untuk tambah/edit/terbit/arsip dengan `LockService` dan pencatatan `AuditLog`.

## Setup Cepat
1. Isi `SHEET_ID` pada **Script Properties** di kedua proyek Apps Script (`1mgihepR_tZNe4V7b6iMBE0Rbr2W0_VjvCHP_YCWivfI`).
2. Unggah file PDF peraturan ke folder Google Drive (akses *Viewer* untuk tautan publik), lalu tempel URL-nya ke kolom `tautan_drive` di tab `Regulasi`.
3. *Deploy* `public-web` sebagai Web App (**Who has access: Anyone**).
4. *Deploy* `admin-app` sebagai Web App internal (batasi akses/berbagi ke tim dinas).
