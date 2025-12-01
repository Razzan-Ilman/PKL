export const devices = [
  {
    id: 'home-automation',
    title: 'IWK Home Automation',
    brief: 'Sistem otomasi rumah untuk lampu & perangkat.',
    function: 'Kontrol perangkat rumah via sensor dan web.',
    how: [
      'Sensor (PIR/LDR) membaca kondisi.',
      'Mikrokontroler memproses data.',
      'Relay mengaktifkan perangkat.',
      'Status dikirim ke dashboard.'
    ],
    components: [
      { name: 'ESP32', desc: 'Mikrokontroler & konektivitas WiFi.' },
      { name: 'Relay', desc: 'Saklar untuk perangkat listrik.' },
      { name: 'PIR Sensor', desc: 'Mendeteksi gerakan manusia.' },
      { name: 'LDR Sensor', desc: 'Mendeteksi intensitas cahaya.' },
      { name: 'Power Supply', desc: 'Sumber daya modul.' }
    ]
  },
  {
    id: 'smartcard-saga',
    title: 'IWK Smartcard Saga',
    brief: 'Sistem absensi berbasis RFID.',
    function: 'Identifikasi pengguna menggunakan RFID.',
    how: [
      'Kartu didekati ke reader.',
      'Reader membaca UID.',
      'ESP mengirim data ke sistem.',
      'Status terlihat di layar.'
    ],
    components: [
      { name: 'MFRC522', desc: 'RFID reader 13.56MHz.' },
      { name: 'RFID Card', desc: 'Media identitas pengguna.' },
      { name: 'ESP32', desc: 'Pemroses & pengirim data.' },
      { name: 'Buzzer', desc: 'Indikator keberhasilan.' },
      { name: 'OLED', desc: 'Menampilkan status.' }
    ]
  },
  {
    id: 'center-of-gravity',
    title: 'IWK Center of Gravity',
    brief: 'Mengukur titik keseimbangan objek.',
    function: 'Menentukan distribusi beban & titik berat.',
    how: [
      'Load cell membaca beban.',
      'HX711 menguatkan sinyal.',
      'Mikrokontroler menghitung titik berat.',
      'Nilai tampil pada display.'
    ],
    components: [
      { name: 'Load Cell', desc: 'Sensor pengukur beban.' },
      { name: 'HX711', desc: 'Penguat sinyal load cell.' },
      { name: 'ESP32', desc: 'Pemroses data.' },
      { name: 'Display', desc: 'Menampilkan hasil.' }
    ]
  },
  {
    id: 'robotic-flex',
    title: 'IWK Robotic Flex Sensor',
    brief: 'Mendeteksi derajat kelenturan.',
    function: 'Membaca perubahan resistansi saat ditekuk.',
    how: [
      'Flex sensor berubah resistansi.',
      'Mikrokontroler membaca perubahan.',
      'Aktuator merespon input sensor.',
      'Data tampil pada aplikasi.'
    ],
    components: [
      { name: 'Flex Sensor', desc: 'Sensor perubahan resistansi.' },
      { name: 'NodeMCU', desc: 'Pemroses data sensor.' },
      { name: 'Servo', desc: 'Aktuator gerak.' }
    ]
  },
  {
    id: 'environment-sensor',
    title: 'IWK Environmental Sensor',
    brief: 'Pemantau suhu, kelembaban, kualitas udara.',
    function: 'Memantau kondisi lingkungan secara real-time.',
    how: [
      'Sensor membaca parameter lingkungan.',
      'Mikrokontroler mengolah data.',
      'Data terlihat pada dashboard.'
    ],
    components: [
      { name: 'DHT22', desc: 'Sensor suhu & kelembaban.' },
      { name: 'BME680', desc: 'Kualitas udara & tekanan.' },
      { name: 'RTC', desc: 'Waktu akurat.' }
    ]
  },
  {
    id: 'smart-watering',
    title: 'IWK Smart Watering',
    brief: 'Sistem penyiraman otomatis tanaman.',
    function: 'Mengatur penyiraman berdasarkan kelembaban tanah.',
    how: [
      'Soil moisture sensor membaca tanah.',
      'Mikrokontroler memutuskan penyiraman.',
      'Relay mengaktifkan pompa jika perlu.',
      'Status dilaporkan ke aplikasi.'
    ],
    components: [
      { name: 'Soil Moisture', desc: 'Sensor kelembaban tanah.' },
      { name: 'Pump', desc: 'Pompa air submersible.' },
      { name: 'Relay', desc: 'Kontrol power pompa.' },
      { name: 'ESP32', desc: 'Logika & konektivitas.' }
    ]
  }
];
