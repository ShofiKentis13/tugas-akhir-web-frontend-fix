// ========================================
// LOGIN PAGE FUNCTIONALITY
// ========================================

let selectedRole = '';

// Fungsi untuk menampilkan form login sesuai role
function showLoginForm(role) {
    selectedRole = role;
    document.getElementById('role-selection').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('role-title').textContent = 'Login sebagai ' + (role === 'guru' ? 'Guru' : 'Murid');
}

// Fungsi untuk kembali ke pilihan role
function backToRoleSelection() {
    selectedRole = '';
    document.getElementById('role-selection').style.display = 'flex';
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('login-form').reset();
}

// Handle login form submission
if (document.getElementById('login-form')) {
    document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nama = document.getElementById('nama').value;
        const email = document.getElementById('email').value;
        
        // Simpan data user ke localStorage (simulasi)
        localStorage.setItem('userName', nama);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userRole', selectedRole);
        
        // Redirect ke halaman sesuai role
        if (selectedRole === 'guru') {
            window.location.href = 'guru/home.html';
        } else {
            window.location.href = 'murid/home.html';
        }
    });
}

// ========================================
// GENERAL FUNCTIONALITY
// ========================================

// Fungsi untuk logout
function logout() {
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userRole');
    window.location.href = '../index.html';
}

// Fungsi untuk menampilkan nama user di navbar (jika ada)
function displayUserName() {
    const userName = localStorage.getItem('userName');
    const userNameElement = document.getElementById('user-name');
    if (userName && userNameElement) {
        userNameElement.textContent = userName;
    }
}



