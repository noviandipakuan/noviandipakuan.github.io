/* Dihasilkan oleh tools/build_data.py dari projects/portfolio-assets-baru.xlsx. Jangan diedit manual. */
window.PORTFOLIO_PROJECTS = {
 "generated": "2026-12-18",
 "stats": {
  "apps": 13,
  "screenshots": 72,
  "videos": 13
 },
 "modules": [
  {
   "slug": "threeway-matching",
   "category": "procurement",
   "featured": true,
   "wide": true,
   "name": {
    "id": "Three-Way Matching",
    "en": "Three-Way Matching"
   },
   "summary": {
    "id": "Validasi invoice otomatis: Invoice, Purchase Order, dan Good Receipt dicocokkan dengan OCR, lalu invoice yang lolos dibuat langsung di SAP Business One.",
    "en": "Automated invoice validation: invoices, purchase orders and goods receipts are matched with OCR, and approved invoices are posted straight into SAP Business One."
   },
   "tags": [
    "OCR",
    "SAP Business One",
    "Approval Workflow"
   ],
   "cover": "projects/threeway-matching/thumbs/threeway-matching-01-dashboard-invoice.webp",
   "coverWeb": "projects/threeway-matching/web/threeway-matching-01-dashboard-invoice.webp",
   "previews": [
    "projects/threeway-matching/thumbs/threeway-matching-01-dashboard-invoice.webp",
    "projects/threeway-matching/thumbs/threeway-matching-02-validasi-dokumen.webp",
    "projects/threeway-matching/thumbs/threeway-matching-03-daftar-invoice.webp",
    "projects/threeway-matching/thumbs/threeway-matching-04-pencocokan-dokumen-ocr.webp"
   ],
   "imageCount": 4,
   "videoCount": 1,
   "assets": [
    {
     "type": "video",
     "src": "projects/threeway-matching/threeway-matching-demo.mp4",
     "title": {
      "id": "Demo Three-Way Matching",
      "en": "Three-Way Matching Demo"
     },
     "caption": {
      "id": "Alur pencocokan Invoice, Purchase Order, dan Good Receipt dengan OCR, sampai invoice dibuat di SAP.",
      "en": "Matching invoices, purchase orders and goods receipts with OCR, all the way to creating the invoice in SAP."
     },
     "thumb": "projects/threeway-matching/thumbs/threeway-matching-01-dashboard-invoice.webp",
     "poster": "projects/threeway-matching/web/threeway-matching-01-dashboard-invoice.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway-matching/threeway-matching-01-dashboard-invoice.png",
     "title": {
      "id": "Dashboard Invoice",
      "en": "Invoice Dashboard"
     },
     "caption": {
      "id": "Ringkasan invoice dari upload, validasi, posting SAP, sampai jatuh tempo.",
      "en": "An overview of invoices from upload and validation to SAP posting and due dates."
     },
     "thumb": "projects/threeway-matching/thumbs/threeway-matching-01-dashboard-invoice.webp",
     "web": "projects/threeway-matching/web/threeway-matching-01-dashboard-invoice.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway-matching/threeway-matching-02-validasi-dokumen.png",
     "title": {
      "id": "Validasi Dokumen",
      "en": "Document Validation"
     },
     "caption": {
      "id": "Hasil validasi per jenis dokumen, kelengkapan dokumen pendukung, dan alasan gagal terbanyak.",
      "en": "Validation results per document type, completeness of supporting documents, and the most common failure reasons."
     },
     "thumb": "projects/threeway-matching/thumbs/threeway-matching-02-validasi-dokumen.webp",
     "web": "projects/threeway-matching/web/threeway-matching-02-validasi-dokumen.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway-matching/threeway-matching-03-daftar-invoice.png",
     "title": {
      "id": "Daftar Invoice",
      "en": "Invoice List"
     },
     "caption": {
      "id": "Daftar invoice dengan filter per kolom dan akses ke dokumen pendukungnya.",
      "en": "Invoices with per-column filters and quick access to their supporting documents."
     },
     "thumb": "projects/threeway-matching/thumbs/threeway-matching-03-daftar-invoice.webp",
     "web": "projects/threeway-matching/web/threeway-matching-03-daftar-invoice.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway-matching/threeway-matching-04-pencocokan-dokumen-ocr.png",
     "title": {
      "id": "Pencocokan Dokumen dengan OCR",
      "en": "OCR Document Matching"
     },
     "caption": {
      "id": "Data hasil OCR ditandai langsung di gambar dokumen, lengkap dengan status kecocokan tiap dokumen.",
      "en": "OCR results highlighted directly on the document image, with the match status of each document."
     },
     "thumb": "projects/threeway-matching/thumbs/threeway-matching-04-pencocokan-dokumen-ocr.webp",
     "web": "projects/threeway-matching/web/threeway-matching-04-pencocokan-dokumen-ocr.webp"
    }
   ]
  },
  {
   "slug": "threeway_android",
   "category": "procurement",
   "featured": true,
   "wide": false,
   "name": {
    "id": "Three-Way Matching Android",
    "en": "Three-Way Matching Android"
   },
   "summary": {
    "id": "Pendamping mobile Three-Way Matching: review dan approval invoice, foto dokumen untuk OCR, sampai invoice siap dibuat di SAP, langsung dari ponsel.",
    "en": "The mobile companion to Three-Way Matching: review and approve invoices, capture documents for OCR and send them to SAP, all from a phone."
   },
   "tags": [
    "Vue 3",
    "Ionic 8",
    "Capacitor 7",
    "Android",
    "OAuth2"
   ],
   "cover": "projects/threeway_android/thumbs/threeway-android-01-login.webp",
   "coverWeb": "projects/threeway_android/web/threeway-android-01-login.webp",
   "previews": [
    "projects/threeway_android/thumbs/threeway-android-01-login.webp",
    "projects/threeway_android/thumbs/threeway-android-02-dashboard-invoice.webp",
    "projects/threeway_android/thumbs/threeway-android-03-grafik-dan-alur-invoice.webp",
    "projects/threeway_android/thumbs/threeway-android-04-invoice-review.webp"
   ],
   "imageCount": 11,
   "videoCount": 1,
   "assets": [
    {
     "type": "video",
     "src": "projects/threeway_android/threeway-android-demo.mp4",
     "title": {
      "id": "Demo Three-Way Matching Android",
      "en": "Three-Way Matching Android Demo"
     },
     "caption": {
      "id": "Alur di aplikasi Android dari dashboard, review dan approval invoice, foto dokumen untuk OCR, sampai invoice siap dibuat di SAP.",
      "en": "The Android app from dashboard, invoice review and approval, and document photos for OCR to an invoice ready for SAP."
     },
     "thumb": "projects/threeway_android/thumbs/threeway-android-01-login.webp",
     "poster": "projects/threeway_android/web/threeway-android-01-login.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway_android/threeway-android-01-login.png",
     "title": {
      "id": "Login Aplikasi",
      "en": "App Login"
     },
     "caption": {
      "id": "Login lewat OAuth2 ke portal. Menu dan tombol yang muncul mengikuti hak akses akun.",
      "en": "Sign in through OAuth2 to the portal. Menus and buttons follow the account's permissions."
     },
     "thumb": "projects/threeway_android/thumbs/threeway-android-01-login.webp",
     "web": "projects/threeway_android/web/threeway-android-01-login.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway_android/threeway-android-02-dashboard-invoice.png",
     "title": {
      "id": "Dashboard Invoice",
      "en": "Invoice Dashboard"
     },
     "caption": {
      "id": "Ringkasan jumlah invoice, hasil validasi, yang siap dibuat di SAP, lewat jatuh tempo, dan token OCR.",
      "en": "Invoice counts, validation results, invoices ready for SAP, overdue items and OCR tokens."
     },
     "thumb": "projects/threeway_android/thumbs/threeway-android-02-dashboard-invoice.webp",
     "web": "projects/threeway_android/web/threeway-android-02-dashboard-invoice.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway_android/threeway-android-03-grafik-dan-alur-invoice.png",
     "title": {
      "id": "Grafik Invoice dan Token OCR",
      "en": "Invoice and OCR Token Charts"
     },
     "caption": {
      "id": "Grafik invoice masuk per bulan dan pemakaian token OCR per jenis dokumen.",
      "en": "Monthly incoming invoices and OCR token usage per document type."
     },
     "thumb": "projects/threeway_android/thumbs/threeway-android-03-grafik-dan-alur-invoice.webp",
     "web": "projects/threeway_android/web/threeway-android-03-grafik-dan-alur-invoice.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway_android/threeway-android-04-invoice-review.png",
     "title": {
      "id": "Invoice Review",
      "en": "Invoice Review"
     },
     "caption": {
      "id": "Daftar invoice yang menunggu approval beserta status lolos atau belum lolos validasi.",
      "en": "Invoices awaiting approval, marked as passed or not yet passed validation."
     },
     "thumb": "projects/threeway_android/thumbs/threeway-android-04-invoice-review.webp",
     "web": "projects/threeway_android/web/threeway-android-04-invoice-review.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway_android/threeway-android-05-progres-three-way-matching.png",
     "title": {
      "id": "Progres Three-Way Matching",
      "en": "Three-Way Matching Progress"
     },
     "caption": {
      "id": "Hasil pencocokan invoice dengan Surat Jalan, Good Receipt, Faktur Pajak, dan Purchase Order beserta alasannya.",
      "en": "How the invoice matches the delivery note, goods receipt, tax invoice and purchase order, with reasons."
     },
     "thumb": "projects/threeway_android/thumbs/threeway-android-05-progres-three-way-matching.webp",
     "web": "projects/threeway_android/web/threeway-android-05-progres-three-way-matching.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway_android/threeway-android-06-approval-invoice.png",
     "title": {
      "id": "Approval Invoice",
      "en": "Invoice Approval"
     },
     "caption": {
      "id": "Invoice yang lolos semua tahap validasi di-approve dengan catatan langsung dari ponsel.",
      "en": "Invoices that pass every validation step are approved with a note, right from the phone."
     },
     "thumb": "projects/threeway_android/thumbs/threeway-android-06-approval-invoice.webp",
     "web": "projects/threeway_android/web/threeway-android-06-approval-invoice.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway_android/threeway-android-07-input-dokumen-ocr.png",
     "title": {
      "id": "Input Dokumen dan OCR",
      "en": "Document Input and OCR"
     },
     "caption": {
      "id": "Foto halaman dokumen atau pilih PDF, lalu pantau progres upload dan OCR di layar.",
      "en": "Photograph document pages or pick a PDF, then follow upload and OCR progress on screen."
     },
     "thumb": "projects/threeway_android/thumbs/threeway-android-07-input-dokumen-ocr.webp",
     "web": "projects/threeway_android/web/threeway-android-07-input-dokumen-ocr.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway_android/threeway-android-08-periksa-hasil-ocr.png",
     "title": {
      "id": "Periksa Hasil OCR",
      "en": "Review OCR Results"
     },
     "caption": {
      "id": "Hasil OCR tampil bersama gambar dokumen untuk dicek dan dilengkapi sebelum disimpan.",
      "en": "OCR results shown alongside the document image to check and complete before saving."
     },
     "thumb": "projects/threeway_android/thumbs/threeway-android-08-periksa-hasil-ocr.webp",
     "web": "projects/threeway_android/web/threeway-android-08-periksa-hasil-ocr.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway_android/threeway-android-09-daftar-dokumen-invoice.png",
     "title": {
      "id": "Daftar Invoice",
      "en": "Invoice List"
     },
     "caption": {
      "id": "Arsip invoice dengan pencarian dan filter status validasi, approval, dan SAP.",
      "en": "An invoice archive with search and filters for validation, approval and SAP status."
     },
     "thumb": "projects/threeway_android/thumbs/threeway-android-09-daftar-dokumen-invoice.webp",
     "web": "projects/threeway_android/web/threeway-android-09-daftar-dokumen-invoice.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway_android/threeway-android-10-detail-invoice.png",
     "title": {
      "id": "Detail Invoice",
      "en": "Invoice Details"
     },
     "caption": {
      "id": "Status validasi, approval, dan data invoice lengkap dalam satu halaman.",
      "en": "Validation status, approvals and full invoice data on one page."
     },
     "thumb": "projects/threeway_android/thumbs/threeway-android-10-detail-invoice.webp",
     "web": "projects/threeway_android/web/threeway-android-10-detail-invoice.webp"
    },
    {
     "type": "image",
     "src": "projects/threeway_android/threeway-android-11-dokumen-asli-dan-sap.png",
     "title": {
      "id": "Dokumen Asli dan Buat di SAP",
      "en": "Original Document and SAP"
     },
     "caption": {
      "id": "Gambar dokumen hasil scan dan tombol untuk membuat invoice yang sudah di-approve di SAP.",
      "en": "The scanned document image and a button to create the approved invoice in SAP."
     },
     "thumb": "projects/threeway_android/thumbs/threeway-android-11-dokumen-asli-dan-sap.webp",
     "web": "projects/threeway_android/web/threeway-android-11-dokumen-asli-dan-sap.webp"
    }
   ]
  },
  {
   "slug": "single-sign-on",
   "category": "platform",
   "featured": true,
   "wide": false,
   "name": {
    "id": "Single Sign On",
    "en": "Single Sign-On"
   },
   "summary": {
    "id": "Satu akun untuk semua aplikasi: login terverifikasi ke Active Directory, penyedia OAuth2 untuk aplikasi lain, serta role dan hak akses multi perusahaan.",
    "en": "One account for every app: Active Directory–backed login, an OAuth2 provider for other applications, and multi-company roles and permissions."
   },
   "tags": [
    "OAuth2",
    "Active Directory",
    "LDAP",
    "Google Workspace"
   ],
   "cover": "projects/single-sign-on/thumbs/single-sign-on-01-login-multi-perusahaan.webp",
   "coverWeb": "projects/single-sign-on/web/single-sign-on-01-login-multi-perusahaan.webp",
   "previews": [
    "projects/single-sign-on/thumbs/single-sign-on-01-login-multi-perusahaan.webp",
    "projects/single-sign-on/thumbs/single-sign-on-02-ringkasan-sso-dan-akses.webp",
    "projects/single-sign-on/thumbs/single-sign-on-03-aplikasi-terhubung-oauth.webp",
    "projects/single-sign-on/thumbs/single-sign-on-04-akun-pengguna-active-directory.webp"
   ],
   "imageCount": 6,
   "videoCount": 1,
   "assets": [
    {
     "type": "video",
     "src": "projects/single-sign-on/single-sign-on-demo.mp4",
     "title": {
      "id": "Demo Single Sign On",
      "en": "Single Sign-On Demo"
     },
     "caption": {
      "id": "Satu akun untuk semua aplikasi, dari login Active Directory, izin OAuth2, sampai pengaturan hak akses.",
      "en": "One account for every app, from Active Directory login and OAuth2 consent to access management."
     },
     "thumb": "projects/single-sign-on/thumbs/single-sign-on-01-login-multi-perusahaan.webp",
     "poster": "projects/single-sign-on/web/single-sign-on-01-login-multi-perusahaan.webp"
    },
    {
     "type": "image",
     "src": "projects/single-sign-on/single-sign-on-01-login-multi-perusahaan.png",
     "title": {
      "id": "Login Multi Perusahaan",
      "en": "Multi-Company Login"
     },
     "caption": {
      "id": "Satu halaman login untuk semua aplikasi, dengan verifikasi kata sandi ke Active Directory.",
      "en": "One login page for every app, with passwords verified against Active Directory."
     },
     "thumb": "projects/single-sign-on/thumbs/single-sign-on-01-login-multi-perusahaan.webp",
     "web": "projects/single-sign-on/web/single-sign-on-01-login-multi-perusahaan.webp"
    },
    {
     "type": "image",
     "src": "projects/single-sign-on/single-sign-on-02-ringkasan-sso-dan-akses.png",
     "title": {
      "id": "Ringkasan SSO dan Akses",
      "en": "SSO and Access Overview"
     },
     "caption": {
      "id": "Pemantauan akun aktif, akun Active Directory, dan sesi login per aplikasi.",
      "en": "Active accounts, Active Directory accounts and login sessions per application."
     },
     "thumb": "projects/single-sign-on/thumbs/single-sign-on-02-ringkasan-sso-dan-akses.webp",
     "web": "projects/single-sign-on/web/single-sign-on-02-ringkasan-sso-dan-akses.webp"
    },
    {
     "type": "image",
     "src": "projects/single-sign-on/single-sign-on-03-aplikasi-terhubung-oauth.png",
     "title": {
      "id": "Aplikasi Terhubung OAuth2",
      "en": "OAuth2 Connected Apps"
     },
     "caption": {
      "id": "Daftar aplikasi lain yang memakai portal sebagai penyedia login lewat OAuth2.",
      "en": "Other applications that use the portal as their login provider through OAuth2."
     },
     "thumb": "projects/single-sign-on/thumbs/single-sign-on-03-aplikasi-terhubung-oauth.webp",
     "web": "projects/single-sign-on/web/single-sign-on-03-aplikasi-terhubung-oauth.webp"
    },
    {
     "type": "image",
     "src": "projects/single-sign-on/single-sign-on-04-akun-pengguna-active-directory.png",
     "title": {
      "id": "Akun Pengguna",
      "en": "User Accounts"
     },
     "caption": {
      "id": "Akun dibuat, diubah, dan dinonaktifkan dari satu tempat, terhubung ke Active Directory dan Google Workspace.",
      "en": "Accounts are created, updated and disabled in one place, linked to Active Directory and Google Workspace."
     },
     "thumb": "projects/single-sign-on/thumbs/single-sign-on-04-akun-pengguna-active-directory.webp",
     "web": "projects/single-sign-on/web/single-sign-on-04-akun-pengguna-active-directory.webp"
    },
    {
     "type": "image",
     "src": "projects/single-sign-on/single-sign-on-05-role-dan-hak-akses.png",
     "title": {
      "id": "Hak Akses per Modul",
      "en": "Module Permissions"
     },
     "caption": {
      "id": "Pengelompokan hak akses setiap modul dan aplikasi yang dipasangkan ke role pengguna.",
      "en": "Permissions grouped per module and application, then assigned to user roles."
     },
     "thumb": "projects/single-sign-on/thumbs/single-sign-on-05-role-dan-hak-akses.webp",
     "web": "projects/single-sign-on/web/single-sign-on-05-role-dan-hak-akses.webp"
    },
    {
     "type": "image",
     "src": "projects/single-sign-on/single-sign-on-06-perusahaan-dan-domain.png",
     "title": {
      "id": "Perusahaan dan Domain",
      "en": "Companies and Domains"
     },
     "caption": {
      "id": "Setiap perusahaan punya domain email dan direktori LDAP sendiri. Dukungan cPanel menyusul.",
      "en": "Each company has its own email domain and LDAP directory. cPanel support is coming next."
     },
     "thumb": "projects/single-sign-on/thumbs/single-sign-on-06-perusahaan-dan-domain.webp",
     "web": "projects/single-sign-on/web/single-sign-on-06-perusahaan-dan-domain.webp"
    }
   ]
  },
  {
   "slug": "hris",
   "category": "people",
   "featured": true,
   "wide": true,
   "name": {
    "id": "HRIS & Payroll",
    "en": "HRIS & Payroll"
   },
   "summary": {
    "id": "HRIS menyeluruh: absensi foto dan lokasi, shift, lembur, cuti, sampai payroll, slip gaji, dan PPh 21 metode TER dengan bukti potong 1721-A1 otomatis.",
    "en": "End-to-end HRIS: photo and location attendance, shifts, overtime and leave through to payroll, payslips and PPh 21 (TER) tax with auto-filled 1721-A1 forms."
   },
   "tags": [
    "Payroll",
    "PPh 21 TER",
    "Geo Attendance"
   ],
   "cover": "projects/hris/thumbs/hris-01-dashboard-hris.webp",
   "coverWeb": "projects/hris/web/hris-01-dashboard-hris.webp",
   "previews": [
    "projects/hris/thumbs/hris-01-dashboard-hris.webp",
    "projects/hris/thumbs/hris-02-absensi-foto-dan-lokasi.webp",
    "projects/hris/thumbs/hris-03-jadwal-shift.webp",
    "projects/hris/thumbs/hris-04-lembur.webp"
   ],
   "imageCount": 11,
   "videoCount": 1,
   "assets": [
    {
     "type": "video",
     "src": "projects/hris/hris-demo.mp4",
     "title": {
      "id": "Demo HRIS",
      "en": "HRIS Demo"
     },
     "caption": {
      "id": "Alur dari absensi, shift, lembur, dan kompensasi, sampai payroll, slip gaji, dan perhitungan PPh 21.",
      "en": "From attendance, shifts, overtime and compensation to payroll, payslips and PPh 21 tax calculation."
     },
     "thumb": "projects/hris/thumbs/hris-01-dashboard-hris.webp",
     "poster": "projects/hris/web/hris-01-dashboard-hris.webp"
    },
    {
     "type": "image",
     "src": "projects/hris/hris-01-dashboard-hris.png",
     "title": {
      "id": "Dashboard HRIS",
      "en": "HRIS Dashboard"
     },
     "caption": {
      "id": "Ringkasan kehadiran, keterlambatan, jam lembur, dan pengajuan yang menunggu persetujuan.",
      "en": "Attendance, lateness, overtime hours and requests awaiting approval at a glance."
     },
     "thumb": "projects/hris/thumbs/hris-01-dashboard-hris.webp",
     "web": "projects/hris/web/hris-01-dashboard-hris.webp"
    },
    {
     "type": "image",
     "src": "projects/hris/hris-02-absensi-foto-dan-lokasi.png",
     "title": {
      "id": "Absensi Foto dan Lokasi",
      "en": "Photo and Location Attendance"
     },
     "caption": {
      "id": "Absensi lewat browser dengan foto, titik lokasi, dan jarak ke cabang.",
      "en": "Browser-based check-in with a photo, location pin and distance to the branch."
     },
     "thumb": "projects/hris/thumbs/hris-02-absensi-foto-dan-lokasi.webp",
     "web": "projects/hris/web/hris-02-absensi-foto-dan-lokasi.webp"
    },
    {
     "type": "image",
     "src": "projects/hris/hris-03-jadwal-shift.png",
     "title": {
      "id": "Jadwal Shift",
      "en": "Shift Schedule"
     },
     "caption": {
      "id": "Jadwal shift karyawan per cabang, dapat diunggah dan diunduh.",
      "en": "Employee shift schedules per branch, with upload and download."
     },
     "thumb": "projects/hris/thumbs/hris-03-jadwal-shift.webp",
     "web": "projects/hris/web/hris-03-jadwal-shift.webp"
    },
    {
     "type": "image",
     "src": "projects/hris/hris-04-lembur.png",
     "title": {
      "id": "Lembur Karyawan",
      "en": "Employee Overtime"
     },
     "caption": {
      "id": "Pengajuan lembur beserta status persetujuan, jumlah karyawan, dan total jamnya.",
      "en": "Overtime requests with approval status, headcount and total hours."
     },
     "thumb": "projects/hris/thumbs/hris-04-lembur.webp",
     "web": "projects/hris/web/hris-04-lembur.webp"
    },
    {
     "type": "image",
     "src": "projects/hris/hris-05-cuti-karyawan.png",
     "title": {
      "id": "Master Cuti",
      "en": "Leave Types"
     },
     "caption": {
      "id": "Jenis cuti dengan jatah, masa berlaku, dan alokasi ke karyawan.",
      "en": "Leave types with entitlements, validity periods and employee allocation."
     },
     "thumb": "projects/hris/thumbs/hris-05-cuti-karyawan.webp",
     "web": "projects/hris/web/hris-05-cuti-karyawan.webp"
    },
    {
     "type": "image",
     "src": "projects/hris/hris-06-compensation-benefit.png",
     "title": {
      "id": "Compensation & Benefit",
      "en": "Compensation & Benefits"
     },
     "caption": {
      "id": "Komponen gaji, tunjangan, BPJS, dan potongan beserta status objek pajaknya.",
      "en": "Salary, allowance, BPJS and deduction components with their tax treatment."
     },
     "thumb": "projects/hris/thumbs/hris-06-compensation-benefit.webp",
     "web": "projects/hris/web/hris-06-compensation-benefit.webp"
    },
    {
     "type": "image",
     "src": "projects/hris/hris-07-daftar-payslip.png",
     "title": {
      "id": "Daftar Payslip",
      "en": "Payslip List"
     },
     "caption": {
      "id": "Hasil perhitungan payroll per karyawan, dari pendapatan sampai take home pay dan PPh 21.",
      "en": "Payroll results per employee, from earnings to take-home pay and PPh 21."
     },
     "thumb": "projects/hris/thumbs/hris-07-daftar-payslip.webp",
     "web": "projects/hris/web/hris-07-daftar-payslip.webp"
    },
    {
     "type": "image",
     "src": "projects/hris/hris-08-slip-gaji.png",
     "title": {
      "id": "Slip Gaji",
      "en": "Payslip"
     },
     "caption": {
      "id": "Rincian dasar perhitungan setiap komponen gaji beserta ringkasan kehadiran.",
      "en": "The calculation basis of every pay component, with an attendance summary."
     },
     "thumb": "projects/hris/thumbs/hris-08-slip-gaji.webp",
     "web": "projects/hris/web/hris-08-slip-gaji.webp"
    },
    {
     "type": "image",
     "src": "projects/hris/hris-09-tarif-pph21-ter.png",
     "title": {
      "id": "Tarif PPh 21 (TER)",
      "en": "PPh 21 Rates (TER)"
     },
     "caption": {
      "id": "Tabel tarif efektif rata-rata PPh 21 per status PTKP dan rentang penghasilan.",
      "en": "Average effective PPh 21 rates per PTKP status and income bracket."
     },
     "thumb": "projects/hris/thumbs/hris-09-tarif-pph21-ter.webp",
     "web": "projects/hris/web/hris-09-tarif-pph21-ter.webp"
    },
    {
     "type": "image",
     "src": "projects/hris/hris-10-bukti-potong-pph21.png",
     "title": {
      "id": "Bukti Potong PPh 21",
      "en": "PPh 21 Withholding Slip"
     },
     "caption": {
      "id": "Formulir 1721-A1 yang terisi otomatis dari payslip, lengkap dengan perhitungan PPh 21.",
      "en": "The 1721-A1 form filled automatically from payslips, including the PPh 21 calculation."
     },
     "thumb": "projects/hris/thumbs/hris-10-bukti-potong-pph21.webp",
     "web": "projects/hris/web/hris-10-bukti-potong-pph21.webp"
    },
    {
     "type": "image",
     "src": "projects/hris/hris-11-reimbursement.png",
     "title": {
      "id": "Reimbursement",
      "en": "Reimbursement"
     },
     "caption": {
      "id": "Pengajuan penggantian biaya dengan persetujuan, dibayarkan bersama payroll.",
      "en": "Expense claims with approval, paid out together with payroll."
     },
     "thumb": "projects/hris/thumbs/hris-11-reimbursement.webp",
     "web": "projects/hris/web/hris-11-reimbursement.webp"
    }
   ]
  },
  {
   "slug": "learning-training",
   "category": "people",
   "featured": true,
   "wide": false,
   "name": {
    "id": "Learning & Training",
    "en": "Learning & Training"
   },
   "summary": {
    "id": "Platform training dengan asisten suara: soal dibacakan dan jawaban peserta dikenali dari ucapan, tanpa menyentuh layar. Dilengkapi dashboard dan kalender Google.",
    "en": "A training platform with a voice assistant that reads questions aloud and recognises spoken answers, hands-free. Includes dashboards and a Google Calendar schedule."
   },
   "tags": [
    "Voice Assistant",
    "Speech Recognition",
    "Google Calendar"
   ],
   "cover": "projects/learning-training/thumbs/learning-training-01-kuis-dan-materi-saya.webp",
   "coverWeb": "projects/learning-training/web/learning-training-01-kuis-dan-materi-saya.webp",
   "previews": [
    "projects/learning-training/thumbs/learning-training-01-kuis-dan-materi-saya.webp",
    "projects/learning-training/thumbs/learning-training-02-asisten-suara.webp",
    "projects/learning-training/thumbs/learning-training-03-jawab-dengan-suara.webp",
    "projects/learning-training/thumbs/learning-training-04-dashboard-training.webp"
   ],
   "imageCount": 6,
   "videoCount": 1,
   "assets": [
    {
     "type": "video",
     "src": "projects/learning-training/learning-training-demo.mp4",
     "title": {
      "id": "Demo Asisten Suara Training",
      "en": "Voice Training Assistant Demo"
     },
     "caption": {
      "id": "Asisten pribadi membacakan soal, mendengarkan jawaban peserta, lalu mengirimkannya tanpa perlu disentuh.",
      "en": "A personal assistant reads each question, listens to the answer and submits it, completely hands-free."
     },
     "thumb": "projects/learning-training/thumbs/learning-training-01-kuis-dan-materi-saya.webp",
     "poster": "projects/learning-training/web/learning-training-01-kuis-dan-materi-saya.webp"
    },
    {
     "type": "image",
     "src": "projects/learning-training/learning-training-01-kuis-dan-materi-saya.png",
     "title": {
      "id": "Kuis dan Materi Saya",
      "en": "My Quizzes and Materials"
     },
     "caption": {
      "id": "Kuis, materi, dan survei milik karyawan beserta sisa waktu, nilai, dan peringkatnya.",
      "en": "An employee's quizzes, materials and surveys with time left, scores and ranking."
     },
     "thumb": "projects/learning-training/thumbs/learning-training-01-kuis-dan-materi-saya.webp",
     "web": "projects/learning-training/web/learning-training-01-kuis-dan-materi-saya.webp"
    },
    {
     "type": "image",
     "src": "projects/learning-training/learning-training-02-asisten-suara.png",
     "title": {
      "id": "Asisten Suara",
      "en": "Voice Assistant"
     },
     "caption": {
      "id": "Soal dibacakan oleh asisten, lalu peserta menjawab lewat mikrofon atau tombol.",
      "en": "The assistant reads the question aloud, and the participant answers by microphone or button."
     },
     "thumb": "projects/learning-training/thumbs/learning-training-02-asisten-suara.webp",
     "web": "projects/learning-training/web/learning-training-02-asisten-suara.webp"
    },
    {
     "type": "image",
     "src": "projects/learning-training/learning-training-03-jawab-dengan-suara.png",
     "title": {
      "id": "Jawab dengan Suara",
      "en": "Answer by Voice"
     },
     "caption": {
      "id": "Ucapan peserta dikenali sebagai jawaban dan asisten melanjutkan ke soal berikutnya.",
      "en": "Speech is recognised as the answer and the assistant moves on to the next question."
     },
     "thumb": "projects/learning-training/thumbs/learning-training-03-jawab-dengan-suara.webp",
     "web": "projects/learning-training/web/learning-training-03-jawab-dengan-suara.webp"
    },
    {
     "type": "image",
     "src": "projects/learning-training/learning-training-04-dashboard-training.png",
     "title": {
      "id": "Dashboard Training",
      "en": "Training Dashboard"
     },
     "caption": {
      "id": "Ringkasan peserta, nilai rata-rata, dan tingkat penyelesaian training.",
      "en": "Participants, average scores and completion rates at a glance."
     },
     "thumb": "projects/learning-training/thumbs/learning-training-04-dashboard-training.webp",
     "web": "projects/learning-training/web/learning-training-04-dashboard-training.webp"
    },
    {
     "type": "image",
     "src": "projects/learning-training/learning-training-05-pengelolaan-kuis.png",
     "title": {
      "id": "Pengelolaan Kuis dan Polling",
      "en": "Quiz and Poll Management"
     },
     "caption": {
      "id": "Kuis, materi, dan survei dikelola beserta trainer, peserta, dan masa berlakunya.",
      "en": "Quizzes, materials and surveys managed with trainers, participants and validity periods."
     },
     "thumb": "projects/learning-training/thumbs/learning-training-05-pengelolaan-kuis.webp",
     "web": "projects/learning-training/web/learning-training-05-pengelolaan-kuis.webp"
    },
    {
     "type": "image",
     "src": "projects/learning-training/learning-training-06-kalender-training.png",
     "title": {
      "id": "Kalender Training",
      "en": "Training Calendar"
     },
     "caption": {
      "id": "Jadwal training dan kegiatan, tersinkron dari Google Calendar.",
      "en": "Training and event schedules, synced from Google Calendar."
     },
     "thumb": "projects/learning-training/thumbs/learning-training-06-kalender-training.webp",
     "web": "projects/learning-training/web/learning-training-06-kalender-training.webp"
    }
   ]
  },
  {
   "slug": "tender",
   "category": "procurement",
   "featured": false,
   "wide": false,
   "name": {
    "id": "Tender & Award",
    "en": "Tender & Award"
   },
   "summary": {
    "id": "Tender online dari penawaran vendor dan penilaian skor, saran pemenang otomatis, sampai email hasil tender, lengkap dengan analisa penghematan.",
    "en": "Online tendering from vendor bids and scoring to automatic winner suggestions and result emails, with savings analytics."
   },
   "tags": [
    "Vendor Scoring",
    "Analytics",
    "Email"
   ],
   "cover": "projects/tender/thumbs/tender-01-dashboard-tender.webp",
   "coverWeb": "projects/tender/web/tender-01-dashboard-tender.webp",
   "previews": [
    "projects/tender/thumbs/tender-01-dashboard-tender.webp",
    "projects/tender/thumbs/tender-02-tren-dan-penghematan.webp",
    "projects/tender/thumbs/tender-03-penilaian-vendor.webp",
    "projects/tender/thumbs/tender-04-penentuan-pemenang.webp"
   ],
   "imageCount": 4,
   "videoCount": 1,
   "assets": [
    {
     "type": "video",
     "src": "projects/tender/tender-demo.mp4",
     "title": {
      "id": "Demo Tender & Award",
      "en": "Tender & Award Demo"
     },
     "caption": {
      "id": "Alur tender dari penawaran vendor, penilaian skor, penentuan pemenang, sampai email hasil tender.",
      "en": "The tender flow from vendor bids and scoring to choosing the winner and emailing the results."
     },
     "thumb": "projects/tender/thumbs/tender-01-dashboard-tender.webp",
     "poster": "projects/tender/web/tender-01-dashboard-tender.webp"
    },
    {
     "type": "image",
     "src": "projects/tender/tender-01-dashboard-tender.png",
     "title": {
      "id": "Dashboard Tender & Award",
      "en": "Tender & Award Dashboard"
     },
     "caption": {
      "id": "Ringkasan nilai award, penghematan, pemenuhan kebutuhan, dan tingkat kompetisi vendor.",
      "en": "Award value, savings, requirement fulfilment and vendor competition at a glance."
     },
     "thumb": "projects/tender/thumbs/tender-01-dashboard-tender.webp",
     "web": "projects/tender/web/tender-01-dashboard-tender.webp"
    },
    {
     "type": "image",
     "src": "projects/tender/tender-02-tren-dan-penghematan.png",
     "title": {
      "id": "Tren Award dan Penghematan",
      "en": "Award and Savings Trend"
     },
     "caption": {
      "id": "Pergerakan nilai award dan persentase penghematan per bulan.",
      "en": "Monthly movement of award value and savings percentage."
     },
     "thumb": "projects/tender/thumbs/tender-02-tren-dan-penghematan.webp",
     "web": "projects/tender/web/tender-02-tren-dan-penghematan.webp"
    },
    {
     "type": "image",
     "src": "projects/tender/tender-03-penilaian-vendor.png",
     "title": {
      "id": "Penilaian Vendor",
      "en": "Vendor Scoring"
     },
     "caption": {
      "id": "Perbandingan harga dan skor akhir setiap vendor untuk tiap item tender.",
      "en": "Price and final score of every vendor, compared per tender item."
     },
     "thumb": "projects/tender/thumbs/tender-03-penilaian-vendor.webp",
     "web": "projects/tender/web/tender-03-penilaian-vendor.webp"
    },
    {
     "type": "image",
     "src": "projects/tender/tender-04-penentuan-pemenang.png",
     "title": {
      "id": "Penentuan Pemenang Tender",
      "en": "Choosing the Winner"
     },
     "caption": {
      "id": "Saran pemenang otomatis beserta pembagian qty berdasarkan peringkat skor, tetap bisa diubah pengguna.",
      "en": "Automatic winner suggestions with quantity split by score ranking, still editable by the user."
     },
     "thumb": "projects/tender/thumbs/tender-04-penentuan-pemenang.webp",
     "web": "projects/tender/web/tender-04-penentuan-pemenang.webp"
    }
   ]
  },
  {
   "slug": "digital-procurement",
   "category": "procurement",
   "featured": false,
   "wide": false,
   "name": {
    "id": "Digital Procurement",
    "en": "Digital Procurement"
   },
   "summary": {
    "id": "Purchase Request dialokasikan ke vendor berdasarkan kontrak dan sisa kuota, dengan pemantauan histori harga dan utilisasi kontrak.",
    "en": "Purchase requests allocated to vendors by contract and remaining quota, with price history and contract utilisation monitoring."
   },
   "tags": [
    "Contracts",
    "Price Analytics"
   ],
   "cover": "projects/digital-procurement/thumbs/digital-procurement-01-dashboard-purchase-request.webp",
   "coverWeb": "projects/digital-procurement/web/digital-procurement-01-dashboard-purchase-request.webp",
   "previews": [
    "projects/digital-procurement/thumbs/digital-procurement-01-dashboard-purchase-request.webp",
    "projects/digital-procurement/thumbs/digital-procurement-02-pemilihan-vendor.webp",
    "projects/digital-procurement/thumbs/digital-procurement-03-histori-harga-vendor.webp",
    "projects/digital-procurement/thumbs/digital-procurement-04-utilisasi-kontrak.webp"
   ],
   "imageCount": 4,
   "videoCount": 1,
   "assets": [
    {
     "type": "video",
     "src": "projects/digital-procurement/digital-procurement-demo.mp4",
     "title": {
      "id": "Demo Digital Procurement",
      "en": "Digital Procurement Demo"
     },
     "caption": {
      "id": "Alur dari Purchase Request, pemilihan vendor berdasarkan kontrak, sampai pemantauan harga dan kontrak.",
      "en": "From purchase request and contract-based vendor selection to price and contract monitoring."
     },
     "thumb": "projects/digital-procurement/thumbs/digital-procurement-01-dashboard-purchase-request.webp",
     "poster": "projects/digital-procurement/web/digital-procurement-01-dashboard-purchase-request.webp"
    },
    {
     "type": "image",
     "src": "projects/digital-procurement/digital-procurement-01-dashboard-purchase-request.png",
     "title": {
      "id": "Dashboard Purchase Request",
      "en": "Purchase Request Dashboard"
     },
     "caption": {
      "id": "Pemantauan Purchase Request per tahap, dari menunggu vendor sampai menjadi Purchase Order.",
      "en": "Purchase requests tracked by stage, from awaiting a vendor to becoming a purchase order."
     },
     "thumb": "projects/digital-procurement/thumbs/digital-procurement-01-dashboard-purchase-request.webp",
     "web": "projects/digital-procurement/web/digital-procurement-01-dashboard-purchase-request.webp"
    },
    {
     "type": "image",
     "src": "projects/digital-procurement/digital-procurement-02-pemilihan-vendor.png",
     "title": {
      "id": "Pemilihan Vendor",
      "en": "Vendor Selection"
     },
     "caption": {
      "id": "Perbandingan kontrak, sisa kuota, dan harga vendor saat mengalokasikan Purchase Request.",
      "en": "Contracts, remaining quota and vendor prices compared while allocating a purchase request."
     },
     "thumb": "projects/digital-procurement/thumbs/digital-procurement-02-pemilihan-vendor.webp",
     "web": "projects/digital-procurement/web/digital-procurement-02-pemilihan-vendor.webp"
    },
    {
     "type": "image",
     "src": "projects/digital-procurement/digital-procurement-03-histori-harga-vendor.png",
     "title": {
      "id": "Histori Harga Vendor",
      "en": "Vendor Price History"
     },
     "caption": {
      "id": "Grafik perubahan harga setiap vendor per item beserta daftar kenaikan dan penurunannya.",
      "en": "Price changes of every vendor per item, with lists of increases and decreases."
     },
     "thumb": "projects/digital-procurement/thumbs/digital-procurement-03-histori-harga-vendor.webp",
     "web": "projects/digital-procurement/web/digital-procurement-03-histori-harga-vendor.webp"
    },
    {
     "type": "image",
     "src": "projects/digital-procurement/digital-procurement-04-utilisasi-kontrak.png",
     "title": {
      "id": "Utilisasi Kontrak",
      "en": "Contract Utilisation"
     },
     "caption": {
      "id": "Pemakaian kontrak vendor dibandingkan dengan waktu berjalan, dengan penanda kontrak yang melebihi kuota atau lambat.",
      "en": "Contract usage against elapsed time, flagging contracts that are over quota or running slow."
     },
     "thumb": "projects/digital-procurement/thumbs/digital-procurement-04-utilisasi-kontrak.webp",
     "web": "projects/digital-procurement/web/digital-procurement-04-utilisasi-kontrak.webp"
    }
   ]
  },
  {
   "slug": "document-management",
   "category": "platform",
   "featured": false,
   "wide": false,
   "name": {
    "id": "Document Management",
    "en": "Document Management"
   },
   "summary": {
    "id": "Pengelolaan dokumen dengan persetujuan bertingkat yang dapat diatur, pemantauan masa berlaku, dan level of authority berdasarkan jabatan dan nilai transaksi.",
    "en": "Document management with configurable multi-level approvals, expiry tracking and a level-of-authority matrix by position and transaction value."
   },
   "tags": [
    "Approval Workflow",
    "Level of Authority"
   ],
   "cover": "projects/document-management/thumbs/document-management-01-dashboard-dokumen.webp",
   "coverWeb": "projects/document-management/web/document-management-01-dashboard-dokumen.webp",
   "previews": [
    "projects/document-management/thumbs/document-management-01-dashboard-dokumen.webp",
    "projects/document-management/thumbs/document-management-02-daftar-dokumen.webp",
    "projects/document-management/thumbs/document-management-03-alur-persetujuan.webp",
    "projects/document-management/thumbs/document-management-04-analisa-persetujuan.webp"
   ],
   "imageCount": 5,
   "videoCount": 1,
   "assets": [
    {
     "type": "video",
     "src": "projects/document-management/document-management-demo.mp4",
     "title": {
      "id": "Demo Document Management",
      "en": "Document Management Demo"
     },
     "caption": {
      "id": "Pengelolaan dokumen dari persetujuan bertingkat, masa berlaku, sampai level of authority.",
      "en": "Managing documents from multi-level approvals and expiry dates to level of authority."
     },
     "thumb": "projects/document-management/thumbs/document-management-01-dashboard-dokumen.webp",
     "poster": "projects/document-management/web/document-management-01-dashboard-dokumen.webp"
    },
    {
     "type": "image",
     "src": "projects/document-management/document-management-01-dashboard-dokumen.png",
     "title": {
      "id": "Dashboard Dokumen",
      "en": "Document Dashboard"
     },
     "caption": {
      "id": "Jumlah dokumen per jenis menurut tahap proses, persetujuan, dan masa berlakunya.",
      "en": "Documents per type by process stage, approval and validity."
     },
     "thumb": "projects/document-management/thumbs/document-management-01-dashboard-dokumen.webp",
     "web": "projects/document-management/web/document-management-01-dashboard-dokumen.webp"
    },
    {
     "type": "image",
     "src": "projects/document-management/document-management-02-daftar-dokumen.png",
     "title": {
      "id": "Daftar Dokumen",
      "en": "Document List"
     },
     "caption": {
      "id": "Daftar dokumen dengan status persetujuan, pembuat, dan peninjaunya.",
      "en": "Documents with approval status, creator and reviewer."
     },
     "thumb": "projects/document-management/thumbs/document-management-02-daftar-dokumen.webp",
     "web": "projects/document-management/web/document-management-02-daftar-dokumen.webp"
    },
    {
     "type": "image",
     "src": "projects/document-management/document-management-03-alur-persetujuan.png",
     "title": {
      "id": "Alur Persetujuan",
      "en": "Approval Flow"
     },
     "caption": {
      "id": "Tahap persetujuan dan approver yang dapat diatur untuk setiap jenis dokumen.",
      "en": "Approval stages and approvers configurable for every document type."
     },
     "thumb": "projects/document-management/thumbs/document-management-03-alur-persetujuan.webp",
     "web": "projects/document-management/web/document-management-03-alur-persetujuan.webp"
    },
    {
     "type": "image",
     "src": "projects/document-management/document-management-04-analisa-persetujuan.png",
     "title": {
      "id": "Analisa Persetujuan",
      "en": "Approval Analysis"
     },
     "caption": {
      "id": "Jumlah tahap, approver, dan pengguna per jenis dokumen beserta temuan konfigurasinya.",
      "en": "Stages, approvers and users per document type, with configuration findings."
     },
     "thumb": "projects/document-management/thumbs/document-management-04-analisa-persetujuan.webp",
     "web": "projects/document-management/web/document-management-04-analisa-persetujuan.webp"
    },
    {
     "type": "image",
     "src": "projects/document-management/document-management-05-level-of-authority.png",
     "title": {
      "id": "Level of Authority",
      "en": "Level of Authority"
     },
     "caption": {
      "id": "Batas kewenangan persetujuan berdasarkan jabatan, grade, dan nilai transaksi.",
      "en": "Approval limits by position, grade and transaction value."
     },
     "thumb": "projects/document-management/thumbs/document-management-05-level-of-authority.webp",
     "web": "projects/document-management/web/document-management-05-level-of-authority.webp"
    }
   ]
  },
  {
   "slug": "employee-management",
   "category": "people",
   "featured": false,
   "wide": false,
   "name": {
    "id": "Employee Management",
    "en": "Employee Management"
   },
   "summary": {
    "id": "Data karyawan tersinkron dari Mekari Talenta, profil lengkap, struktur organisasi yang dipetakan ke OU Active Directory, dan data cabang.",
    "en": "Employee records synced from Mekari Talenta, complete profiles, an org structure mapped to Active Directory OUs, and branch data."
   },
   "tags": [
    "Mekari Talenta",
    "Active Directory"
   ],
   "cover": "projects/employee-management/thumbs/employee-management-01-data-karyawan.webp",
   "coverWeb": "projects/employee-management/web/employee-management-01-data-karyawan.webp",
   "previews": [
    "projects/employee-management/thumbs/employee-management-01-data-karyawan.webp",
    "projects/employee-management/thumbs/employee-management-02-detail-karyawan.webp",
    "projects/employee-management/thumbs/employee-management-03-struktur-organisasi.webp",
    "projects/employee-management/thumbs/employee-management-04-data-cabang.webp"
   ],
   "imageCount": 4,
   "videoCount": 1,
   "assets": [
    {
     "type": "video",
     "src": "projects/employee-management/employee-management-demo.mp4",
     "title": {
      "id": "Demo Employee Management",
      "en": "Employee Management Demo"
     },
     "caption": {
      "id": "Data karyawan dari Mekari, profil lengkap, struktur organisasi, dan cabang dalam satu tempat.",
      "en": "Employee data from Mekari, full profiles, org structure and branches in one place."
     },
     "thumb": "projects/employee-management/thumbs/employee-management-01-data-karyawan.webp",
     "poster": "projects/employee-management/web/employee-management-01-data-karyawan.webp"
    },
    {
     "type": "image",
     "src": "projects/employee-management/employee-management-01-data-karyawan.png",
     "title": {
      "id": "Data Karyawan",
      "en": "Employee Data"
     },
     "caption": {
      "id": "Daftar karyawan dengan jabatan, cabang, dan status akun, tersinkron dari Mekari.",
      "en": "Employees with position, branch and account status, synced from Mekari."
     },
     "thumb": "projects/employee-management/thumbs/employee-management-01-data-karyawan.webp",
     "web": "projects/employee-management/web/employee-management-01-data-karyawan.webp"
    },
    {
     "type": "image",
     "src": "projects/employee-management/employee-management-02-detail-karyawan.png",
     "title": {
      "id": "Detail Karyawan",
      "en": "Employee Details"
     },
     "caption": {
      "id": "Profil karyawan mencakup identitas, status, keluarga, pendidikan, pengalaman, dan kompensasi.",
      "en": "Profiles covering identity, status, family, education, experience and compensation."
     },
     "thumb": "projects/employee-management/thumbs/employee-management-02-detail-karyawan.webp",
     "web": "projects/employee-management/web/employee-management-02-detail-karyawan.webp"
    },
    {
     "type": "image",
     "src": "projects/employee-management/employee-management-03-struktur-organisasi.png",
     "title": {
      "id": "Struktur Organisasi",
      "en": "Organisation Structure"
     },
     "caption": {
      "id": "Organisasi bertingkat yang dipetakan ke OU di Active Directory.",
      "en": "A multi-level organisation mapped to Active Directory OUs."
     },
     "thumb": "projects/employee-management/thumbs/employee-management-03-struktur-organisasi.webp",
     "web": "projects/employee-management/web/employee-management-03-struktur-organisasi.webp"
    },
    {
     "type": "image",
     "src": "projects/employee-management/employee-management-04-data-cabang.png",
     "title": {
      "id": "Data Cabang",
      "en": "Branch Data"
     },
     "caption": {
      "id": "Daftar cabang dengan titik koordinat sebagai acuan lokasi absensi.",
      "en": "Branches with coordinates used as the reference point for attendance."
     },
     "thumb": "projects/employee-management/thumbs/employee-management-04-data-cabang.webp",
     "web": "projects/employee-management/web/employee-management-04-data-cabang.webp"
    }
   ]
  },
  {
   "slug": "antrian",
   "category": "retail",
   "featured": false,
   "wide": false,
   "name": {
    "id": "Sistem Antrian",
    "en": "Queue Management"
   },
   "summary": {
    "id": "Pelanggan mengambil nomor lewat QR, petugas memanggil dari loket, dan manajemen memantau antrian semua cabang beserta waktu tunggunya.",
    "en": "Customers take a number by scanning a QR code, staff call them from the counter, and managers monitor every branch and its waiting times."
   },
   "tags": [
    "QR Code",
    "Live Monitoring",
    "Analytics"
   ],
   "cover": "projects/antrian/thumbs/antrian-01-ambil-nomor-antrian.webp",
   "coverWeb": "projects/antrian/web/antrian-01-ambil-nomor-antrian.webp",
   "previews": [
    "projects/antrian/thumbs/antrian-01-ambil-nomor-antrian.webp",
    "projects/antrian/thumbs/antrian-02-loket-pemanggilan.webp",
    "projects/antrian/thumbs/antrian-03-pemantauan-antrian.webp",
    "projects/antrian/thumbs/antrian-04-analisa-waktu-tunggu.webp"
   ],
   "imageCount": 4,
   "videoCount": 1,
   "assets": [
    {
     "type": "video",
     "src": "projects/antrian/antrian-demo.mp4",
     "title": {
      "id": "Demo Antrian",
      "en": "Queue Management Demo"
     },
     "caption": {
      "id": "Alur dari ambil nomor dengan QR, pemanggilan di loket, sampai analisa waktu tunggu.",
      "en": "From taking a number by QR and calling at the counter to waiting-time analysis."
     },
     "thumb": "projects/antrian/thumbs/antrian-01-ambil-nomor-antrian.webp",
     "poster": "projects/antrian/web/antrian-01-ambil-nomor-antrian.webp"
    },
    {
     "type": "image",
     "src": "projects/antrian/antrian-01-ambil-nomor-antrian.png",
     "title": {
      "id": "Ambil Nomor Antrian",
      "en": "Take a Queue Number"
     },
     "caption": {
      "id": "Pelanggan memindai QR kartu kontak dan langsung mendapat nomor antrian.",
      "en": "Customers scan the QR on a contact card and get a queue number instantly."
     },
     "thumb": "projects/antrian/thumbs/antrian-01-ambil-nomor-antrian.webp",
     "web": "projects/antrian/web/antrian-01-ambil-nomor-antrian.webp"
    },
    {
     "type": "image",
     "src": "projects/antrian/antrian-02-loket-pemanggilan.png",
     "title": {
      "id": "Loket Pemanggilan",
      "en": "Service Counter"
     },
     "caption": {
      "id": "Layar petugas loket untuk memanggil nomor dan menyelesaikan layanan.",
      "en": "The counter screen staff use to call numbers and complete service."
     },
     "thumb": "projects/antrian/thumbs/antrian-02-loket-pemanggilan.webp",
     "web": "projects/antrian/web/antrian-02-loket-pemanggilan.webp"
    },
    {
     "type": "image",
     "src": "projects/antrian/antrian-03-pemantauan-antrian.png",
     "title": {
      "id": "Pemantauan Antrian",
      "en": "Queue Monitoring"
     },
     "caption": {
      "id": "Kondisi antrian semua cabang hari ini, diperbarui otomatis.",
      "en": "Today's queues across all branches, refreshed automatically."
     },
     "thumb": "projects/antrian/thumbs/antrian-03-pemantauan-antrian.webp",
     "web": "projects/antrian/web/antrian-03-pemantauan-antrian.webp"
    },
    {
     "type": "image",
     "src": "projects/antrian/antrian-04-analisa-waktu-tunggu.png",
     "title": {
      "id": "Analisa Waktu Tunggu",
      "en": "Waiting Time Analysis"
     },
     "caption": {
      "id": "Tren antrian harian, jam sibuk, dan sebaran waktu tunggu pelanggan.",
      "en": "Daily queue trends, peak hours and the spread of customer waiting times."
     },
     "thumb": "projects/antrian/thumbs/antrian-04-analisa-waktu-tunggu.webp",
     "web": "projects/antrian/web/antrian-04-analisa-waktu-tunggu.webp"
    }
   ]
  },
  {
   "slug": "sales-target",
   "category": "retail",
   "featured": false,
   "wide": false,
   "name": {
    "id": "Sales Target Report",
    "en": "Sales Target Report"
   },
   "summary": {
    "id": "Target dan realisasi penjualan toko per shift dan channel, dari dashboard harian sampai laporan semua cabang yang siap diunduh ke Excel.",
    "en": "Store sales targets versus actuals by shift and channel, from the daily dashboard to an all-branch report ready for Excel."
   },
   "tags": [
    "Dashboard",
    "Excel Export"
   ],
   "cover": "projects/sales-target/thumbs/sales-target-01-dashboard-toko.webp",
   "coverWeb": "projects/sales-target/web/sales-target-01-dashboard-toko.webp",
   "previews": [
    "projects/sales-target/thumbs/sales-target-01-dashboard-toko.webp",
    "projects/sales-target/thumbs/sales-target-02-penjualan-vs-target.webp",
    "projects/sales-target/thumbs/sales-target-03-target-per-shift.webp",
    "projects/sales-target/thumbs/sales-target-04-laporan-penjualan-toko.webp"
   ],
   "imageCount": 4,
   "videoCount": 1,
   "assets": [
    {
     "type": "video",
     "src": "projects/sales-target/sales-target-demo.mp4",
     "title": {
      "id": "Demo Sales Target Report",
      "en": "Sales Target Report Demo"
     },
     "caption": {
      "id": "Pemantauan target dan realisasi penjualan toko, dari dashboard harian sampai laporan semua cabang.",
      "en": "Store sales targets and actuals, from the daily dashboard to the all-branch report."
     },
     "thumb": "projects/sales-target/thumbs/sales-target-01-dashboard-toko.webp",
     "poster": "projects/sales-target/web/sales-target-01-dashboard-toko.webp"
    },
    {
     "type": "image",
     "src": "projects/sales-target/sales-target-01-dashboard-toko.png",
     "title": {
      "id": "Dashboard Toko",
      "en": "Store Dashboard"
     },
     "caption": {
      "id": "Target, realisasi, dan pencapaian toko untuk setiap shift.",
      "en": "Target, actuals and achievement of the store for every shift."
     },
     "thumb": "projects/sales-target/thumbs/sales-target-01-dashboard-toko.webp",
     "web": "projects/sales-target/web/sales-target-01-dashboard-toko.webp"
    },
    {
     "type": "image",
     "src": "projects/sales-target/sales-target-02-penjualan-vs-target.png",
     "title": {
      "id": "Penjualan vs Target",
      "en": "Sales vs Target"
     },
     "caption": {
      "id": "Grafik penjualan harian dibanding target, beserta produk terlaris.",
      "en": "Daily sales against target, with best-selling products."
     },
     "thumb": "projects/sales-target/thumbs/sales-target-02-penjualan-vs-target.webp",
     "web": "projects/sales-target/web/sales-target-02-penjualan-vs-target.webp"
    },
    {
     "type": "image",
     "src": "projects/sales-target/sales-target-03-target-per-shift.png",
     "title": {
      "id": "Target per Shift",
      "en": "Target per Shift"
     },
     "caption": {
      "id": "Target penjualan per channel, tanggal, dan shift, dapat diunggah dan diunduh.",
      "en": "Sales targets per channel, date and shift, with upload and download."
     },
     "thumb": "projects/sales-target/thumbs/sales-target-03-target-per-shift.webp",
     "web": "projects/sales-target/web/sales-target-03-target-per-shift.webp"
    },
    {
     "type": "image",
     "src": "projects/sales-target/sales-target-04-laporan-penjualan-toko.png",
     "title": {
      "id": "Laporan Penjualan Toko",
      "en": "Store Sales Report"
     },
     "caption": {
      "id": "Rekap penjualan semua cabang per shift, siap diunduh ke Excel.",
      "en": "Sales of every branch per shift, ready to export to Excel."
     },
     "thumb": "projects/sales-target/thumbs/sales-target-04-laporan-penjualan-toko.webp",
     "web": "projects/sales-target/web/sales-target-04-laporan-penjualan-toko.webp"
    }
   ]
  },
  {
   "slug": "master-data",
   "category": "platform",
   "featured": false,
   "wide": false,
   "name": {
    "id": "Master Data",
    "en": "Master Data"
   },
   "summary": {
    "id": "Master produk, pelanggan, vendor, dan bank yang tersinkron dengan SAP Business One dan dipakai bersama oleh semua modul.",
    "en": "Product, customer, vendor and bank master data synced with SAP Business One and shared by every module."
   },
   "tags": [
    "SAP Business One",
    "Data Sync"
   ],
   "cover": "projects/master-data/thumbs/master-data-01-produk.webp",
   "coverWeb": "projects/master-data/web/master-data-01-produk.webp",
   "previews": [
    "projects/master-data/thumbs/master-data-01-produk.webp",
    "projects/master-data/thumbs/master-data-02-pelanggan.webp",
    "projects/master-data/thumbs/master-data-03-vendor.webp",
    "projects/master-data/thumbs/master-data-04-bank.webp"
   ],
   "imageCount": 4,
   "videoCount": 1,
   "assets": [
    {
     "type": "video",
     "src": "projects/master-data/master-data-demo.mp4",
     "title": {
      "id": "Demo Master Data",
      "en": "Master Data Demo"
     },
     "caption": {
      "id": "Data produk, pelanggan, vendor, dan bank yang tersinkron dengan SAP Business One.",
      "en": "Product, customer, vendor and bank data synced with SAP Business One."
     },
     "thumb": "projects/master-data/thumbs/master-data-01-produk.webp",
     "poster": "projects/master-data/web/master-data-01-produk.webp"
    },
    {
     "type": "image",
     "src": "projects/master-data/master-data-01-produk.png",
     "title": {
      "id": "Data Produk",
      "en": "Products"
     },
     "caption": {
      "id": "Daftar produk dengan kategori dan harga, tersinkron dari SAP Business One.",
      "en": "Products with categories and prices, synced from SAP Business One."
     },
     "thumb": "projects/master-data/thumbs/master-data-01-produk.webp",
     "web": "projects/master-data/web/master-data-01-produk.webp"
    },
    {
     "type": "image",
     "src": "projects/master-data/master-data-02-pelanggan.png",
     "title": {
      "id": "Data Pelanggan",
      "en": "Customers"
     },
     "caption": {
      "id": "Daftar pelanggan dengan virtual account, poin, dan limit kredit.",
      "en": "Customers with virtual accounts, points and credit limits."
     },
     "thumb": "projects/master-data/thumbs/master-data-02-pelanggan.webp",
     "web": "projects/master-data/web/master-data-02-pelanggan.webp"
    },
    {
     "type": "image",
     "src": "projects/master-data/master-data-03-vendor.png",
     "title": {
      "id": "Data Vendor",
      "en": "Vendors"
     },
     "caption": {
      "id": "Daftar vendor dengan kontak, termin pembayaran, NPWP, dan rating.",
      "en": "Vendors with contacts, payment terms, tax ID and rating."
     },
     "thumb": "projects/master-data/thumbs/master-data-03-vendor.webp",
     "web": "projects/master-data/web/master-data-03-vendor.webp"
    },
    {
     "type": "image",
     "src": "projects/master-data/master-data-04-bank.png",
     "title": {
      "id": "Data Bank",
      "en": "Banks"
     },
     "caption": {
      "id": "Referensi bank yang dipakai bersama oleh semua modul.",
      "en": "A bank reference shared by every module."
     },
     "thumb": "projects/master-data/thumbs/master-data-04-bank.webp",
     "web": "projects/master-data/web/master-data-04-bank.webp"
    }
   ]
  },
  {
   "slug": "financial-master-data",
   "category": "procurement",
   "featured": false,
   "wide": false,
   "name": {
    "id": "Financial Master Data",
    "en": "Financial Master Data"
   },
   "summary": {
    "id": "Fondasi akuntansi: bagan akun bertingkat, saldo awal, kurs harian yang tersinkron dari SAP Business One, dan periode buku.",
    "en": "Accounting foundations: a hierarchical chart of accounts, opening balances, daily exchange rates synced from SAP Business One, and fiscal periods."
   },
   "tags": [
    "SAP Business One",
    "Accounting"
   ],
   "cover": "projects/financial-master-data/thumbs/financial-master-data-01-bagan-akun.webp",
   "coverWeb": "projects/financial-master-data/web/financial-master-data-01-bagan-akun.webp",
   "previews": [
    "projects/financial-master-data/thumbs/financial-master-data-01-bagan-akun.webp",
    "projects/financial-master-data/thumbs/financial-master-data-02-saldo-awal.webp",
    "projects/financial-master-data/thumbs/financial-master-data-03-kurs-mata-uang.webp",
    "projects/financial-master-data/thumbs/financial-master-data-04-periode-buku.webp"
   ],
   "imageCount": 4,
   "videoCount": 1,
   "assets": [
    {
     "type": "video",
     "src": "projects/financial-master-data/financial-master-data-demo.mp4",
     "title": {
      "id": "Demo Financial Master Data",
      "en": "Financial Master Data Demo"
     },
     "caption": {
      "id": "Pengelolaan bagan akun, saldo awal, kurs mata uang, dan periode buku.",
      "en": "Managing the chart of accounts, opening balances, exchange rates and fiscal periods."
     },
     "thumb": "projects/financial-master-data/thumbs/financial-master-data-01-bagan-akun.webp",
     "poster": "projects/financial-master-data/web/financial-master-data-01-bagan-akun.webp"
    },
    {
     "type": "image",
     "src": "projects/financial-master-data/financial-master-data-01-bagan-akun.png",
     "title": {
      "id": "Bagan Akun",
      "en": "Chart of Accounts"
     },
     "caption": {
      "id": "Bagan akun bertingkat dengan mata uang dan status penguncian.",
      "en": "A multi-level chart of accounts with currency and lock status."
     },
     "thumb": "projects/financial-master-data/thumbs/financial-master-data-01-bagan-akun.webp",
     "web": "projects/financial-master-data/web/financial-master-data-01-bagan-akun.webp"
    },
    {
     "type": "image",
     "src": "projects/financial-master-data/financial-master-data-02-saldo-awal.png",
     "title": {
      "id": "Saldo Awal",
      "en": "Opening Balances"
     },
     "caption": {
      "id": "Saldo awal debet dan kredit setiap akun per tahun buku.",
      "en": "Debit and credit opening balances of every account per fiscal year."
     },
     "thumb": "projects/financial-master-data/thumbs/financial-master-data-02-saldo-awal.webp",
     "web": "projects/financial-master-data/web/financial-master-data-02-saldo-awal.webp"
    },
    {
     "type": "image",
     "src": "projects/financial-master-data/financial-master-data-03-kurs-mata-uang.png",
     "title": {
      "id": "Kurs Mata Uang",
      "en": "Exchange Rates"
     },
     "caption": {
      "id": "Kurs jual, beli, dan tengah harian, tersinkron dari SAP Business One.",
      "en": "Daily selling, buying and middle rates, synced from SAP Business One."
     },
     "thumb": "projects/financial-master-data/thumbs/financial-master-data-03-kurs-mata-uang.webp",
     "web": "projects/financial-master-data/web/financial-master-data-03-kurs-mata-uang.webp"
    },
    {
     "type": "image",
     "src": "projects/financial-master-data/financial-master-data-04-periode-buku.png",
     "title": {
      "id": "Periode Buku",
      "en": "Fiscal Periods"
     },
     "caption": {
      "id": "Daftar tahun buku beserta periode yang sedang aktif.",
      "en": "Fiscal years and the currently active period."
     },
     "thumb": "projects/financial-master-data/thumbs/financial-master-data-04-periode-buku.webp",
     "web": "projects/financial-master-data/web/financial-master-data-04-periode-buku.webp"
    }
   ]
  },
  {
   "slug": "integrasi-sistem",
   "category": "architecture",
   "featured": false,
   "wide": false,
   "name": {
    "id": "Arsitektur Integrasi",
    "en": "Integration Architecture"
   },
   "summary": {
    "id": "Satu portal sebagai pintu masuk, terhubung ke direktori, email, HR, dan ERP.",
    "en": "One portal as the single front door, connected to directory, email, HR and ERP."
   },
   "tags": [
    "Active Directory",
    "Google Workspace",
    "Mekari Talenta",
    "SAP Business One",
    "OAuth2"
   ],
   "cover": "projects/integrasi-sistem/thumbs/integrasi-sistem-01-arsitektur-integrasi.webp",
   "coverWeb": "projects/integrasi-sistem/web/integrasi-sistem-01-arsitektur-integrasi.webp",
   "previews": [
    "projects/integrasi-sistem/thumbs/integrasi-sistem-01-arsitektur-integrasi.webp"
   ],
   "imageCount": 1,
   "videoCount": 0,
   "assets": [
    {
     "type": "image",
     "src": "projects/integrasi-sistem/integrasi-sistem-01-arsitektur-integrasi.png",
     "title": {
      "id": "Arsitektur Integrasi",
      "en": "Integration Architecture"
     },
     "caption": {
      "id": "Portal terhubung ke Active Directory, Google Workspace, Mekari, dan SAP Business One. Integrasi cPanel menyusul.",
      "en": "The portal connects to Active Directory, Google Workspace, Mekari and SAP Business One. cPanel integration is coming next."
     },
     "thumb": "projects/integrasi-sistem/thumbs/integrasi-sistem-01-arsitektur-integrasi.webp",
     "web": "projects/integrasi-sistem/web/integrasi-sistem-01-arsitektur-integrasi.webp"
    }
   ]
  }
 ]
};
