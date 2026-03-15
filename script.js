// variable untuk function edit
let editId = null;

// data awal array of object
let daftarSiswa = [
  {
    id: 1,
    nama: "Samsul Maarif",
    nilai: { matematika: 85, ipa: 78, bInggris: 82 },
  },

  {
    id: 2,
    nama: "Ani Wijayanti",
    nilai: { matematika: 92, ipa: 88, bInggris: 95 },
  },

  {
    id: 3,
    nama: "Citra Dewi",
    nilai: { matematika: 76, ipa: 82, bInggris: 79 },
  },

  {
    id: 4,
    nama: "Dodi Prasetyo",
    nilai: { matematika: 88, ipa: 85, bInggris: 80 },
  },

  {
    id: 5,
    nama: "Eko Saputra",
    nilai: { matematika: 67, ipa: 72, bInggris: 70 },
  },
];

//mendapatkan rata-rata nilai setiap siswa
function getAvgById(s) {
  return (s.nilai.matematika + s.nilai.ipa + s.nilai.bInggris) / 3;
}

// array baru yang sudah ditambah key rank
let rankedSiswa = [];

//function get ranking siswa
function getRanking() {
  rankedSiswa = daftarSiswa
    .map((s) => ({ ...s, val: getAvgById(s) }))
    .sort((a, b) => b.val - a.val)
    .map((s, index) => ({ ...s, rank: index + 1 })); //menambahkan key baru rank
}

//function render hasil array ke inner html
function renderTable(data) {
  const tbody = document.getElementById("tableBody");

  tbody.innerHTML = "";

  // cek array data kosong atau tidak
  if (data.length == 0) {
    // validasi untuk search
    tbody.innerHTML += ` <div class="err404">
                            <p>Siswa tidak Ditemukan..</p>
                         </div>`;
  } else {
    // render data dari array
    data.forEach((s, index) => {
      let warna = "";

      // ubah warna background untuk top 3 ranking
      if (s.rank == 1) {
        warna = "gold";
      } else if (s.rank == 2) {
        warna = "silver";
      } else if (s.rank == 3) {
        warna = "#cd7f32";
      }

      tbody.innerHTML += `
                        <tr style="background:${warna}">
                        <td>${index + 1}</td>
                        <td>${s.nama}</td>
                        <td>${s.nilai.matematika}</td>
                        <td>${s.nilai.ipa}</td>
                        <td>${s.nilai.bInggris}</td>
                        <td>${s.val.toFixed(2)}</td>
                        <td>${s.rank}</td>
                        <td>
                        <button onclick="edit(${s.id})">Edit</button>
                        <button onclick="hapus(${s.id})">Hapus</button>
                        </td>
                        </tr>
                        `;
    });
  }

  // console.log(data)
}

//function update statistik
function updateStatistik() {
  const avgKelas =
    daftarSiswa.reduce((acc, s) => acc + getAvgById(s), 0) / daftarSiswa.length;
  const semuaNilai = daftarSiswa.map((s) => getAvgById(s));

  document.getElementById("total").innerText = daftarSiswa.length;
  document.getElementById("avg").innerText = avgKelas.toFixed(2);
  document.getElementById("max").innerText = Math.max(...semuaNilai).toFixed(2);
  document.getElementById("min").innerText = Math.min(...semuaNilai).toFixed(2);
}

//function submit form tambah siswa & edit siswa
document.getElementById("formSiswa").addEventListener("submit", function (e) {
  e.preventDefault();

  // ambil value dari form
  const nama = document.getElementById("nama").value;
  const matematika = Number(document.getElementById("matematika").value);
  const ipa = Number(document.getElementById("ipa").value);
  const bInggris = Number(document.getElementById("bInggris").value);

  // validasi input tidak boleh kosong dan value tidka boleh lebih dari 100
  if (!nama || matematika > 100 || ipa > 100 || bInggris > 100) {
    alert("Input tidak valid");
    return;
  }

  // validasi jika edit state = Y
  if (editId) {
    const siswa = daftarSiswa.find((s) => s.id === editId);

    siswa.nama = nama;
    siswa.nilai.matematika = matematika;
    siswa.nilai.ipa = ipa;
    siswa.nilai.bInggris = bInggris;

    editId = null;
  } else {
    // jika bukan edit push array baru daftar siswa
    daftarSiswa.push({
      // create new id dari max id + 1
      id: Math.max(...daftarSiswa.map((s) => s.id)) + 1,
      nama,
      nilai: { matematika, ipa, bInggris },
    });
  }

  // perbarui kembali array rankedsiswa dari daftarSiswa
  getRanking(daftarSiswa);

  // render html dari array rankedSiswa terupdate
  renderTable(rankedSiswa);

  // update statistik
  updateStatistik();

  this.reset();

  // console.log(daftarSiswa);
});

//function hapus siswa
function hapus(id) {
  // console.log(editId);

  // validasi sebelum hapus, id sedang diedit atau tidak
  if (editId === id) {
    document.getElementById("formSiswa").reset();
    editId = null;
  }
  // array daftarSiswa diupdate dari hasil func filter !== id
  daftarSiswa = daftarSiswa.filter((s) => s.id !== id);
  // update rankedSiswa
  getRanking(daftarSiswa);
  // update tampilan
  renderTable(rankedSiswa);
  // update statistik
  updateStatistik();
}

//function edit siswa
function edit(id) {
  // cari id siswa
  const siswa = daftarSiswa.find((s) => s.id === id);
  // munculkan nilai dalam form
  document.getElementById("nama").value = siswa.nama;
  document.getElementById("matematika").value = siswa.nilai.matematika;
  document.getElementById("ipa").value = siswa.nilai.ipa;
  document.getElementById("bInggris").value = siswa.nilai.bInggris;

  editId = id;

  // selnjutnya submit button dari dom submit form
}

// submit form
document.getElementById("search").addEventListener("input", function () {
  const keyword = this.value.toLowerCase();

  let hasilSearch = rankedSiswa.filter((s) =>
    s.nama.toLowerCase().includes(keyword),
  );

  renderTable(hasilSearch);

  // console.log(hasilSearch);
});

//initial call
// update rankedSiswa
getRanking(daftarSiswa);
// tampilkan html
renderTable(rankedSiswa);
// update statistik
updateStatistik();

// console.log(rankedSiswa);