// ========================================
// DATA MATERI (dari mtr.html - sama persis)
// ========================================
// ========================================
// DATA VIDEO MATERI (PISAH)
// ========================================
const videoData = [
  { id: 1, videoUrl: "../assets/images/bab1.mp4" },
  { id: 2, videoUrl: "../assets/images/bab2.mp4" },
  { id: 3, videoUrl: "../assets/images/bab3.mp4" },
  { id: 4, videoUrl: "../assets/images/bab4.mp4" },
  { id: 5, videoUrl: "../assets/images/bab5.mp4" },
  { id: 6, videoUrl: "../assets/images/bab6.mp4" },
  { id: 7, videoUrl: "../assets/images/bab7.mp4" },
  { id: 8, videoUrl: "../assets/images/bab8.mp4" },
  { id: 9, videoUrl: "../assets/images/bab9.mp4" },
  { id: 10, videoUrl: "../assets/images/bab10.mp4" }
];
const materiData = [
  {
    id: 1,
    judul: "Bab 1: Pengertian dan Ruang Lingkup Ushul Fiqih",
    html: `
      <h2>Bab 1: Pengertian dan Ruang Lingkup Ushul Fiqih</h2>
      <p>Ushul Fiqih secara etimologi terdiri dari kata "ushul" yang berarti dasar atau pokok, dan "fiqih" yang berarti pemahaman mendalam. Secara terminologi, Ushul Fiqih adalah ilmu yang membahas kaidah-kaidah dan metode untuk menggali hukum syariat dari dalil-dalilnya yang terperinci.</p>

      <h3>Pembahasan Inti</h3>
      <p>Dalam Madzhab Syafi'i, Ushul Fiqih menjadi landasan utama bagi mujtahid dalam mengistinbathkan hukum. Imam Syafi'i sendiri dikenal sebagai pelopor kodifikasi ilmu Ushul Fiqih melalui karyanya ar-Risalah. Ruang lingkup Ushul Fiqih mencakup pembahasan tentang sumber hukum, metode penggalian hukum, dan kaidah-kaidah penetapan hukum syariat.</p>

      <h3>Dalil / Keterangan Pendukung</h3>
      <p class="arab">أُصُولُ الْفِقْهِ هُوَ الْعِلْمُ بِالْقَوَاعِدِ الَّتِي يُتَوَصَّلُ بِهَا إِلَى اسْتِنْبَاطِ الْأَحْكَامِ الشَّرْعِيَّةِ الْفَرْعِيَّةِ مِنْ أَدِلَّتِهَا التَّفْصِيلِيَّةِ</p>
      <p>Artinya: "Ushul Fiqih adalah ilmu tentang kaidah-kaidah yang dengannya dapat dicapai penggalian hukum-hukum syariat cabang dari dalil-dalilnya yang terperinci."</p>

      <h3>Peta Konsep Bab</h3>
      <ul>
        <li>Definisi Ushul Fiqih secara bahasa dan istilah</li>
        <li>Peran Imam Syafi'i dalam kodifikasi Ushul Fiqih</li>
        <li>Ruang lingkup kajian Ushul Fiqih</li>
        <li>Hubungan Ushul Fiqih dengan Fiqih</li>
      </ul>
    `
  },
  {
    id: 2,
    judul: "Bab 2: Hukum Syar'i dan Pembagiannya",
    html: `
      <h2>Bab 2: Hukum Syar'i dan Pembagiannya</h2>
      <p>Hukum syar'i adalah khitab (titah) Allah yang berkaitan dengan perbuatan mukallaf, baik berupa tuntutan, pilihan, maupun ketetapan. Dalam Madzhab Syafi'i, hukum syar'i dibagi menjadi hukum taklifi dan hukum wadh'i.</p>

      <h3>Pembahasan Inti</h3>
      <p>Hukum taklifi adalah hukum yang menuntut mukallaf untuk melakukan, meninggalkan, atau memilih antara melakukan dan meninggalkan. Hukum taklifi terbagi menjadi lima: wajib, sunnah, mubah, makruh, dan haram. Adapun hukum wadh'i adalah hukum yang menetapkan sesuatu sebagai sebab, syarat, atau penghalang bagi hukum lain. Pemahaman ini sangat penting dalam menentukan status hukum suatu perbuatan.</p>

      <h3>Dalil / Keterangan Pendukung</h3>
      <p class="arab">الْحُكْمُ الشَّرْعِيُّ خِطَابُ اللهِ تَعَالَى الْمُتَعَلِّقُ بِأَفْعَالِ الْمُكَلَّفِينَ بِالِاقْتِضَاءِ أَوِ التَّخْيِيرِ أَوِ الْوَضْعِ</p>
      <p>Artinya: "Hukum syar'i adalah khitab Allah yang berkaitan dengan perbuatan mukallaf berupa tuntutan, pilihan, atau penetapan."</p>

      <h3>Peta Konsep Bab</h3>
      <ul>
        <li>Definisi hukum syar'i</li>
        <li>Hukum taklifi: wajib, sunnah, mubah, makruh, haram</li>
        <li>Hukum wadh'i: sebab, syarat, mani' (penghalang)</li>
        <li>Perbedaan antara hukum taklifi dan wadh'i</li>
      </ul>
    `
  },
  {
    id: 3,
    judul: "Bab 3: Al-Qur'an sebagai Sumber Hukum",
    html: `
      <h2>Bab 3: Al-Qur'an sebagai Sumber Hukum</h2>
      <p>Al-Qur'an adalah kalam Allah yang diturunkan kepada Nabi Muhammad SAW melalui perantara Malaikat Jibril, yang dinukil secara mutawatir, dan membacanya adalah ibadah. Dalam Madzhab Syafi'i, Al-Qur'an merupakan sumber hukum utama dan pertama.</p>

      <h3>Pembahasan Inti</h3>
      <p>Kehujjahan Al-Qur'an bersifat qath'i (pasti) dan tidak ada perbedaan pendapat di kalangan ulama tentang hal ini. Al-Qur'an memuat hukum-hukum yang bersifat umum maupun khusus, mutlak maupun muqayyad. Imam Syafi'i menekankan pentingnya memahami Al-Qur'an sesuai dengan kaidah bahasa Arab dan konteks turunnya ayat. Metode istinbath dari Al-Qur'an meliputi pemahaman nash yang jelas, analogi dari ayat-ayat serupa, dan pertimbangan maksud syariat.</p>

      <h3>Dalil / Keterangan Pendukung</h3>
      <p class="arab">إِنَّا أَنزَلْنَاهُ قُرْآنًا عَرَبِيًّا لَّعَلَّكُمْ تَعْقِلُونَ</p>
      <p>Artinya: "Sesungguhnya Kami menurunkannya berupa Al-Qur'an berbahasa Arab agar kamu memahaminya." (QS. Yusuf: 2). Ayat ini menunjukkan pentingnya memahami Al-Qur'an sesuai kaidah bahasa Arab.</p>

      <h3>Peta Konsep Bab</h3>
      <ul>
        <li>Definisi dan kedudukan Al-Qur'an</li>
        <li>Kehujjahan Al-Qur'an yang qath'i</li>
        <li>Metode memahami ayat-ayat hukum</li>
        <li>Jenis-jenis ayat: muhkam, mutasyabih, 'amm, khash</li>
      </ul>
    `
  },
  {
    id: 4,
    judul: "Bab 4: As-Sunnah sebagai Sumber Hukum",
    html: `
      <h2>Bab 4: As-Sunnah sebagai Sumber Hukum</h2>
      <p>As-Sunnah adalah segala sesuatu yang disandarkan kepada Nabi Muhammad SAW berupa perkataan, perbuatan, atau ketetapan. As-Sunnah merupakan sumber hukum kedua setelah Al-Qur'an dalam Madzhab Syafi'i.</p>

      <h3>Pembahasan Inti</h3>
      <p>As-Sunnah berfungsi sebagai bayan (penjelas) terhadap Al-Qur'an, baik sebagai penguat, penjelas yang mubham, pengkhusus yang 'amm, atau penguat yang mutlak. Imam Syafi'i sangat ketat dalam menerima hadits, mensyaratkan hadits tersebut shahih dari segi sanad dan matan. As-Sunnah dibagi menjadi sunnah qauliyah, fi'liyah, dan taqririyah. Dalam penetapan hukum, As-Sunnah yang mutawatir memiliki kekuatan hukum yang setara dengan Al-Qur'an.</p>

      <h3>Dalil / Keterangan Pendukung</h3>
      <p class="arab">وَمَا آتَاكُمُ الرَّسُولُ فَخُذُوهُ وَمَا نَهَاكُمْ عَنْهُ فَانتَهُوا</p>
      <p>Artinya: "Apa yang diberikan Rasul kepadamu maka terimalah, dan apa yang dilarangnya bagimu maka tinggalkanlah." (QS. Al-Hasyr: 7). Ayat ini menjadi dasar kehujjahan As-Sunnah.</p>

      <h3>Peta Konsep Bab</h3>
      <ul>
        <li>Definisi dan macam-macam As-Sunnah</li>
        <li>Fungsi As-Sunnah terhadap Al-Qur'an</li>
        <li>Syarat penerimaan hadits: shahih sanad dan matan</li>
        <li>Pembagian hadits: mutawatir, ahad, masyhur</li>
      </ul>
    `
  },
  {
    id: 5,
    judul: "Bab 5: Ijma'",
    html: `
      <h2>Bab 5: Ijma'</h2>
      <p>Ijma' adalah kesepakatan seluruh mujtahid dari umat Islam pada suatu masa setelah wafatnya Rasulullah SAW terhadap suatu hukum syar'i. Ijma' merupakan sumber hukum ketiga dalam Madzhab Syafi'i.</p>

      <h3>Pembahasan Inti</h3>
      <p>Imam Syafi'i menerima ijma' sebagai hujjah yang qath'i. Syarat terjadinya ijma' adalah kesepakatan seluruh mujtahid tanpa ada yang menyelisihi, pada suatu masa tertentu, dalam masalah hukum syar'i. Ijma' dibagi menjadi ijma' sharih (tegas) dan ijma' sukuti (diam). Imam Syafi'i lebih mengutamakan ijma' sharih dan berhati-hati dalam menetapkan ijma' sukuti. Hukum yang telah ditetapkan melalui ijma' tidak boleh dinasakh (dibatalkan) dan wajib diikuti.</p>

      <h3>Dalil / Keterangan Pendukung</h3>
      <p class="arab">وَمَن يُشَاقِقِ الرَّسُولَ مِن بَعْدِ مَا تَبَيَّنَ لَهُ الْهُدَىٰ وَيَتَّبِعْ غَيْرَ سَبِيلِ الْمُؤْمِنِينَ نُوَلِّهِ مَا تَوَلَّىٰ</p>
      <p>Artinya: "Barangsiapa menentang Rasul setelah jelas kebenaran baginya dan mengikuti jalan selain jalan orang-orang beriman, Kami biarkan ia dalam kesesatannya." (QS. An-Nisa: 115). Ayat ini menjadi landasan kehujjahan ijma'.</p>

      <h3>Peta Konsep Bab</h3>
      <ul>
        <li>Definisi dan syarat-syarat ijma'</li>
        <li>Kehujjahan ijma' yang qath'i</li>
        <li>Macam-macam ijma': sharih dan sukuti</li>
        <li>Ijma' tidak bisa dinasakh</li>
      </ul>
    `
  },
  {
    id: 6,
    judul: "Bab 6: Qiyas",
    html: `
      <h2>Bab 6: Qiyas</h2>
      <p>Qiyas adalah menyamakan hukum suatu perkara yang tidak ada nashnya dengan perkara lain yang ada nashnya karena adanya kesamaan 'illat (sebab hukum). Qiyas merupakan sumber hukum keempat dalam Madzhab Syafi'i.</p>

      <h3>Pembahasan Inti</h3>
      <p>Imam Syafi'i adalah ulama yang paling banyak menggunakan qiyas dalam penetapan hukum. Rukun qiyas ada empat: ashl (pokok), far' (cabang), hukum ashl, dan 'illat. Qiyas hanya berlaku pada hukum-hukum yang bersifat ma'qul al-ma'na (dapat dipahami alasannya), bukan pada hukum ta'abbudi. Metode menemukan 'illat meliputi nash, ijma', sabr wa taqsim, dan munasabah. Kehujjahan qiyas bersifat zhanni, sehingga boleh berbeda pendapat dalam qiyas selama memenuhi syarat-syaratnya.</p>

      <h3>Dalil / Keterangan Pendukung</h3>
      <p class="arab">فَاعْتَبِرُوا يَا أُولِي الْأَبْصَارِ</p>
      <p>Artinya: "Maka ambillah pelajaran (i'tibar) wahai orang-orang yang mempunyai pandangan." (QS. Al-Hasyr: 2). Kata "i'tibar" dalam ayat ini dipahami sebagai landasan qiyas.</p>

      <h3>Peta Konsep Bab</h3>
      <ul>
        <li>Definisi dan rukun qiyas</li>
        <li>Syarat-syarat sahnya qiyas</li>
        <li>Metode menemukan 'illat hukum</li>
        <li>Macam-macam qiyas: jali dan khafi</li>
      </ul>
    `
  },
  {
    id: 7,
    judul: "Bab 7: Istishab dan Maslahah dalam Madzhab Syafi'i",
    html: `
      <h2>Bab 7: Istishab dan Maslahah dalam Madzhab Syafi'i</h2>
      <p>Istishab adalah menetapkan hukum sesuatu sesuai dengan keadaan sebelumnya selama tidak ada dalil yang mengubahnya. Maslahah mursalah adalah kemaslahatan yang tidak ada dalil khusus yang mendukung atau menolaknya.</p>

      <h3>Pembahasan Inti</h3>
      <p>Imam Syafi'i menerima istishab sebagai dalil hukum, terutama dalam hal kebolehan asal (ibahah ashliyah) dan kepastian tidak hilang dengan keraguan. Adapun maslahah mursalah, Imam Syafi'i tidak menerimanya sebagai dalil yang berdiri sendiri, melainkan harus dikembalikan kepada nash, ijma', atau qiyas. Dalam pandangan Syafi'iyah, setiap kemaslahatan yang benar pasti memiliki sandaran dari dalil syariat, baik secara langsung maupun tidak langsung melalui qiyas atau maqashid syariah.</p>

      <h3>Dalil / Keterangan Pendukung</h3>
      <p class="arab">الْيَقِينُ لَا يُزَالُ بِالشَّكِّ</p>
      <p>Artinya: "Keyakinan tidak bisa dihilangkan dengan keraguan." Kaidah ini menjadi dasar istishab dalam menetapkan hukum.</p>

      <h3>Peta Konsep Bab</h3>
      <ul>
        <li>Definisi dan macam-macam istishab</li>
        <li>Kehujjahan istishab dalam Madzhab Syafi'i</li>
        <li>Pengertian maslahah mursalah</li>
        <li>Sikap Imam Syafi'i terhadap maslahah mursalah</li>
      </ul>
    `
  },
  {
    id: 8,
    judul: "Bab 8: Kaidah Kebahasaan (Lafaz 'Amm–Khash, Mutlaq–Muqayyad)",
    html: `
      <h2>Bab 8: Kaidah Kebahasaan (Lafaz 'Amm–Khash, Mutlaq–Muqayyad)</h2>
      <p>Kaidah kebahasaan adalah aturan-aturan dalam memahami lafaz-lafaz dalam nash Al-Qur'an dan As-Sunnah. Pemahaman yang benar terhadap lafaz sangat penting dalam istinbath hukum.</p>

      <h3>Pembahasan Inti</h3>
      <p>Lafaz 'amm adalah lafaz yang mencakup semua yang dapat dicakupnya tanpa batasan, sedangkan khash adalah lafaz yang menunjukkan makna tertentu yang terbatas. Lafaz mutlaq adalah lafaz yang menunjukkan hakikat tanpa batasan tertentu, sedangkan muqayyad adalah lafaz yang dibatasi dengan sifat tertentu. Dalam Madzhab Syafi'i, lafaz 'amm tetap berlaku umum kecuali ada dalil yang mengkhususkannya (takhshish). Begitu pula mutlaq tetap pada kemutlakannya kecuali ada dalil yang membatasinya (taqyid). Imam Syafi'i sangat teliti dalam menganalisis lafaz-lafaz nash untuk menghindari kesalahan dalam penetapan hukum.</p>

      <h3>Dalil / Keterangan Pendukung</h3>
      <p class="arab">وَالسَّارِقُ وَالسَّارِقَةُ فَاقْطَعُوا أَيْدِيَهُمَا</p>
      <p>Artinya: "Laki-laki yang mencuri dan perempuan yang mencuri, potonglah tangan keduanya." (QS. Al-Maidah: 38). Lafaz "as-sariq" dan "as-sariqah" adalah contoh lafaz 'amm yang mencakup semua pencuri.</p>

      <h3>Peta Konsep Bab</h3>
      <ul>
        <li>Pembagian lafaz: 'amm, khash, mutlaq, muqayyad</li>
        <li>Takhshish (pengkhususan lafaz 'amm)</li>
        <li>Taqyid (pembatasan lafaz mutlaq)</li>
        <li>Aplikasi kaidah dalam istinbath hukum</li>
      </ul>
    `
  },
  {
    id: 9,
    judul: "Bab 9: Ta'arudh Al-Adillah dan Tarjih",
    html: `
      <h2>Bab 9: Ta'arudh Al-Adillah dan Tarjih</h2>
      <p>Ta'arudh al-adillah adalah pertentangan yang tampak antara dua dalil atau lebih. Tarjih adalah upaya mencari dalil yang lebih kuat (rajih) di antara dalil-dalil yang bertentangan.</p>

      <h3>Pembahasan Inti</h3>
      <p>Dalam Madzhab Syafi'i, ketika terjadi ta'arudh al-adillah, seorang mujtahid harus melakukan langkah-langkah: pertama, mengusahakan al-jam'u (kompromi) antara kedua dalil jika memungkinkan; kedua, jika tidak bisa dikompromikan maka dilakukan tarjih dengan mencari dalil yang lebih kuat dari berbagai segi seperti sanad, matan, atau konteks; ketiga, jika tidak ada yang lebih kuat maka mencari nasikh dan mansukh; keempat, jika masih belum jelas maka dilakukan tawaqquf (menunda penetapan hukum). Metode tarjih sangat penting dalam menyelesaikan perbedaan pendapat dalam fiqih.</p>

      <h3>Dalil / Keterangan Pendukung</h3>
      <p class="arab">إِذَا تَعَارَضَ دَلِيلَانِ فَالْجَمْعُ بَيْنَهُمَا أَوْلَى مِنَ الطَّرْحِ</p>
      <p>Artinya: "Apabila dua dalil bertentangan, maka mengkompromikan keduanya lebih utama daripada meninggalkan salah satunya." Kaidah ini menjadi pedoman dalam menyelesaikan ta'arudh.</p>

      <h3>Peta Konsep Bab</h3>
      <ul>
        <li>Pengertian ta'arudh al-adillah</li>
        <li>Langkah-langkah menyelesaikan ta'arudh: jam'u, tarjih, nasakh, tawaqquf</li>
        <li>Metode-metode tarjih</li>
        <li>Contoh kasus ta'arudh dan penyelesaiannya</li>
      </ul>
    `
  },
  {
    id: 10,
    judul: "Bab 10: Ijtihad dan Taqlid menurut Madzhab Syafi'i",
    html: `
      <h2>Bab 10: Ijtihad dan Taqlid menurut Madzhab Syafi'i</h2>
      <p>Ijtihad adalah usaha sungguh-sungguh seorang mujtahid dalam menggali hukum syar'i dari dalil-dalilnya yang terperinci. Taqlid adalah mengikuti pendapat mujtahid tanpa mengetahui dalilnya.</p>

      <h3>Pembahasan Inti</h3>
      <p>Dalam Madzhab Syafi'i, ijtihad adalah kewajiban kifayah bagi umat Islam yang memiliki kompetensi. Syarat-syarat mujtahid meliputi penguasaan bahasa Arab, mengetahui ayat-ayat dan hadits-hadits hukum, mengetahui nasikh-mansukh, ijma', qiyas, dan maqashid syariah. Imam Syafi'i membagi mujtahid menjadi beberapa tingkatan. Adapun taqlid diperbolehkan bagi orang awam yang tidak memiliki kemampuan berijtihad, namun taqlid buta tanpa dasar tidak dianjurkan. Seorang muqallid hendaknya mengikuti mujtahid yang terpercaya dan memahami dasar-dasar hukum yang diikutinya.</p>

      <h3>Dalil / Keterangan Pendukung</h3>
      <p class="arab">فَاسْأَلُوا أَهْلَ الذِّكْرِ إِن كُنتُمْ لَا تَعْلَمُونَ</p>
      <p>Artinya: "Bertanyalah kepada ahli ilmu jika kalian tidak mengetahui." (QS. An-Nahl: 43). Ayat ini menjadi dasar kebolehan taqlid bagi orang awam.</p>

      <h3>Peta Konsep Bab</h3>
      <ul>
        <li>Definisi dan hukum ijtihad</li>
        <li>Syarat-syarat mujtahid</li>
        <li>Tingkatan mujtahid dalam Madzhab Syafi'i</li>
        <li>Pengertian taqlid dan ketentuannya</li>
      </ul>
    `
  }
];

