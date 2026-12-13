document.addEventListener("DOMContentLoaded", () => {
    // Menu navigasi responsif
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".nav-links");

    if (menuButton && navigation) {
        menuButton.addEventListener("click", () => {
            const isOpen = navigation.classList.toggle("open");
            menuButton.setAttribute("aria-expanded", String(isOpen));
            menuButton.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
        });

        navigation.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                navigation.classList.remove("open");
                menuButton.setAttribute("aria-expanded", "false");
                menuButton.setAttribute("aria-label", "Buka menu");
            });
        });
    }

    // Tahun pada footer
    document.querySelectorAll("[data-year]").forEach((element) => {
        element.textContent = new Date().getFullYear();
    });

    // Data awal kepengurusan. Ganti nama dan foto placeholder dengan data resmi.
   const dataPengurus = {
    "2025-2026": [
        //Badan Pengurus Harian
    { nama: "Husna Karima", jabatan: "Ketua Umum", divisi: "Badan Pengurus Harian", foto: "gambar/ketua26.jpeg" },
    { nama: "Jamiatus Soleha", jabatan: "Wakil Ketua", divisi: "Badan Pengurus Harian", foto: "gambar/wakil26.jpeg" },
    { nama: "Muhammad Andika", jabatan: "Sekretaris", divisi: "Badan Pengurus Harian", foto: "gambar/sekre26.jpeg" },
    { nama: "Tamara Sari S.", jabatan: "Bendahara", divisi: "Badan Pengurus Harian", foto: "gambar/bendahara26.jpeg" },
        // SOSMAS
    { nama: "Fitri Meilani", jabatan: "Koordinator", divisi: "SOSMAS", foto: "gambar/acara.jpeg" },
    { nama: "Raditia Angga Pandu B", jabatan: "Anggota", divisi: "SOSMAS", foto: "gambar/anggota.jpeg" },
    { nama: "Ageng Manila Dwi Yanti", jabatan: "Anggota", divisi: "SOSMAS", foto: "gambar/anggota.jpeg" },
        // PSDM
    { nama: "Aisyah Yuliagustin", jabatan: "Koordinator", divisi: "PSDM", foto: "gambar/anggota.jpeg" },
    { nama: "M. Surya Aditya", jabatan: "Anggota", divisi: "PSDM", foto: "gambar/anggota.jpeg" },
    { nama: "Adelia Faiqatul Hikmah", jabatan: "Anggota", divisi: "PSDM", foto: "gambar/anggota.jpeg" },
    { nama: "Fio Tansya R", jabatan: "Anggota", divisi: "PSDM", foto: "gambar/anggota.jpeg" },
    { nama: "Faizal Efendi", jabatan: "Anggota", divisi: "PSDM", foto: "gambar/anggota.jpeg" }, 
        //  KWU
    { nama: "Anis Ayu A", jabatan: "Koordinator", divisi: "KWU", foto: "gambar/anggota.jpeg" },
    { nama: "Andre Permana F", jabatan: "Anggota", divisi: "KWU", foto: "gambar/anggota.jpeg" },
    { nama: "Ana Rosalia", jabatan: "Anggota", divisi: "KWU", foto: "gambar/anggota.jpeg" },
    { nama: "Dhea Amanda Restiwi", jabatan: "Anggota", divisi: "KWU", foto: "gambar/anggota.jpeg" },
    { nama: "Herliana Dewi A.", jabatan: "Anggota", divisi: "KWU", foto: "gambar/anggota.jpeg" },
        // KOMINFO
     { nama: "Ariij Nafiyah", jabatan: "Koordinator", divisi: "KOMINFO", foto: "gambar/anggota.jpeg" },
    { nama: "M. Nur Agiel A.", jabatan: "Anggota", divisi: "KOMINFO", foto: "gambar/anggota.jpeg" },
    { nama: "Ayu Felia", jabatan: "Anggota", divisi: "KOMINFO", foto: "gambar/anggota.jpeg" },
    { nama: "Samsul Arifin", jabatan: "Anggota", divisi: "KOMINFO", foto: "gambar/anggota.jpeg" },

],
    "2026-2027": [

        //Badan Pengurus Harian
    { nama: "Aisyah Yuliagustin", jabatan: "Ketua Umum", divisi: "Badan Pengurus Harian", foto: "gambar/ketua27.jpeg" },
    { nama: "Raditya Angga Pandu B.", jabatan: "Wakil Ketua", divisi: "Badan Pengurus Harian", foto: "gambar/wakil27.jpeg" },
    { nama: "Khusnus Sabrina K.", jabatan: "Sekretaris", divisi: "Badan Pengurus Harian", foto: "gambar/sekre27.jpeg" },
    { nama: "Tamara Sari S.", jabatan: "Bendahara", divisi: "Badan Pengurus Harian", foto: "gambar/bendahara27.jpeg" },
    { nama: "Bahjatul Imaniyah", jabatan: "Bendahara", divisi: "Badan Pengurus Harian", foto: "gambar/bendahara2 27.jpeg" },
        // SOSMAS
    { nama: "Fitri Meilani", jabatan: "Koordinator", divisi: "SOSMAS", foto: "gambar/acara.jpeg" },
    { nama: "Alvin Putra Ardiansyah", jabatan: "Anggota", divisi: "SOSMAS", foto: "gambar/anggota.jpeg" },
    { nama: "Moh.Afifuddin Muhajir", jabatan: "Anggota", divisi: "SOSMAS", foto: "gambar/anggota.jpeg" },
    { nama: "Diana Wulan", jabatan: "Anggota", divisi: "SOSMAS", foto: "gambar/anggota.jpeg" },
    { nama: "Dewi Sarini", jabatan: "Anggota", divisi: "SOSMAS", foto: "gambar/anggota.jpeg" },
        // PSDM
    { nama: "Faizal Efendi", jabatan: "Koordinator", divisi: "PSDM", foto: "gambar/anggota.jpeg" },
    { nama: "Violita Eka R.", jabatan: "Anggota", divisi: "PSDM", foto: "gambar/anggota.jpeg" },
    { nama: "Adelia Faiqatul Hikmah", jabatan: "Anggota", divisi: "PSDM", foto: "gambar/anggota.jpeg" },
    { nama: "Fio Tansya R", jabatan: "Anggota", divisi: "PSDM", foto: "gambar/anggota.jpeg" },
    { nama: "Azizah Firdayanti", jabatan: "Anggota", divisi: "PSDM", foto: "gambar/anggota.jpeg" }, 
        //  KWU
    { nama: "Khanza Adistyaningrum", jabatan: "Koordinator", divisi: "KWU", foto: "gambar/anggota.jpeg" },
    { nama: "Moh. Bintang Habibur R.", jabatan: "Anggota", divisi: "KWU", foto: "gambar/anggota.jpeg" },
    { nama: "Ferdi Afrianto", jabatan: "Anggota", divisi: "KWU", foto: "gambar/anggota.jpeg" },
    { nama: "Cooming Soon", jabatan: "Anggota", divisi: "KWU", foto: "gambar/anggota.jpeg" },
    { nama: "Cooming Soon", jabatan: "Anggota", divisi: "KWU", foto: "gambar/anggota.jpeg" },
        // KOMINFO
     { nama: "M. Nur Agiel A.", jabatan: "Koordinator", divisi: "KOMINFO", foto: "gambar/anggota.jpeg" },
    { nama: "M. Nur Rofiq", jabatan: "Anggota", divisi: "KOMINFO", foto: "gambar/anggota.jpeg" },
    { nama: "M. Tegar Surya Ali Z.", jabatan: "Anggota", divisi: "KOMINFO", foto: "gambar/anggota.jpeg" },
    { nama: "Cooming Soon", jabatan: "Anggota", divisi: "KOMINFO", foto: "gambar/anggota.jpeg" },

    ]
};

    const peopleGrid = document.getElementById("peopleGrid");
    const periodTitle = document.getElementById("periodTitle");
    const selectedPeriod = document.getElementById("selectedPeriod");
    const periodOptions = document.getElementById("periodOptions");

    if (!peopleGrid || !periodTitle || !selectedPeriod || !periodOptions) return;

   

