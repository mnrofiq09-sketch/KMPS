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
],
    "2026-2027": [
        { nama: "Nama Ketua Umum Baru", jabatan: "Ketua Umum", divisi: "Badan Pengurus Harian", foto: "" },
        { nama: "Nama Wakil Ketua Baru", jabatan: "Wakil Ketua", divisi: "Badan Pengurus Harian", foto: "" },
        { nama: "Nama Sekretaris Baru", jabatan: "Sekretaris", divisi: "Badan Pengurus Harian", foto: "" },
        { nama: "Nama Bendahara Baru", jabatan: "Bendahara", divisi: "Badan Pengurus Harian", foto: "" }
    ]
};

    const peopleGrid = document.getElementById("peopleGrid");
    const periodTitle = document.getElementById("periodTitle");
    const selectedPeriod = document.getElementById("selectedPeriod");
    const periodOptions = document.getElementById("periodOptions");

    if (!peopleGrid || !periodTitle || !selectedPeriod || !periodOptions) return;

    function tampilkanPengurus(period) {
        const daftar = dataPengurus[period] || [];
        document.body.classList.remove("theme-2026-2027");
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

        peopleGrid.innerHTML = daftar.map((person) => {
            const initials = person.nama
                .split(" ")
                .filter(Boolean)
                .slice(0, 2)
                .map((word) => word[0])
                .join("")
                .toUpperCase();

            const image = person.foto
                ? `<img src="${person.foto}" alt="Foto ${person.nama}">`
                : `<span>${initials || "KM"}</span>`;

            return `
                <article class="person-card">
                    <div class="person-photo">${image}</div>
                    <div class="person-info">
                        <small>${person.jabatan}</small>
                        <h3>${person.nama}</h3>
                        <p>${person.divisi}</p>
                    </div>
                </article>`;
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