// ========================================
// CSS STYLES (dari mtr.html - sama persis)
// ========================================
const materiStyles = `
  h2 {
    color: #2c5f2d;
    border-left: 5px solid #2c5f2d;
    padding-left: 15px;
    margin-top: 0;
    margin-bottom: 20px;
  }
  
  h3 {
    color: #4a7c59;
    margin-top: 20px;
    margin-bottom: 15px;
  }
  
  p {
    text-align: justify;
    margin-bottom: 15px;
    line-height: 1.8;
  }
  
  .arab {
    font-size: 1.3em;
    text-align: right;
    direction: rtl;
    background: #f9f9f9;
    padding: 15px;
    border-right: 4px solid #2c5f2d;
    margin: 15px 0;
    font-family: 'Traditional Arabic', 'Arabic Typesetting', serif;
  }
  
  ul {
    background: #f0f7f0;
    padding: 20px 40px;
    border-radius: 5px;
    margin: 15px 0;
  }
  
  li {
    margin: 8px 0;
    line-height: 1.6;
  }

`;

// ========================================
// MATERI FUNCTIONALITY
// ========================================
// Fungsi untuk navigasi ke materi detail
function goToMateri(materiNumber) {
  const userRole = localStorage.getItem('userRole') || 'murid';
  localStorage.setItem('currentMateri', materiNumber);
  window.location.href = `materi-detail.html?materi=${materiNumber}`;
}

