ZEROCASH — 2.222 NFT (prototipe)

images/      1.png ... 2222.png  (512x512)
metadata/    1.json ... 2222.json (format ERC-721)
rarity.csv   jumlah & persen tiap trait
generate.py  script pembuat (jalankan ulang untuk mengubah trait/jumlah)

CARA PAKAI
1. Unggah folder images/ ke IPFS (mis. Pinata) -> dapat CID gambar.
2. Di semua file metadata/*.json, ganti "ipfs://REPLACE_WITH_IMAGES_CID"
   dengan "ipfs://<CID_GAMBAR_KAMU>" (bisa lewat generate.py: ubah variabel IPFS, jalankan ulang).
3. Unggah folder metadata/ ke IPFS -> dapat CID metadata.
4. Pakai CID metadata itu sebagai base URI saat membuat kontrak
   (atau unggah langsung lewat dashboard thirdweb).
5. Uji dulu di testnet sebelum mint sungguhan.

CATATAN: gambar dibuat dari kode (vektor), bukan gambar AI. Cek hak cipta/lisensi
sebelum menjual, dan konsultasikan aspek hukum ke ahli setempat.
