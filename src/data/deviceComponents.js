export const deviceComponents = {
    'smart-watering': {
        id: 'smart-watering',
        name: 'Smart Watering System',
        components: [
            {
                id: 1,
                name: 'Soil Moisture Sensor',
                description: 'Soil Moisture Sensor bekerja dengan mengukur perubahan resistansi atau kapasitansi pada tanah untuk mengetahui kelembaban, menghasilkan nilai analog 0–1023 yang menunjukkan kondisi kering hingga basah, sehingga NodeMCU dapat menentukan kapan tanaman membutuhkan air.',
                icon: 'droplets',
                category: 'sensor'
            },
            {
                id: 2,
                name: 'Submersible Water Pump',
                description: 'Pompa air submersible berfungsi memindahkan air dari wadah ke tanaman dengan tenaga listrik rendah dan diaktifkan melalui relay atau transistor, bekerja otomatis saat tanah terdeteksi kering untuk menjaga kelembaban tanaman tetap optimal.',
                icon: 'waves',
                category: 'actuator'
            },
            {
                id: 3,
                name: 'NodeMCU (ESP8266)',
                description: 'NodeMCU adalah mikrokontroler berbasis WiFi yang mengolah data dari sensor, memutuskan kapan mengaktifkan pompa, dan dapat mengirim status penyiraman ke internet atau dashboard, menjadikannya pusat kendali sistem Smart Watering.',
                icon: 'cpu',
                category: 'controller'
            },
            {
                id: 4,
                name: 'LED Indikator',
                description: 'LED indikator memberikan feedback visual sederhana seperti menyala saat sistem aktif, berkedip saat penyiraman berlangsung, sehingga pengguna dapat mengetahui status perangkat tanpa membuka aplikasi.',
                icon: 'lightbulb',
                category: 'indicator'
            },
            {
                id: 5,
                name: 'Power Supply',
                description: 'Power supply menyediakan tegangan yang stabil untuk NodeMCU dan pompa, biasanya memerlukan adaptor 5–12V, memastikan seluruh sistem bekerja tanpa drop daya yang dapat menyebabkan error.',
                icon: 'battery-charging',
                category: 'power'
            }
        ]
    },
    'smartcard-saga': {
        id: 'smartcard-saga',
        name: 'Smartcard Saga (RFID Attendance)',
        components: [
            {
                id: 1,
                name: 'RFID RC522 Reader',
                description: 'RFID RC522 adalah modul pembaca kartu RFID 13.56 MHz yang menggunakan induksi elektromagnetik untuk mendeteksi dan membaca UID kartu dalam jarak 2–4 cm, kemudian mengirimkannya ke NodeMCU untuk diproses.',
                icon: 'scan',
                category: 'sensor'
            },
            {
                id: 2,
                name: 'RFID Card/Tag',
                description: 'Kartu atau tag RFID menyimpan UID unik yang tidak dapat digandakan, berfungsi sebagai identitas pengguna yang dibaca oleh modul RC522 untuk kebutuhan absensi atau akses.',
                icon: 'credit-card',
                category: 'media'
            },
            {
                id: 3,
                name: 'NodeMCU (ESP8266)',
                description: 'NodeMCU memproses UID kartu yang diterima dari RC522 dan mengirimkannya ke server, aplikasi, atau database melalui WiFi, sehingga sistem absensi dapat bekerja secara real-time.',
                icon: 'cpu',
                category: 'controller'
            },
            {
                id: 4,
                name: 'Buzzer',
                description: 'Buzzer menghasilkan bunyi pendek sebagai umpan balik setiap kali kartu berhasil atau gagal dibaca, sehingga pengguna langsung mengetahui status pemindaian.',
                icon: 'volume-2',
                category: 'indicator'
            },
            {
                id: 5,
                name: 'LED Indikator',
                description: 'LED bertindak sebagai indikator visual pendukung, biasanya LED hijau menyala ketika kartu valid sedangkan LED merah menunjukkan kartu tidak dikenali.',
                icon: 'lightbulb',
                category: 'indicator'
            }
        ]
    },
    'home-automation': {
        id: 'home-automation',
        name: 'Home Automation System',
        components: [
            {
                id: 1,
                name: 'Relay Module',
                description: 'Relay digunakan sebagai saklar elektronik yang memungkinkan NodeMCU mengontrol perangkat listrik seperti lampu dengan aman, bekerja dengan memberi sinyal HIGH/LOW untuk membuka atau menutup sambungan AC.',
                icon: 'toggle-right',
                category: 'actuator'
            },
            {
                id: 2,
                name: 'NodeMCU (ESP8266)',
                description: 'NodeMCU menjadi pusat kendali yang memproses perintah dari aplikasi atau web untuk menyalakan atau mematikan lampu melalui relay, sekaligus mengirim status perangkat kembali ke server.',
                icon: 'cpu',
                category: 'controller'
            },
            {
                id: 3,
                name: 'Lampu/Beban AC',
                description: 'Lampu atau beban lain berfungsi sebagai perangkat yang dikendalikan oleh relay, menjadi simulasi nyata dari sistem otomatisasi rumah seperti smart light atau smart switch.',
                icon: 'lamp',
                category: 'load'
            },
            {
                id: 4,
                name: 'Manual Switch',
                description: 'Manual switch memberikan jalur kontrol alternatif jika internet atau NodeMCU mengalami masalah, memastikan lampu tetap bisa dioperasikan secara manual.',
                icon: 'switch-camera',
                category: 'control'
            },
            {
                id: 5,
                name: 'Power Supply',
                description: 'Power supply menyediakan tegangan stabil baik untuk NodeMCU maupun relay sehingga seluruh sistem dapat bekerja tanpa gangguan.',
                icon: 'battery-charging',
                category: 'power'
            }
        ]
    },
    'environment-sensor': {
        id: 'environment-sensor',
        name: 'Environmental Monitoring System',
        components: [
            {
                id: 1,
                name: 'DHT11/DHT22 Sensor',
                description: 'Sensor DHT membaca suhu dan kelembaban menggunakan elemen termistor dan kapasitor internal, menghasilkan data digital real-time dengan rentang umum 0–50°C dan kelembaban 20–90%, digunakan untuk memantau kondisi lingkungan.',
                icon: 'thermometer',
                category: 'sensor'
            },
            {
                id: 2,
                name: 'MQ Gas Sensor',
                description: 'MQ gas sensor mendeteksi gas seperti CO, LPG, asap, atau polusi udara melalui perubahan resistansi pada elemen sensornya, kemudian menghasilkan nilai analog yang menunjukkan seberapa kuat konsentrasi gas di udara.',
                icon: 'wind',
                category: 'sensor'
            },
            {
                id: 3,
                name: 'LDR (Light Sensor)',
                description: 'LDR mengukur intensitas cahaya berdasarkan perubahan resistansi—semakin terang cahaya, resistansi makin rendah—dan nilai ini digunakan untuk mengetahui kondisi pencahayaan ruangan.',
                icon: 'sun',
                category: 'sensor'
            },
            {
                id: 4,
                name: 'NodeMCU (ESP8266)',
                description: 'NodeMCU membaca data dari DHT, MQ, dan LDR, mengolahnya menjadi informasi lengkap mengenai suhu, kelembapan, kualitas udara, dan cahaya sebelum dikirim ke server atau dashboard.',
                icon: 'cpu',
                category: 'controller'
            },
            {
                id: 5,
                name: 'OLED Display',
                description: 'OLED menampilkan data lingkungan secara langsung dan jelas dengan konsumsi daya rendah, sehingga pengguna dapat memantau kondisi tanpa membuka aplikasi.',
                icon: 'monitor',
                category: 'display'
            }
        ]
    },
    'center-of-gravity': {
        id: 'center-of-gravity',
        name: 'Center of Gravity Trainer',
        components: [
            {
                id: 1,
                name: 'MPU6050 (Gyro + Accelerometer)',
                description: 'MPU6050 mengukur sudut kemiringan, percepatan, dan rotasi pada tiga sumbu (X, Y, Z) menggunakan kombinasi sensor gyroscope dan accelerometer, menghasilkan data digital I2C yang menggambarkan perubahan posisi atau gerakan.',
                icon: 'move',
                category: 'sensor'
            },
            {
                id: 2,
                name: 'NodeMCU (ESP8266)',
                description: 'NodeMCU membaca data IMU dari MPU6050, mengonversinya menjadi nilai sudut/gerakan yang dapat ditampilkan atau dikirim ke web, sehingga pengguna dapat melihat perubahan pusat gravitasi secara real-time.',
                icon: 'cpu',
                category: 'controller'
            },
            {
                id: 3,
                name: 'Frame Mekanik',
                description: 'Frame mekanik menjadi wadah tempat sensor ditempatkan sehingga gerakan seperti miring, naik, atau turun dapat terbaca akurat oleh MPU6050.',
                icon: 'box',
                category: 'mechanical'
            },
            {
                id: 4,
                name: 'LED Indikator',
                description: 'LED memberikan sinyal ketika alat aktif, membaca data, atau menunjukkan status tertentu seperti error atau posisi ekstrem.',
                icon: 'lightbulb',
                category: 'indicator'
            },
            {
                id: 5,
                name: 'Power Cable',
                description: 'Kabel daya memastikan NodeMCU dan sensor mendapat suplai listrik stabil agar sensor gerakan dapat mengambil data tanpa interferensi.',
                icon: 'cable',
                category: 'power'
            }
        ]
    }
};