// Fungsi untuk navigasi materi (prev/next)
function navigateMateri(direction) {
  let currentMateri = parseInt(localStorage.getItem('currentMateri')) || 1;
  
  if (direction === 'prev' && currentMateri > 1) {
    currentMateri--;
  } else if (direction === 'next' && currentMateri < 10) {
    currentMateri++;
  }
  
  localStorage.setItem('currentMateri', currentMateri);
  window.location.href = `materi-detail.html?materi=${currentMateri}`;
}

// Fungsi untuk load materi detail
// Fungsi untuk load materi detail (UNIVERSAL - Murid & Guru)
function loadMateriDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  let materiNumber = parseInt(urlParams.get('materi')) || parseInt(localStorage.getItem('currentMateri')) || 1;
  const userRole = localStorage.getItem('userRole') || 'murid';
  
  // Validasi nomor materi
  if (materiNumber < 1 || materiNumber > 10) {
    materiNumber = 1;
  }
  
  // Cari data materi berdasarkan id
  const materi = materiData.find(m => m.id === materiNumber);
  
  if (!materi) {
    console.error('Materi tidak ditemukan');
    return;
  }
  
  // Update localStorage
  localStorage.setItem('currentMateri', materiNumber);
  
  // Update judul halaman
  const materiTitle = document.getElementById('materi-title');
  if (materiTitle) {
    materiTitle.textContent = materi.judul;
  }
  
  // ========================================
  // UPDATE VIDEO PLAYER (DISESUAIKAN PER ROLE)
  // ========================================
  const videoPlaceholder = document.querySelector('.video-placeholder');
  if (videoPlaceholder) {
    const video = videoData.find(v => v.id === materiNumber);
    
    if (video) {
      if (userRole === 'guru') {
        // TAMPILAN GURU - dengan button edit
        videoPlaceholder.innerHTML = `
          <div style="position: relative;">
            <video width="100%" height="auto" controls style="border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); display: block;">
              <source src="${video.videoUrl}" type="video/mp4">
              Peramban Anda tidak mendukung elemen video HTML5.
            </video>
            <button class="btn btn-primary" style="margin-top: 10px; width: auto; padding: 10px 20px;" onclick="editVideo(${materiNumber})">
              ✎ Ganti Video
            </button>
          </div>
        `;
      } else {
        // TAMPILAN MURID - video saja
        videoPlaceholder.innerHTML = `
          <video width="100%" height="auto" controls style="border-radius: 8px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); display: block;">
            <source src="${video.videoUrl}" type="video/mp4">
            Peramban Anda tidak mendukung elemen video HTML5.
          </video>
        `;
      }
    } else {
      // Belum ada video
      if (userRole === 'guru') {
        videoPlaceholder.innerHTML = `
          <div style="text-align: center; padding: 20px; background: #f0f0f0; border-radius: 8px;">
            <p style="color: #999; margin: 0 0 10px 0;">Belum ada video untuk materi ini</p>
            <button class="btn btn-primary" style="width: auto; padding: 10px 20px;" onclick="uploadVideo(${materiNumber})">
              + Upload Video
            </button>
          </div>
        `;
      } else {
        videoPlaceholder.innerHTML = `
          <p style="color: #999; text-align: center; padding: 20px;">Video belum tersedia untuk materi ini</p>
        `;
      }
    }
  }
  
  // Update konten materi
  const materiContent = document.getElementById('materi-content');
  if (materiContent) {
    materiContent.innerHTML = materi.html;
    
    // Terapkan styles
    const style = document.createElement('style');
    style.textContent = materiStyles;
    materiContent.appendChild(style);
    
    // TAMBAH BUTTON EDIT UNTUK GURU
    if (userRole === 'guru') {
      const editBtn = document.createElement('button');
      editBtn.className = 'btn btn-secondary';
      editBtn.style.marginTop = '15px';
      editBtn.style.width = 'auto';
      editBtn.style.padding = '10px 20px';
      editBtn.textContent = '✎ Edit Materi Ini';
      editBtn.onclick = () => editMateri(materiNumber);
      materiContent.appendChild(editBtn);
    }
  }
  
  // ========================================
  // TAMPILKAN Q&A SECTION SESUAI ROLE
  // ========================================
  if (userRole === 'guru') {
    displayStudentQuestions(materiNumber);
  }
  
  // Update tombol navigasi
  const prevBtn = document.querySelector('.btn-prev');
  const nextBtn = document.querySelector('.btn-next');
  
  if (prevBtn) {
    prevBtn.style.display = materiNumber === 1 ? 'none' : 'inline-block';
  }
  if (nextBtn) {
    nextBtn.style.display = materiNumber === 10 ? 'none' : 'inline-block';
  }
}