function tampilkanPengurus(period) {
    const daftar = dataPengurus[period] || [];

    document.body.classList.remove(
        "theme-2026-2027",
        "theme-2025-2026"
    );

    document.body.classList.add(`theme-${period}`);

    const labelPeriode = period.replace("-", "–");

    selectedPeriod.textContent = labelPeriode;
    periodTitle.textContent = `Kepengurusan ${labelPeriode}`;

    if (daftar.length === 0) {
        peopleGrid.innerHTML = `
            <p class="empty-state">
                Data pengurus untuk periode ini belum tersedia.
            </p>`;
        return;
    }

    // Kelompokkan anggota berdasarkan divisi
    const grupDivisi = [...new Set(
        daftar.map(person => person.divisi || "Lainnya")
    )];

    // Tampilkan setiap divisi secara terpisah
    peopleGrid.innerHTML = grupDivisi.map(divisi => {
        const anggotaDivisi = daftar.filter(
            person => (person.divisi || "Lainnya") === divisi
        );

        const cards = anggotaDivisi.map(person => {
            return `
                <article class="person-card">
                    <div class="person-photo">
                        <img
                            src="${person.foto}"
                            alt="${person.nama}"
                            loading="lazy"
                            onerror="this.onerror=null; this.src='gambar/anggota.jpeg';"
                        >
                    </div>
                    <div class="person-info">
                        <h3>${person.nama}</h3>
                        <p>${person.jabatan}</p>
                    </div>
                </article>
            `;
        }).join("");

        return `
            <section class="division-section">
                <h3 class="division-title">${divisi}</h3>
                <div class="division-grid">
                    ${cards}
                </div>
            </section>
        `;
    }).join("");
}



    periodOptions.querySelectorAll("button").forEach((button) => {
        button.addEventListener("click", () => {
            const period = button.dataset.period;
            tampilkanPengurus(period);

            periodOptions.querySelectorAll("button").forEach((item) => {
                item.classList.toggle("active", item === button);
            });

            document.getElementById("periodDropdown")?.removeAttribute("open");
        });
    });

    tampilkanPengurus("2026-2027");
    periodOptions.querySelector('[data-period="2026-2027"]')?.classList.add("active");
});