// Fungsi untuk submit pertanyaan (UNIVERSAL)
function submitQuestion() {
  const questionInput = document.getElementById('question-input');
  
  if (!questionInput) {
    console.error('Question input element tidak ditemukan');
    return;
  }
  
  if (questionInput.value.trim() === '') {
    alert('Mohon isi pertanyaan terlebih dahulu.');
    return;
  }
  
  const userRole = localStorage.getItem('userRole') || 'murid';
  
  // Hanya murid yang bisa submit pertanyaan
  if (userRole === 'guru') {
    alert('Hanya murid yang bisa mengajukan pertanyaan.');
    return;
  }
  
  const pertanyaan = questionInput.value.trim();
  const currentMateri = localStorage.getItem('currentMateri') || '1';
  const userName = localStorage.getItem('userName') || 'Anonymous';
  const userEmail = localStorage.getItem('userEmail') || '';
  
  // Simpan pertanyaan ke localStorage
  let questions = JSON.parse(localStorage.getItem('materiQuestions')) || {};
  
  if (!questions[userEmail]) {
    questions[userEmail] = [];
  }
  
  // Tambah pertanyaan baru
  questions[userEmail].push({
    materi: currentMateri,
    pertanyaan: pertanyaan,
    tanggal: new Date().toLocaleString('id-ID'),
    status: 'pending',
    jawaban: null,
    dijawabPada: null
  });
  
  localStorage.setItem('materiQuestions', JSON.stringify(questions));
  
  // Reset form dan tampilkan notifikasi
  questionInput.value = '';
  alert('Pertanyaan Anda telah dikirim! Guru akan menjawab secepatnya.');
}

// ========================================
// SOAL/QUIZ FUNCTIONALITY
// ========================================

// Data soal (25 soal)
const soalData = [
    {
        no: 1,
        pertanyaan: "Ushul Fiqih secara terminologi adalah ilmu yang membahas tentang...",
        jawaban: "B",
        pilihan: {
            a: "Hukum-hukum fiqih secara detail",
            b: "Kaidah-kaidah untuk menggali hukum syariat dari dalil-dalilnya",
            c: "Perbandingan pendapat para ulama madzhab",
            d: "Sejarah perkembangan hukum Islam",
            e: "Cabang-cabang ilmu agama Islam"
        }
    },
    {
        no: 2,
        pertanyaan: "Imam yang dikenal sebagai pelopor kodifikasi ilmu Ushul Fiqih melalui kitab ar-Risalah adalah...",
        jawaban: "C",
        pilihan: {
            a: "Imam Abu Hanifah",
            b: "Imam Malik",
            c: "Imam Syafi'i",
            d: "Imam Ahmad bin Hanbal",
            e: "Imam al-Ghazali"
        }
    },
    {
        no: 3,
        pertanyaan: "Hukum syar'i yang menuntut mukallaf untuk melakukan sesuatu secara pasti disebut hukum...",
        jawaban: "A",
        pilihan: {
            a: "Wajib",
            b: "Sunnah",
            c: "Mubah",
            d: "Makruh",
            e: "Haram"
        }
    },
    {
        no: 4,
        pertanyaan: "Hukum yang menetapkan sesuatu sebagai sebab, syarat, atau penghalang bagi hukum lain disebut hukum...",
        jawaban: "D",
        pilihan: {
            a: "Taklifi",
            b: "Ijtihadiyah",
            c: "Qath'iyyah",
            d: "Wadh'i",
            e: "Zhanniyyah"
        }
    },
    {
        no: 5,
        pertanyaan: "Kedudukan Al-Qur'an sebagai sumber hukum dalam Islam adalah...",
        jawaban: "A",
        pilihan: {
            a: "Sumber hukum pertama dan utama",
            b: "Sumber hukum kedua setelah Sunnah",
            c: "Sumber hukum ketiga setelah Ijma'",
            d: "Sumber hukum yang setara dengan Qiyas",
            e: "Sumber hukum pelengkap"
        }
    },
    {
        no: 6,
        pertanyaan: "Dalam Madzhab Syafi'i, As-Sunnah yang memiliki kekuatan hukum setara dengan Al-Qur'an adalah As-Sunnah...",
        jawaban: "B",
        pilihan: {
            a: "Ahad",
            b: "Mutawatir",
            c: "Masyhur",
            d: "Dhaif",
            e: "Mauquf"
        }
    },
    {
        no: 7,
        pertanyaan: "Fungsi As-Sunnah terhadap Al-Qur'an yang menjelaskan ayat-ayat yang masih mubham (samar) disebut fungsi...",
        jawaban: "C",
        pilihan: {
            a: "Ta'kid (penguat)",
            b: "Takhshish (pengkhusus)",
            c: "Bayan (penjelas)",
            d: "Taqyid (pembatas)",
            e: "Nasikh (penghapus)"
        }
    },
    {
        no: 8,
        pertanyaan: "Ijma' adalah kesepakatan seluruh mujtahid dari umat Islam pada suatu masa setelah wafatnya Rasulullah SAW terhadap...",
        jawaban: "D",
        pilihan: {
            a: "Masalah akidah dan tauhid",
            b: "Persoalan sosial kemasyarakatan",
            c: "Urusan politik dan pemerintahan",
            d: "Suatu hukum syar'i",
            e: "Semua persoalan kehidupan"
        }
    },
    {
        no: 9,
        pertanyaan: "Ijma' yang terjadi karena semua mujtahid secara tegas menyatakan pendapatnya disebut ijma'...",
        jawaban: "A",
        pilihan: {
            a: "Sharih",
            b: "Sukuti",
            c: "Qath'i",
            d: "Zhanni",
            e: "Ijabari"
        }
    },
    {
        no: 10,
        pertanyaan: "Dalam Madzhab Syafi'i, kehujjahan ijma' bersifat...",
        jawaban: "B",
        pilihan: {
            a: "Zhanni (dugaan kuat)",
            b: "Qath'i (pasti)",
            c: "Relatif tergantung konteks",
            d: "Lemah dan perlu diperkuat",
            e: "Setara dengan qiyas"
        }
    },
    {
        no: 11,
        pertanyaan: "Qiyas adalah menyamakan hukum suatu perkara yang tidak ada nashnya dengan perkara lain yang ada nashnya karena adanya kesamaan...",
        jawaban: "C",
        pilihan: {
            a: "Waktu dan tempat",
            b: "Pelaku dan objek",
            c: "'Illat (sebab hukum)",
            d: "Bentuk dan nama",
            e: "Dampak dan akibat"
        }
    },
    {
        no: 12,
        pertanyaan: "Jumlah rukun qiyas dalam Ushul Fiqih adalah...",
        jawaban: "D",
        pilihan: {
            a: "Dua rukun",
            b: "Tiga rukun",
            c: "Lima rukun",
            d: "Empat rukun",
            e: "Enam rukun"
        }
    },
    {
        no: 13,
        pertanyaan: "Imam Syafi'i terkenal sebagai ulama yang paling banyak menggunakan metode...",
        jawaban: "A",
        pilihan: {
            a: "Qiyas",
            b: "Istihsan",
            c: "Maslahah Mursalah",
            d: "Sadd adz-Dzari'ah",
            e: "'Urf"
        }
    },
    {
        no: 14,
        pertanyaan: "Istishab adalah menetapkan hukum sesuatu sesuai dengan keadaan sebelumnya selama...",
        jawaban: "B",
        pilihan: {
            a: "Semua ulama sepakat",
            b: "Tidak ada dalil yang mengubahnya",
            c: "Mayoritas umat menerimanya",
            d: "Penguasa memutuskannya",
            e: "Tradisi masyarakat mendukungnya"
        }
    },
    {
        no: 15,
        pertanyaan: "Sikap Imam Syafi'i terhadap maslahah mursalah sebagai dalil yang berdiri sendiri adalah...",
        jawaban: "C",
        pilihan: {
            a: "Menerimanya secara mutlak",
            b: "Menolaknya secara mutlak",
            c: "Tidak menerimanya sebagai dalil yang berdiri sendiri",
            d: "Menjadikannya sebagai dalil utama",
            e: "Menyamakannya dengan ijma'"
        }
    },
    {
        no: 16,
        pertanyaan: "Kaidah yang berbunyi 'Al-yaqinu la yuzalu bi asy-syakk' artinya keyakinan tidak bisa dihilangkan dengan keraguan, merupakan dasar dari...",
        jawaban: "D",
        pilihan: {
            a: "Qiyas",
            b: "Ijma'",
            c: "Maslahah",
            d: "Istishab",
            e: "Tarjih"
        }
    },
    {
        no: 17,
        pertanyaan: "Lafaz yang mencakup semua yang dapat dicakupnya tanpa batasan disebut lafaz...",
        jawaban: "A",
        pilihan: {
            a: "'Amm",
            b: "Khash",
            c: "Mutlaq",
            d: "Muqayyad",
            e: "Musytarak"
        }
    },
    {
        no: 18,
        pertanyaan: "Proses mengkhususkan lafaz 'amm dengan dalil tertentu disebut...",
        jawaban: "B",
        pilihan: {
            a: "Taqyid",
            b: "Takhshish",
            c: "Tabyin",
            d: "Ta'wil",
            e: "Tarjih"
        }
    },
    {
        no: 19,
        pertanyaan: "Lafaz yang menunjukkan hakikat tanpa batasan tertentu disebut lafaz...",
        jawaban: "C",
        pilihan: {
            a: "'Amm",
            b: "Khash",
            c: "Mutlaq",
            d: "Mujmal",
            e: "Nash"
        }
    },
    {
        no: 20,
        pertanyaan: "Langkah pertama yang harus dilakukan dalam menyelesaikan ta'arudh al-adillah menurut Madzhab Syafi'i adalah...",
        jawaban: "D",
        pilihan: {
            a: "Tarjih (mencari dalil yang lebih kuat)",
            b: "Nasakh (mencari dalil yang menghapus)",
            c: "Tawaqquf (menunda penetapan)",
            d: "Al-Jam'u (mengkompromikan kedua dalil)",
            e: "Takhyir (memilih salah satu)"
        }
    },
    {
        no: 21,
        pertanyaan: "Upaya mencari dalil yang lebih kuat (rajih) di antara dalil-dalil yang bertentangan disebut...",
        jawaban: "A",
        pilihan: {
            a: "Tarjih",
            b: "Takhshish",
            c: "Taqyid",
            d: "Tabyin",
            e: "Tanqih"
        }
    },
    {
        no: 22,
        pertanyaan: "Ijtihad adalah usaha sungguh-sungguh seorang mujtahid dalam menggali hukum syar'i dari...",
        jawaban: "B",
        pilihan: {
            a: "Pendapat ulama terdahulu",
            b: "Dalil-dalilnya yang terperinci",
            c: "Tradisi masyarakat setempat",
            d: "Keputusan hakim pengadilan",
            e: "Kebijakan pemerintah"
        }
    },
    {
        no: 23,
        pertanyaan: "Hukum ijtihad bagi umat Islam yang memiliki kompetensi dalam Madzhab Syafi'i adalah...",
        jawaban: "C",
        pilihan: {
            a: "Fardhu 'ain",
            b: "Sunnah muakkadah",
            c: "Fardhu kifayah",
            d: "Mubah",
            e: "Makruh"
        }
    },
    {
        no: 24,
        pertanyaan: "Taqlid adalah mengikuti pendapat mujtahid tanpa mengetahui...",
        jawaban: "D",
        pilihan: {
            a: "Nama mujtahid tersebut",
            b: "Madzhab mujtahid tersebut",
            c: "Masa hidup mujtahid tersebut",
            d: "Dalilnya",
            e: "Kitab rujukannya"
        }
    },
    {
        no: 25,
        pertanyaan: "Dasar kebolehan taqlid bagi orang awam terdapat dalam QS. An-Nahl ayat 43 yang berbunyi 'Fas'alu ahla adz-dzikri in kuntum la ta'lamun' yang artinya...",
        jawaban: "E",
        pilihan: {
            a: "Taatilah Allah dan Rasul-Nya",
            b: "Ambillah pelajaran wahai orang berakal",
            c: "Janganlah kamu mengikuti yang tidak kamu ketahui",
            d: "Sesungguhnya Allah Maha Mengetahui segala sesuatu",
            e: "Bertanyalah kepada ahli ilmu jika kalian tidak mengetahui"
        }
    }
];

// Fungsi untuk load soal
function loadSoal() {
    const soalContainer = document.getElementById('soal-container');
    if (!soalContainer) return;
    
    soalContainer.innerHTML = '';
    
    soalData.forEach(soal => {
        const soalDiv = document.createElement('div');
        soalDiv.className = 'soal-item';
        soalDiv.innerHTML = `
            <h3>Soal ${soal.no}</h3>
            <p>${soal.pertanyaan}</p>
            <div class="option-group">
                <label><input type="radio" name="soal${soal.no}" value="a"> a. ${soal.pilihan.a}</label>
                <label><input type="radio" name="soal${soal.no}" value="b"> b. ${soal.pilihan.b}</label>
                <label><input type="radio" name="soal${soal.no}" value="c"> c. ${soal.pilihan.c}</label>
                <label><input type="radio" name="soal${soal.no}" value="d"> d. ${soal.pilihan.d}</label>
                <label><input type="radio" name="soal${soal.no}" value="e"> e. ${soal.pilihan.e}</label>
            </div>
        `;
        soalContainer.appendChild(soalDiv);
    });
}

// Fungsi untuk cek jawaban dan hitung nilai
function cekJawaban() {
    let benar = 0;
    let salah = 0;
    const userAnswers = {};
    
    soalData.forEach(soal => {
        const selected = document.querySelector(`input[name="soal${soal.no}"]:checked`);
        if (selected) {
            userAnswers[soal.no] = selected.value;
            if (selected.value === soal.jawaban) {
                benar++;
            } else {
                salah++;
            }
        } else {
            userAnswers[soal.no] = '';
            salah++;
        }
    });
    
    const nilai = Math.round((benar / 25) * 100);
    
    // Simpan hasil ke localStorage
    const userEmail = localStorage.getItem('userEmail') || '';
    const userName = localStorage.getItem('userName') || 'Anonymous';
    
    let results = JSON.parse(localStorage.getItem('quizResults')) || {};
    results[userEmail] = {
        name: userName,
        email: userEmail,
        answers: userAnswers,
        score: nilai,
        benar: benar,
        salah: salah
    };
    localStorage.setItem('quizResults', JSON.stringify(results));
    
    // Tampilkan hasil
    tampilkanHasil(nilai, benar, salah);
}

// Fungsi untuk tampilkan hasil
function tampilkanHasil(nilai, benar, salah) {
    let evaluasi = '';
    let resultClass = '';
    
    if (nilai >= 90) {
        evaluasi = 'Luar biasa! Anda menguasai materi dengan sangat baik!';
        resultClass = '';
    } else if (nilai >= 80) {
        evaluasi = 'Bagus! Anda memahami materi dengan baik.';
        resultClass = '';
    } else if (nilai >= 70) {
        evaluasi = 'Cukup baik! Masih ada beberapa hal yang perlu dipelajari lagi.';
        resultClass = '';
    } else if (nilai >= 60) {
        evaluasi = 'Perlu belajar lebih giat lagi. Jangan menyerah!';
        resultClass = 'fail';
    } else {
        evaluasi = 'Anda perlu belajar lebih banyak. Tetap semangat!';
        resultClass = 'fail';
    }
    
    const resultHTML = `
        <div class="result-box ${resultClass}">
            <h2>Nilai Anda: ${nilai}</h2>
            <p>Jawaban Benar: ${benar}</p>
            <p>Jawaban Salah: ${salah}</p>
            <p style="margin-top: 20px; font-size: 18px;"><strong>${evaluasi}</strong></p>
            <button onclick="location.reload()" class="btn btn-primary" style="margin-top: 20px; width: auto; padding: 10px 30px;">Ulangi Quiz</button>
            <button onclick="window.location.href='home.html'" class="btn btn-secondary" style="width: auto; padding: 10px 30px;">Kembali ke Home</button>
        </div>
    `;
    
    document.getElementById('soal-container').innerHTML = resultHTML;
    document.querySelector('.nav-buttons').style.display = 'none';
}

// ========================================
// MASUKAN FUNCTIONALITY
// ========================================

// Fungsi untuk submit masukan
function submitMasukan() {
    const masukan = document.getElementById('masukan-input').value;
    if (masukan.trim() === '') {
        alert('Silakan tulis masukan Anda terlebih dahulu.');
        return;
    }
    
    const userName = localStorage.getItem('userName') || 'Anonymous';
    const userEmail = localStorage.getItem('userEmail') || '';
    
    // Simpan masukan ke localStorage
    let masukanList = JSON.parse(localStorage.getItem('masukanList')) || {};
    if (!masukanList[userEmail]) {
        masukanList[userEmail] = [];
    }
    masukanList[userEmail].push({
        name: userName,
        text: masukan,
        date: new Date().toLocaleString('id-ID')
    });
    localStorage.setItem('masukanList', JSON.stringify(masukanList));
    
    alert('Terima kasih atas masukan Anda!');
    document.getElementById('masukan-input').value = '';
}

// ========================================
// GURU - PENGUNJUNG PAGE
// ========================================

// Fungsi untuk load data pengunjung
function loadPengunjungData() {
    const tableBody = document.getElementById('pengunjung-table-body');
    if (!tableBody) return;
    
    // Ambil semua data dari localStorage
    const materiQuestions = JSON.parse(localStorage.getItem('materiQuestions')) || {};
    const quizResults = JSON.parse(localStorage.getItem('quizResults')) || {};
    const masukanList = JSON.parse(localStorage.getItem('masukanList')) || {};
    
    // Gabungkan semua email unik
    const allEmails = new Set([
        ...Object.keys(materiQuestions),
        ...Object.keys(quizResults),
        ...Object.keys(masukanList)
    ]);
    
    if (allEmails.size === 0) {
        tableBody.innerHTML = '<tr><td colspan="40" style="text-align: center;">Belum ada data pengunjung</td></tr>';
        return;
    }
    
    tableBody.innerHTML = '';
    let no = 1;
    
    allEmails.forEach(email => {
        const userData = quizResults[email] || { name: 'N/A', email: email };
        const questions = materiQuestions[email] || {};
        const answers = quizResults[email]?.answers || {};
        const score = quizResults[email]?.score || 0;
        const masukan = masukanList[email] || [];
        
        const tr = document.createElement('tr');
        
        // Kolom dasar
        let rowHTML = `
            <td>${no++}</td>
            <td>${userData.name}</td>
            <td>${userData.email}</td>
        `;
        
        // Kolom pertanyaan materi (1-10)
        for (let i = 1; i <= 10; i++) {
            const question = questions[`materi${i}`] || '-';
            rowHTML += `
                <td>
                    ${question}<br>
                    <textarea class="tanggapan-textarea" placeholder="Tanggapan guru..." id="tanggapan-materi-${email}-${i}"></textarea>
                    <button class="btn btn-primary" onclick="kirimTanggapan('${email}', 'materi${i}')">Kirim</button>
                </td>
            `;
        }
        
        // Kolom jawaban soal (1-25)
        for (let i = 1; i <= 25; i++) {
            const userAnswer = answers[i] || '-';
            const correctAnswer = soalData[i-1].jawaban;
            const isCorrect = userAnswer === correctAnswer;
            const answerClass = userAnswer === '-' ? '' : (isCorrect ? 'answer-correct' : 'answer-wrong');
            rowHTML += `<td class="${answerClass}">${userAnswer.toUpperCase()}</td>`;
        }
        
        // Kolom nilai
        rowHTML += `<td><strong>${score}</strong></td>`;
        
        // Kolom masukan
        const masukanText = masukan.map(m => `${m.text} (${m.date})`).join('<br>') || '-';
        rowHTML += `
            <td>
                ${masukanText}<br>
                <textarea class="tanggapan-textarea" placeholder="Tanggapan guru..." id="tanggapan-masukan-${email}"></textarea>
                <button class="btn btn-primary" onclick="kirimTanggapanMasukan('${email}')">Kirim</button>
            </td>
        `;
        
        tr.innerHTML = rowHTML;
        tableBody.appendChild(tr);
    });
}

// Fungsi untuk kirim tanggapan materi
function kirimTanggapan(email, materiKey) {
    const tanggapan = document.getElementById(`tanggapan-${email}-${materiKey.replace('materi', '')}`).value;
    if (tanggapan.trim() === '') {
        alert('Silakan tulis tanggapan terlebih dahulu.');
        return;
    }
    
    // Simpan tanggapan (simulasi)
    alert(`Tanggapan untuk ${email} pada ${materiKey} telah dikirim: "${tanggapan}"`);
    document.getElementById(`tanggapan-${email}-${materiKey.replace('materi', '')}`).value = '';
}

// Fungsi untuk kirim tanggapan masukan
function kirimTanggapanMasukan(email) {
    const tanggapan = document.getElementById(`tanggapan-masukan-${email}`).value;
    if (tanggapan.trim() === '') {
        alert('Silakan tulis tanggapan terlebih dahulu.');
        return;
    }
    
    // Simpan tanggapan (simulasi)
    alert(`Tanggapan untuk masukan dari ${email} telah dikirim: "${tanggapan}"`);
    document.getElementById(`tanggapan-masukan-${email}`).value = '';
}

// ========================================
// INITIALIZE ON PAGE LOAD
// ========================================
// ========================================
// FUNGSI KHUSUS GURU - Lihat Pertanyaan Murid
// ========================================
function displayStudentQuestions(materiNumber) {
  const questionBox = document.querySelector('.question-box');
  
  if (!questionBox) return;
  
  // Ambil pertanyaan dari localStorage
  let allQuestions = JSON.parse(localStorage.getItem('materiQuestions')) || {};
  
  // Filter pertanyaan untuk materi ini
  let materiQuestions = [];
  
  for (let email in allQuestions) {
    if (allQuestions[email] && Array.isArray(allQuestions[email])) {
      allQuestions[email].forEach(q => {
        if (q.materi === String(materiNumber)) {
          materiQuestions.push({
            email: email,
            ...q
          });
        }
      });
    }
  }
  
  // Clear existing content
  questionBox.innerHTML = '';
  
  // Tambah title
  const title = document.createElement('h3');
  title.textContent = '📋 Pertanyaan dari Murid (' + materiQuestions.length + ')';
  title.style.marginTop = '0';
  title.style.color = '#2c5f2d';
  questionBox.appendChild(title);
  
  if (materiQuestions.length === 0) {
    const noQuestion = document.createElement('p');
    noQuestion.textContent = 'Belum ada pertanyaan dari murid untuk materi ini.';
    noQuestion.style.color = '#999';
    noQuestion.style.fontStyle = 'italic';
    questionBox.appendChild(noQuestion);
    return;
  }
  
  // Display setiap pertanyaan
  materiQuestions.forEach((q, index) => {
    const questionDiv = document.createElement('div');
    questionDiv.style.cssText = 'background: #f9f9f9; padding: 15px; margin: 15px 0; border-left: 4px solid #2c5f2d; border-radius: 4px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);';
    
    const statusBadge = q.status === 'answered' 
      ? '<span style="background: #27ae60; color: white; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: bold;">✓ DIJAWAB</span>'
      : '<span style="background: #e74c3c; color: white; padding: 3px 10px; border-radius: 20px; font-size: 12px; font-weight: bold;">PENDING</span>';
    
    const answerSection = q.status === 'answered' 
      ? `<div style="background: #e8f5e9; padding: 12px; border-left: 3px solid #27ae60; margin-top: 10px; border-radius: 3px;">
           <p style="margin: 0 0 5px 0; font-weight: bold; color: #27ae60;">Jawaban Anda:</p>
           <p style="margin: 0; line-height: 1.6;">${q.jawaban}</p>
           <p style="margin: 5px 0 0 0; font-size: 12px; color: #999;">Dijawab: ${q.dijawabPada}</p>
         </div>`
      : `<div style="margin-top: 10px;">
           <textarea id="answer-${index}" placeholder="Tulis jawaban Anda..." style="width: 100%; min-height: 80px; padding: 10px; border: 1px solid #ddd; border-radius: 4px; font-family: Arial, sans-serif; font-size: 14px; resize: vertical;"></textarea>
           <button class="btn btn-primary" style="margin-top: 10px; width: auto; padding: 10px 20px;" onclick="answerQuestion(${index}, '${q.email}', '${q.tanggal}')">
             ✓ Kirim Jawaban
           </button>
         </div>`;
    
    questionDiv.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
        <div>
          <strong style="color: #2c5f2d;">📧 ${q.email}</strong>
          <span style="color: #999; font-size: 12px; margin-left: 10px;">📅 ${q.tanggal}</span>
        </div>
        ${statusBadge}
      </div>
      <p style="margin: 10px 0; line-height: 1.6; background: white; padding: 10px; border-radius: 3px; border-left: 3px solid #f0ad4e;">${q.pertanyaan}</p>
      ${answerSection}
    `;
    
    questionBox.appendChild(questionDiv);
  });
}

// Fungsi untuk menjawab pertanyaan (GURU)
function answerQuestion(index, email, tanggal) {
  const answerText = document.getElementById(`answer-${index}`).value;
  
  if (answerText.trim() === '') {
    alert('Mohon isi jawaban terlebih dahulu.');
    return;
  }
  
  let allQuestions = JSON.parse(localStorage.getItem('materiQuestions')) || {};
  
  if (allQuestions[email]) {
    // Cari pertanyaan yang sesuai
    const question = allQuestions[email].find(q => q.tanggal === tanggal);
    
    if (question) {
      question.jawaban = answerText;
      question.status = 'answered';
      question.dijawabPada = new Date().toLocaleString('id-ID');
      
      localStorage.setItem('materiQuestions', JSON.stringify(allQuestions));
      alert('Jawaban Anda telah dikirim ke murid!');
      
      // Refresh display
      const currentMateri = parseInt(localStorage.getItem('currentMateri')) || 1;
      displayStudentQuestions(currentMateri);
    }
  }
}

// Fungsi untuk edit video (GURU)
function editVideo(materiNumber) {
  const newUrl = prompt('Masukkan URL atau path video baru:\n(Contoh: ../assets/images/bab1.mp4)');
  
  if (newUrl !== null && newUrl.trim() !== '') {
    let video = videoData.find(v => v.id === materiNumber);
    
    if (video) {
      video.videoUrl = newUrl.trim();
    } else {
      videoData.push({
        id: materiNumber,
        videoUrl: newUrl.trim()
      });
    }
    
    alert('Video berhasil diperbarui!');
    location.reload();
  }
}

function uploadVideo(materiNumber) {
  const fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'video/*';
  
  fileInput.onchange = function(e) {
    const file = e.target.files[0];
    
    if (file) {
      if (file.size > 50 * 1024 * 1024) {
        alert('Ukuran file terlalu besar. Maksimal 50MB.');
        return;
      }
      
      alert('File: ' + file.name + '\n\nCatatan: Upload video full akan diimplementasikan di backend.\nUntuk sekarang, letakkan file di folder assets/images dan update path secara manual.');
    }
  };
  
  fileInput.click();
}

function editMateri(materiNumber) {
  const materi = materiData.find(m => m.id === materiNumber);
  
  if (!materi) {
    alert('Materi tidak ditemukan.');
    return;
  }
  
  alert('Fitur edit materi lengkap akan diimplementasikan lebih lanjut.\n\nJudul: ' + materi.judul + '\n\nAnda bisa redirect ke edit-materi.html untuk mengedit konten.');
}
document.addEventListener('DOMContentLoaded', function() {
    displayUserName();
    
    // Load sesuai halaman
    if (window.location.pathname.includes('materi-detail.html')) {
        loadMateriDetail();
    }
    
    if (window.location.pathname.includes('soal.html')) {
        loadSoal();
    }
    
    if (window.location.pathname.includes('pengunjung.html')) {
        loadPengunjungData();
    }
});