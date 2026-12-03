// Odyssey: Utsmani dari sultan ke sultan (prototipe, draf untuk ditinjau editor)
(function(){
const W = t => "https://en.wikipedia.org/wiki/" + t;
const Q = t => "https://en.wikipedia.org/wiki/Special:Search?search=" + encodeURIComponent(t);
const K = 365.2425/354.367, h = y => Math.max(1,Math.floor((y-621.57)*K));
const hj = (a,b) => b&&b!==a ? "≈ "+h(a)+"–"+h(b)+" H" : "≈ "+h(a)+" H";
// s(): no, id, nama, mulai, akhir, naik takhta, akhir pemerintahan, tipe akhir, ibu kota, tempat, lat, lon, kicker, judul, ringkasan, apa, mengapa, sumber, renungkan
const L=[];
function s(o){
  const st={ id:o.id, year:o.y1, hijri:hj(o.y1,o.y2), date:(o.y2&&o.y2!==o.y1?o.y1+"–"+o.y2:o.y1)+" M · "+hj(o.y1,o.y2)+(o.dnote?" · "+o.dnote:""),
    kicker:o.kicker, title:o.title, place:o.place, lat:o.lat, lon:o.lon, people:o.people||[o.name],
    summary:o.sum, what:o.what, why:o.why, sources:o.src,
    sultan:{ n:o.n, name:o.name, y1:o.y1, y2:o.y2||o.y1, ascend:o.asc, end:o.end, endType:o.et, capital:o.cap } };
  L.push(st); if(o.ask) window.EXTRAS.ask[o.id]=o.ask; if(o.note) window.EXTRAS.note[o.id]=o.note;
}
s({n:1,id:"osman-1",name:"Osman I",y1:1299,y2:1324,asc:"Putra Ertuğrul; memimpin suku Turki kecil di perbatasan Bizantium",end:"Wafat; Bursa jatuh tak lama setelahnya",et:"wafat",cap:"Söğüt",
 place:"Söğüt, Anatolia barat laut",lat:40.02,lon:30.18,kicker:"Pendiri",title:"Osman I: beylik kecil di perbatasan",
 sum:"Osman, pemimpin salah satu dari banyak beylik Turki di Anatolia, memperluas wilayahnya ke arah tanah Bizantium. Dari namanya lahir sebutan Utsmani (Osmanlı).",
 what:"Tahun 1299 adalah tanggal tradisional berdirinya kesultanan; sumber-sumber sezaman sangat sedikit. Osman mengalahkan pasukan Bizantium di Bapheus sekitar 1302 dan mengepung Bursa. Kisah mimpi Osman tentang pohon besar yang menaungi dunia ditulis jauh kemudian sebagai legitimasi dinasti.",
 why:"Beylik Utsmani awalnya hanya satu dari belasan beylik Turki. Letaknya di perbatasan Bizantium memberinya peluang ekspansi dan menarik para pejuang ghazi.",
 src:[["Wikipedia · Osman I",W("Osman_I")]],ask:"Mengapa sebuah beylik kecil di perbatasan bisa tumbuh lebih cepat daripada beylik-beylik yang lebih besar?",
 note:"Data Cliopatria baru mencatat wilayah Utsmani mulai 1305, dan luasnya pada masa awal sangat kecil."});
s({n:2,id:"orhan",name:"Orhan",y1:1324,y2:1362,asc:"Putra Osman I",end:"Wafat",et:"wafat",cap:"Bursa (sejak 1326)",
 place:"Bursa",lat:40.19,lon:29.06,kicker:"Kota & lembaga",title:"Orhan: Bursa, madrasah pertama, dan pijakan di Eropa",
 sum:"Orhan merebut Bursa dan menjadikannya ibu kota, lalu Nicaea (İznik) dan Nicomedia (İzmit). Pada 1354 pasukannya menyeberang ke Gallipoli, pijakan pertama Utsmani di Eropa.",
 what:"Orhan mendirikan madrasah Utsmani pertama di İznik pada 1331, mencetak koin, dan membangun lembaga-lembaga negara. Gempa besar 1354 meruntuhkan tembok Gallipoli, dan pasukan Utsmani menetap di sana.",
 why:"Di bawah Orhan, beylik berubah menjadi negara dengan ibu kota, ulama, dan uang sendiri, serta mulai menjejakkan kaki di Balkan.",
 src:[["Wikipedia · Orhan",W("Orhan")]],ask:"Mengapa mendirikan madrasah dianggap sama pentingnya dengan merebut kota?"});
s({n:3,id:"murad-1",name:"Murad I",y1:1362,y2:1389,asc:"Putra Orhan",end:"Terbunuh di medan Pertempuran Kosovo",et:"dibunuh",cap:"Edirne (± 1369)",
 place:"Kosovo Polje",lat:42.68,lon:21.13,kicker:"Penaklukan",title:"Murad I: Edirne, Yeniçeri, dan Kosovo",
 sum:"Murad I merebut Adrianopel (Edirne) dan memindahkan pusat kekuasaan ke Eropa. Ia membentuk pasukan infanteri Yeniçeri (Janissary) dan wafat di medan Kosovo.",
 what:"Yeniçeri direkrut dari tawanan perang dan kemudian lewat sistem devşirme, yaitu pengambilan anak-anak Kristen Balkan untuk dididik sebagai prajurit dan pegawai negara. Pada Pertempuran Kosovo 1389 pasukan Serbia dikalahkan, tetapi Murad dibunuh oleh seorang bangsawan Serbia.",
 why:"Sejak Murad I, Utsmani menjadi kekuatan Balkan. Yeniçeri menjadi tulang punggung militer, dan berabad-abad kemudian, kekuatan politik yang bisa menggulingkan sultan.",
 src:[["Wikipedia · Murad I",W("Murad_I")],["Wikipedia · Janissary",W("Janissary")]],ask:"Bagaimana sebuah lembaga yang lahir untuk melindungi negara bisa berubah menjadi ancaman bagi negara itu sendiri?"});
s({n:4,id:"bayezid-1",name:"Bayezid I",y1:1389,y2:1402,asc:"Putra Murad I; saudaranya Yakub dieksekusi di medan Kosovo",end:"Kalah dan ditawan Timur Lenk di Ankara; wafat dalam tawanan 1403",et:"ditawan",cap:"Bursa / Edirne",
 place:"Ankara",lat:39.93,lon:32.86,kicker:"Kekalahan",title:"Bayezid I \"Si Kilat\": dari Nikopolis ke Ankara",
 sum:"Bayezid bergerak secepat kilat menyatukan beylik-beylik Anatolia dan mengalahkan tentara Salib di Nikopolis (1396). Namun pada 1402 ia dikalahkan dan ditawan Timur Lenk di Ankara.",
 what:"Eksekusi Yakub saat Bayezid naik takhta sering disebut sebagai awal praktik pembunuhan saudara demi menjaga takhta. Bayezid juga lama mengepung Konstantinopel. Kekalahan di Ankara membuat beylik-beylik Anatolia kembali merdeka, dan Bayezid wafat dalam tawanan setahun kemudian.",
 why:"Ankara 1402 hampir mengakhiri Utsmani. Kerajaan baru ini terpecah di antara putra-putra Bayezid.",
 src:[["Wikipedia · Bayezid I",W("Bayezid_I")],["Wikipedia · Battle of Ankara",W("Battle_of_Ankara")]],ask:"Apa pelajaran dari ekspansi yang terlalu cepat seperti yang dilakukan Bayezid?"});
s({n:null,id:"fetret",name:"Masa Fetret",y1:1402,y2:1413,asc:"Takhta kosong; empat putra Bayezid saling berebut",end:"Mehmed Çelebi menang dan menyatukan kembali negara",et:"perang saudara",cap:"Bursa / Edirne terbagi",
 place:"Bursa",lat:40.18,lon:29.07,kicker:"Perang saudara",title:"Masa Fetret: sebelas tahun tanpa sultan",people:["Süleyman Çelebi","İsa Çelebi","Musa Çelebi","Mehmed Çelebi"],
 sum:"Setelah Ankara, putra-putra Bayezid berperang memperebutkan warisan ayah mereka. Masa ini dikenal sebagai Fetret Devri, masa kekosongan.",
 what:"Süleyman menguasai wilayah Eropa, İsa dan Mehmed bersaing di Anatolia, lalu Musa menyingkirkan Süleyman. Akhirnya Mehmed Çelebi mengalahkan Musa pada 1413 dan menjadi satu-satunya penguasa.",
 why:"Perang saudara ini menjelaskan mengapa para sultan kemudian begitu takut pada persaingan antarsaudara, dan mengapa praktik pembunuhan saudara dilegalkan.",
 src:[["Wikipedia · Ottoman Interregnum",W("Ottoman_Interregnum")]],ask:"Mengapa perebutan kekuasaan di antara saudara bisa lebih merusak daripada musuh dari luar?"});
s({n:5,id:"mehmed-1",name:"Mehmed I",y1:1413,y2:1421,asc:"Putra Bayezid I; pemenang perang saudara",end:"Wafat",et:"wafat",cap:"Edirne",
 place:"Edirne",lat:41.68,lon:26.56,kicker:"Pemulihan",title:"Mehmed I: menyatukan kembali yang tercerai",
 sum:"Mehmed I memulihkan kesatuan negara dan merebut kembali sebagian wilayah Anatolia yang lepas setelah Ankara.",
 what:"Ia menghadapi pemberontakan Syekh Bedreddin pada 1416, sebuah gerakan yang memadukan ajaran sufi dan tuntutan sosial, serta penantang yang mengaku sebagai saudaranya, \"Mustafa Palsu\". Ia dikenal sebagai pembangun Masjid Hijau (Yeşil Cami) di Bursa.",
 why:"Pemulihan di bawah Mehmed I membuktikan kekuatan lembaga Utsmani: negara bisa bangkit kembali setelah kekalahan besar.",
 src:[["Wikipedia · Mehmed I",W("Mehmed_I")]],ask:"Apa yang membuat sebuah negara mampu pulih setelah hampir runtuh?"});
s({n:6,id:"murad-2",name:"Murad II",y1:1421,y2:1451,asc:"Putra Mehmed I",end:"Wafat (sempat turun takhta 1444–1446)",et:"wafat",cap:"Edirne",
 place:"Varna",lat:43.21,lon:27.92,kicker:"Pertempuran",title:"Murad II: Varna dan sultan yang ingin pensiun",
 sum:"Murad II turun takhta pada 1444 untuk putranya yang berusia 12 tahun, Mehmed. Ketika tentara Salib menyerang, ia dipanggil kembali dan memenangkan Pertempuran Varna.",
 what:"Murad dikenal saleh dan gemar ilmu. Setelah kemenangan Varna ia kembali menyepi, tetapi naik takhta lagi pada 1446 di tengah ketegangan istana, dan memerintah hingga wafat. Ia juga menang di Kosovo kedua (1448).",
 why:"Varna mengakhiri upaya besar terakhir Eropa untuk mengusir Utsmani dari Balkan, dan membuka jalan bagi penaklukan Konstantinopel.",
 src:[["Wikipedia · Murad II",W("Murad_II")],["Wikipedia · Battle of Varna",W("Battle_of_Varna")]],ask:"Apa yang membuat seorang penguasa rela meninggalkan takhtanya?"});
s({n:7,id:"mehmed-2",name:"Mehmed II al-Fatih",y1:1451,y2:1481,asc:"Putra Murad II (sempat bertakhta 1444–1446)",end:"Wafat dalam perjalanan kampanye",et:"wafat",cap:"Istanbul (sejak 1453)",
 place:"Istanbul",lat:41.01,lon:28.98,kicker:"Penaklukan",title:"Mehmed II al-Fatih: Konstantinopel dan hukum takhta",
 sum:"Mehmed II menaklukkan Konstantinopel pada 1453 dan menjadikannya ibu kota. Ia juga menuliskan dalam kanunname bahwa sultan yang naik takhta boleh menghukum mati saudara-saudaranya demi ketertiban dunia.",
 what:"Selain Konstantinopel, ia menaklukkan Serbia, Morea, Trabzon (1461), Bosnia (1463), dan menjadikan Krimea negara bawahan (1475). Pasukannya bahkan mendarat di Otranto, Italia, pada 1480. Ia membangun kembali Istanbul dengan memukimkan penduduk Muslim, Kristen, dan Yahudi.",
 why:"Penaklukan Konstantinopel mengubah Utsmani menjadi imperium. Hukum pembunuhan saudara yang ia legalkan membentuk cara takhta berpindah selama 150 tahun berikutnya.",
 src:[["Wikipedia · Mehmed II",W("Mehmed_II")],["Wikipedia · Ottoman dynasty (succession)",W("Ottoman_dynasty")]],ask:"Bagaimana Anda menilai hukum yang mengorbankan nyawa saudara demi mencegah perang saudara?"});
s({n:8,id:"bayezid-2",name:"Bayezid II",y1:1481,y2:1512,asc:"Putra Mehmed II; mengalahkan saudaranya, Cem Sultan",end:"Dipaksa turun takhta oleh putranya, Selim; wafat sebulan kemudian",et:"turun takhta",cap:"Istanbul",
 place:"Istanbul (Beyazıt)",lat:41.01,lon:28.96,kicker:"Konsolidasi",title:"Bayezid II: Cem Sultan dan kapal-kapal penyelamat dari Andalusia",
 sum:"Bayezid II harus menghadapi saudaranya, Cem, yang lari ke Eropa dan menjadi \"tawanan\" para raja Kristen. Pada 1492 ia mengirim armada untuk menyelamatkan Muslim dan Yahudi yang diusir dari Spanyol.",
 what:"Cem tinggal di tangan Ksatria Rhodes, lalu Paus, hingga wafat pada 1495, dan selama itu menjadi alat tekanan terhadap Bayezid. Armada Kemal Reis membawa pengungsi Andalusia ke wilayah Utsmani. Bayezid lebih memilih konsolidasi daripada ekspansi besar.",
 why:"Kisah Cem memperlihatkan bahaya saudara yang selamat, alasan yang terus dipakai untuk membenarkan pembunuhan saudara. Kebijakan Bayezid terhadap pengungsi dikenang hingga kini.",
 src:[["Wikipedia · Bayezid II",W("Bayezid_II")],["Wikipedia · Cem Sultan",W("Cem_Sultan")]],ask:"Mengapa melindungi para pengungsi dari Spanyol menjadi salah satu kebanggaan sejarah Utsmani?"});
s({n:9,id:"selim-1",name:"Selim I",y1:1512,y2:1520,asc:"Putra Bayezid II; memaksa ayahnya turun takhta",end:"Wafat",et:"wafat",cap:"Istanbul",
 place:"Kairo",lat:30.04,lon:31.24,kicker:"Penaklukan",title:"Selim I: Mamluk runtuh, Utsmani menjadi pelayan Haramain",
 sum:"Dalam delapan tahun, Selim mengalahkan Safawi di Chaldiran (1514) dan Mamluk di Marj Dabiq (1516) serta Ridaniya (1517). Syam, Mesir, dan Hijaz menjadi bagian Utsmani, dan ia memakai gelar Khadim al-Haramain.",
 what:"Luas wilayah menurut data melonjak hampir tiga kali lipat. Khalifah Abbasiyah terakhir di Kairo, al-Mutawakkil III, dibawa ke Istanbul. Kisah bahwa ia menyerahkan gelar khalifah kepada Selim baru ditulis berabad-abad kemudian, dan sejarawan memandangnya sebagai legitimasi yang datang belakangan.",
 why:"Sejak Selim, para sultan Utsmani menjaga Makkah, Madinah, dan Baitul Maqdis, dan perlahan diakui sebagai pemimpin dunia Islam Sunni.",
 src:[["Wikipedia · Selim I",W("Selim_I")],["Wikipedia · Ottoman Caliphate",W("Ottoman_Caliphate")]],ask:"Apa arti gelar Khadim al-Haramain, pelayan dua tanah suci, dibanding gelar penguasa atau penakluk?"});
s({n:10,id:"sulaiman-1",name:"Sulaiman I al-Qanuni",y1:1520,y2:1566,asc:"Putra tunggal Selim I yang masih hidup",end:"Wafat saat mengepung Szigetvár, Hungaria",et:"wafat",cap:"Istanbul",
 place:"Mohács, Hungaria",lat:45.99,lon:18.68,kicker:"Masa kejayaan",title:"Sulaiman al-Qanuni: puncak kejayaan dan hukum",
 sum:"Sulaiman memerintah 46 tahun, terlama dalam sejarah Utsmani. Ia merebut Beograd, Rhodes, Hungaria di Mohács (1526), Baghdad (1534), dan mengepung Wina (1529).",
 what:"Eropa menyebutnya \"Yang Agung\", sementara rakyatnya menyebutnya al-Qanuni, \"Pemberi Hukum\", karena ia menata ulang hukum negara bersama Syaikhul Islam Ebussuud. Armadanya di bawah Hayreddin Barbarossa menguasai Laut Tengah setelah Preveza (1538). Arsitek Mimar Sinan membangun Masjid Sulaimaniyah, dan tembok Baitul Maqdis dibangun ulang. Ia menghukum mati dua putranya sendiri, Mustafa (1553) dan Bayezid (1561).",
 why:"Masa Sulaiman dikenang sebagai zaman keemasan, tetapi tragedi putra-putranya menunjukkan sisi gelap sistem takhta yang kejam.",
 src:[["Wikipedia · Suleiman the Magnificent",W("Suleiman_the_Magnificent")]],ask:"Bisakah sebuah zaman disebut keemasan bila menyimpan tragedi keluarga sedalam itu?"});
s({n:11,id:"selim-2",name:"Selim II",y1:1566,y2:1574,asc:"Putra Sulaiman I, satu-satunya pewaris yang tersisa",end:"Wafat",et:"wafat",cap:"Istanbul",
 place:"Lepanto (Nafpaktos)",lat:38.39,lon:21.83,kicker:"Laut",title:"Selim II: Siprus, Lepanto, dan bantuan untuk Aceh",
 sum:"Pemerintahan dijalankan oleh Wazir Agung Sokollu Mehmed Pasya. Utsmani merebut Siprus (1571) tetapi kehilangan hampir seluruh armadanya di Lepanto pada tahun yang sama.",
 what:"Dalam setahun armada dibangun kembali. Pada masa ini juga Utsmani mengirim meriam, ahli senjata, dan kapal untuk membantu Kesultanan Aceh melawan Portugis, setelah utusan Aceh datang ke Istanbul. Sokollu juga merencanakan terusan Volga–Don dan Suez, yang tidak terwujud.",
 why:"Hubungan Aceh–Utsmani menjadi bukti bahwa Nusantara adalah bagian dari dunia Islam global abad ke-16.",
 src:[["Wikipedia · Selim II",W("Selim_II")],["Wikipedia · Ottoman expedition to Aceh",W("Ottoman_expedition_to_Aceh")]],ask:"Mengapa Aceh meminta bantuan ke Istanbul yang begitu jauh?",
 note:"Hubungan Aceh–Utsmani tidak terlihat sebagai wilayah di peta, karena Aceh tetap kesultanan merdeka."});
s({n:12,id:"murad-3",name:"Murad III",y1:1574,y2:1595,asc:"Putra Selim II; lima saudaranya dihukum mati",end:"Wafat",et:"wafat",cap:"Istanbul",
 place:"Istanbul (Tophane)",lat:41.027,lon:28.985,kicker:"Puncak wilayah",title:"Murad III: wilayah terluas dan observatorium yang dihancurkan",
 sum:"Perang melawan Safawi (1578–1590) membawa Kaukasus dan Tabriz ke tangan Utsmani. Menurut data peta, wilayah Utsmani mencapai puncak luasnya pada akhir masa ini.",
 what:"Astronom Taqiyuddin membangun observatorium di Istanbul pada 1577, tetapi dibongkar pada 1580 setelah ditentang sebagian ulama. Sultan lebih banyak tinggal di istana, sementara pengaruh para ibu suri dan selir meningkat, masa yang kemudian dijuluki \"Kesultanan Perempuan\". Inflasi akibat perak dari Amerika mulai mengguncang ekonomi.",
 why:"Puncak luas wilayah tidak selalu berarti puncak kekuatan: masalah ekonomi dan politik istana mulai tumbuh di masa ini.",
 src:[["Wikipedia · Murad III",W("Murad_III")],["Wikipedia · Constantinople observatory of Taqi ad-Din",W("Constantinople_observatory_of_Taqi_ad-Din")]],ask:"Apa yang hilang ketika sebuah observatorium dihancurkan karena perbedaan pandangan?",
 note:"Data Cliopatria tidak selalu memasukkan negara-negara bawahan seperti Krimea, sehingga angka luasnya bisa berbeda dari angka yang sering dikutip."});
s({n:13,id:"mehmed-3",name:"Mehmed III",y1:1595,y2:1603,asc:"Putra Murad III; 19 saudaranya dihukum mati saat ia naik takhta",end:"Wafat",et:"wafat",cap:"Istanbul",
 place:"Istanbul (Topkapı)",lat:41.0115,lon:28.983,kicker:"Takhta",title:"Mehmed III: pembunuhan saudara terakhir yang besar",
 sum:"Ketika Mehmed III naik takhta, 19 saudaranya dihukum mati sesuai hukum Mehmed II. Peristiwa ini mengguncang Istanbul dan menjadi pembunuhan saudara massal terakhir.",
 what:"Mehmed III adalah sultan terakhir yang semasa pangeran ditugaskan memerintah provinsi untuk belajar memimpin. Ia memimpin sendiri kemenangan di Mezőkeresztes (1596) melawan Habsburg, sementara Anatolia dilanda pemberontakan Celali.",
 why:"Kengerian 1595 mendorong perubahan besar: generasi berikutnya mulai membiarkan saudara sultan hidup, tetapi dikurung di istana.",
 src:[["Wikipedia · Mehmed III",W("Mehmed_III")]],ask:"Mengapa sebuah kebiasaan yang dianggap biasa selama 150 tahun akhirnya ditinggalkan?"});
s({n:14,id:"ahmed-1",name:"Ahmed I",y1:1603,y2:1617,asc:"Putra Mehmed III; naik takhta pada usia 13",end:"Wafat",et:"wafat",cap:"Istanbul",
 place:"Masjid Sultan Ahmed, Istanbul",lat:41.0054,lon:28.9768,kicker:"Takhta",title:"Ahmed I: Masjid Biru dan saudara yang dibiarkan hidup",
 sum:"Ahmed I tidak membunuh adiknya, Mustafa. Keputusan ini mengakhiri hukum pembunuhan saudara dan membuka jalan bagi sistem senioritas: takhta jatuh kepada laki-laki tertua dinasti.",
 what:"Para pangeran kemudian tidak lagi dikirim ke provinsi, tetapi tinggal di bagian istana yang dikenal sebagai kafes (sangkar). Ahmed membangun Masjid Sultan Ahmed (Masjid Biru) pada 1609–1616 dan menandatangani perdamaian Zsitvatorok dengan Habsburg (1606).",
 why:"Pergeseran dari pembunuhan saudara ke sistem kafes menyelamatkan nyawa, tetapi melahirkan sultan-sultan yang tumbuh tanpa pengalaman memerintah.",
 src:[["Wikipedia · Ahmed I",W("Ahmed_I")],["Wikipedia · Kafes",W("Kafes")]],ask:"Apa untung dan ruginya sistem yang menyelamatkan nyawa para pangeran tetapi mengurung mereka?"});
s({n:15,id:"mustafa-1",name:"Mustafa I",y1:1617,y2:1623,dnote:"memerintah 1617–1618 dan 1622–1623",asc:"Saudara Ahmed I: suksesi pertama dari saudara ke saudara",end:"Digulingkan dua kali",et:"digulingkan",cap:"Istanbul",
 place:"Istanbul (Topkapı)",lat:41.0125,lon:28.9845,kicker:"Takhta",title:"Mustafa I: dua kali naik, dua kali digulingkan",
 sum:"Mustafa I menjadi sultan pertama yang menggantikan saudaranya, bukan ayahnya. Kondisi jiwanya yang tidak stabil membuatnya digulingkan setelah tiga bulan, lalu dinaikkan lagi dan digulingkan kembali.",
 what:"Bertahun-tahun di kafes diyakini memperburuk kondisinya. Setelah Osman II dibunuh pada 1622, para Yeniçeri mengangkatnya kembali, tetapi pada 1623 ia diturunkan dan digantikan keponakannya, Murad IV.",
 why:"Kisah Mustafa I memperlihatkan kelemahan sistem senioritas: pewaris tertua belum tentu yang paling mampu.",
 src:[["Wikipedia · Mustafa I",W("Mustafa_I")]],ask:"Apakah pemimpin sebaiknya dipilih berdasarkan urutan atau berdasarkan kemampuan?"});
s({n:16,id:"osman-2",name:"Osman II",y1:1618,y2:1622,asc:"Putra Ahmed I (keponakan Mustafa I); naik pada usia 14",end:"Dibunuh oleh Yeniçeri: pembunuhan sultan pertama",et:"dibunuh",cap:"Istanbul",
 place:"Yedikule, Istanbul",lat:40.993,lon:28.923,kicker:"Tragedi",title:"Osman II: sultan muda yang dibunuh pasukannya sendiri",
 sum:"Osman II yang muda dan berambisi ingin membatasi kekuasaan Yeniçeri setelah kampanye Khotyn (1621) yang gagal. Para Yeniçeri memberontak dan membunuhnya di benteng Yedikule.",
 what:"Ia dikabarkan berencana membentuk pasukan baru dari Anatolia dan Suriah. Kabar itu memicu pemberontakan pada Mei 1622. Untuk pertama kalinya dalam sejarah Utsmani, seorang sultan dibunuh oleh rakyatnya sendiri.",
 why:"Sejak 1622, Yeniçeri dan faksi-faksi istana menjadi penentu siapa yang duduk di takhta.",
 src:[["Wikipedia · Osman II",W("Osman_II")]],ask:"Apa yang terjadi pada sebuah negara ketika tentara menentukan siapa yang memimpin?"});
s({n:17,id:"murad-4",name:"Murad IV",y1:1623,y2:1640,asc:"Putra Ahmed I (saudara Osman II); naik pada usia 11",end:"Wafat",et:"wafat",cap:"Istanbul",
 place:"Baghdad",lat:33.34,lon:44.40,kicker:"Pemulihan",title:"Murad IV: tangan besi dan Baghdad kembali",
 sum:"Setelah masa perwalian ibunya, Kösem Sultan, Murad IV memerintah dengan tangan besi untuk memulihkan ketertiban. Ia merebut kembali Baghdad dari Safawi pada 1638.",
 what:"Ia melarang kopi, tembakau, dan minuman keras dengan hukuman berat, dan memimpin sendiri kampanye ke Yerevan dan Baghdad. Perjanjian Zuhab (1639) menetapkan perbatasan Utsmani–Safawi yang kurang lebih masih menjadi perbatasan Irak–Iran hari ini.",
 why:"Murad IV menunjukkan bahwa sultan yang kuat masih bisa memulihkan negara, tetapi dengan kekerasan yang mahal harganya.",
 src:[["Wikipedia · Murad IV",W("Murad_IV")],["Wikipedia · Treaty of Zuhab",W("Treaty_of_Zuhab")]],ask:"Apakah ketertiban yang dicapai dengan kekerasan bisa bertahan lama?"});
s({n:18,id:"ibrahim",name:"Ibrahim",y1:1640,y2:1648,asc:"Saudara Murad IV; satu-satunya laki-laki dinasti yang tersisa",end:"Digulingkan lalu dihukum mati",et:"dibunuh",cap:"Istanbul",
 place:"Kandiye (Heraklion), Kreta",lat:35.34,lon:25.13,kicker:"Krisis",title:"Ibrahim: pewaris terakhir dan perang Kreta",
 sum:"Ketika Murad IV wafat, Ibrahim adalah satu-satunya laki-laki dinasti Utsmani yang masih hidup. Pemerintahannya kacau, dan perang panjang untuk merebut Kreta dari Venesia dimulai pada 1645.",
 what:"Ibrahim menghabiskan masa mudanya di kafes dalam ketakutan akan dibunuh. Pengaruh ibunya, Kösem, sangat besar. Pada 1648, para Yeniçeri, ulama, dan pejabat menggulingkan lalu menghukum matinya.",
 why:"Dinasti hampir punah. Pengalaman ini membuat keberlangsungan garis keturunan menjadi alasan utama mempertahankan sistem kafes.",
 src:[["Wikipedia · Ibrahim of the Ottoman Empire",W("Ibrahim_of_the_Ottoman_Empire")]],ask:"Bagaimana rasa takut yang terus-menerus membentuk watak seorang pemimpin?"});
s({n:19,id:"mehmed-4",name:"Mehmed IV",y1:1648,y2:1687,asc:"Putra Ibrahim; naik pada usia 6",end:"Digulingkan setelah kekalahan di Wina dan Mohács",et:"digulingkan",cap:"Istanbul / Edirne",
 place:"Wina",lat:48.2,lon:16.38,kicker:"Titik balik",title:"Mehmed IV: para wazir Köprülü dan kekalahan di Wina",
 sum:"Pada 1656, ibu suri mengangkat Köprülü Mehmed Pasya sebagai wazir agung dengan kekuasaan penuh. Keluarga Köprülü memulihkan negara: Kreta direbut (1669) dan Podolia dikuasai (1672). Namun pengepungan Wina pada 1683 berakhir dengan kekalahan besar.",
 what:"Mehmed IV lebih gemar berburu dan sering tinggal di Edirne, sementara negara dijalankan para wazir. Kekalahan di Wina di bawah Kara Mustafa Pasya memicu perang panjang dengan Liga Suci. Setelah kekalahan di Mohács kedua (1687), ia digulingkan.",
 why:"Wina 1683 adalah titik balik: sejak itu Utsmani lebih sering kehilangan wilayah di Eropa.",
 src:[["Wikipedia · Mehmed IV",W("Mehmed_IV")],["Wikipedia · Köprülü era",W("K%C3%B6pr%C3%BCl%C3%BC_era")]],ask:"Bisakah sebuah negara dipimpin dengan baik oleh wazir yang cakap ketika sultannya lemah?"});
s({n:20,id:"sulaiman-2",name:"Sulaiman II",y1:1687,y2:1691,asc:"Saudara Mehmed IV; puluhan tahun di kafes",end:"Wafat",et:"wafat",cap:"Istanbul / Edirne",
 place:"Beograd",lat:44.82,lon:20.46,kicker:"Perang",title:"Sulaiman II: dari kafes ke medan perang",
 sum:"Sulaiman II naik takhta setelah sekitar empat dekade di kafes. Wazir agungnya, Fazıl Mustafa Pasya Köprülü, merebut kembali Beograd pada 1690.",
 what:"Masa singkatnya diisi perang melawan Liga Suci (Habsburg, Polandia, Venesia, dan Rusia). Fazıl Mustafa juga dikenal karena kebijakan yang lebih adil terhadap rakyat non-Muslim.",
 why:"Kemenangan di Beograd memperlambat kemunduran, tetapi tidak bisa membalikkannya.",
 src:[["Wikipedia · Suleiman II",W("Suleiman_II")]],ask:"Bagaimana seseorang memimpin setelah puluhan tahun terkurung tanpa pengalaman?"});
s({n:21,id:"ahmed-2",name:"Ahmed II",y1:1691,y2:1695,asc:"Saudara Sulaiman II",end:"Wafat",et:"wafat",cap:"Edirne",
 place:"Slankamen",lat:45.13,lon:20.25,kicker:"Kekalahan",title:"Ahmed II: Slankamen",
 sum:"Tak lama setelah Ahmed II naik takhta, pasukan Utsmani kalah di Slankamen (1691), dan wazir agung Fazıl Mustafa gugur.",
 what:"Perang melawan Liga Suci terus berlanjut tanpa kemenangan berarti. Ahmed II memerintah singkat dan wafat di Edirne.",
 why:"Gugurnya Fazıl Mustafa menghilangkan salah satu negarawan terbaik Utsmani di masa yang genting.",
 src:[["Wikipedia · Ahmed II",W("Ahmed_II")],["Wikipedia · Battle of Slankamen",W("Battle_of_Slankamen")]],ask:"Seberapa besar nasib sebuah negara bergantung pada satu orang negarawan?"});
s({n:22,id:"mustafa-2",name:"Mustafa II",y1:1695,y2:1703,asc:"Putra Mehmed IV (keponakan Ahmed II)",end:"Digulingkan dalam Peristiwa Edirne",et:"digulingkan",cap:"Edirne",
 place:"Sremski Karlovci (Karlowitz)",lat:45.20,lon:19.93,kicker:"Kehilangan",title:"Mustafa II: Perjanjian Karlowitz",
 sum:"Mustafa II memimpin sendiri pasukannya, tetapi kalah telak di Zenta (1697). Perjanjian Karlowitz (1699) menyerahkan hampir seluruh Hungaria kepada Habsburg.",
 what:"Karlowitz adalah kehilangan wilayah besar pertama yang diakui Utsmani dalam perjanjian. Pada 1703, pemberontakan di Istanbul yang dikenal sebagai Peristiwa Edirne menggulingkannya.",
 why:"Sejak Karlowitz, Utsmani lebih banyak bertahan dan berdiplomasi di Eropa daripada menaklukkan.",
 src:[["Wikipedia · Mustafa II",W("Mustafa_II")],["Wikipedia · Treaty of Karlowitz",W("Treaty_of_Karlowitz")]],ask:"Apa yang berubah ketika sebuah imperium harus belajar berunding dari posisi lemah?"});
s({n:23,id:"ahmed-3",name:"Ahmed III",y1:1703,y2:1730,asc:"Saudara Mustafa II",end:"Digulingkan oleh pemberontakan Patrona Halil",et:"digulingkan",cap:"Istanbul",
 place:"Istanbul",lat:41.012,lon:28.95,kicker:"Budaya",title:"Ahmed III: Masa Tulip dan mesin cetak pertama",
 sum:"Ahmed III mengalahkan Peter Agung di Prut (1711) tetapi kehilangan Beograd dalam Perjanjian Passarowitz (1718). Masa damai setelahnya dikenal sebagai Lale Devri, Masa Tulip.",
 what:"Istana membangun taman dan paviliun, dan Ibrahim Müteferrika mendirikan percetakan berhuruf Arab pertama di kalangan Muslim Utsmani pada 1727, dengan izin sultan dan fatwa Syaikhul Islam. Kemewahan istana memicu kemarahan rakyat, dan pemberontakan Patrona Halil pada 1730 menggulingkannya.",
 why:"Masa Tulip adalah awal ketertarikan Utsmani pada Eropa dan pembaruan, yang kelak berkembang menjadi reformasi besar.",
 src:[["Wikipedia · Ahmed III",W("Ahmed_III")],["Wikipedia · Ibrahim Muteferrika",W("Ibrahim_Muteferrika")]],ask:"Mengapa mesin cetak terlambat diterima di dunia Islam, dan apa akibatnya?"});
s({n:24,id:"mahmud-1",name:"Mahmud I",y1:1730,y2:1754,asc:"Putra Mustafa II (keponakan Ahmed III)",end:"Wafat",et:"wafat",cap:"Istanbul",
 place:"Beograd",lat:44.81,lon:20.47,kicker:"Pemulihan",title:"Mahmud I: Beograd kembali",
 sum:"Mahmud I naik takhta di tengah pemberontakan, lalu memulihkan ketertiban. Dalam Perjanjian Beograd (1739), Utsmani merebut kembali Beograd dari Habsburg.",
 what:"Penasihat militer asal Prancis, Humbaracı Ahmed Pasya (Comte de Bonneval), membantu memodernkan pasukan artileri. Mahmud I juga dikenal sebagai pendiri banyak perpustakaan wakaf.",
 why:"Masa Mahmud I memberi Utsmani beberapa dekade stabil sebelum gelombang kekalahan melawan Rusia.",
 src:[["Wikipedia · Mahmud I",W("Mahmud_I")],["Wikipedia · Treaty of Belgrade",W("Treaty_of_Belgrade")]],ask:"Mengapa perpustakaan wakaf penting bagi sebuah peradaban?"});
s({n:25,id:"osman-3",name:"Osman III",y1:1754,y2:1757,asc:"Saudara Mahmud I; sekitar 50 tahun di kafes",end:"Wafat",et:"wafat",cap:"Istanbul",
 place:"Masjid Nuruosmaniye, Istanbul",lat:41.0105,lon:28.971,kicker:"Takhta",title:"Osman III: setengah abad di kafes",
 sum:"Osman III naik takhta setelah sekitar lima puluh tahun dikurung di kafes, dan memerintah hanya tiga tahun.",
 what:"Masjid Nuruosmaniye, yang dimulai pada masa Mahmud I, selesai pada 1755 dan dinamai menurut namanya. Masjid ini menjadi contoh awal gaya barok Utsmani.",
 why:"Kisah Osman III adalah gambaran paling ekstrem dari sistem kafes.",
 src:[["Wikipedia · Osman III",W("Osman_III")]],ask:"Apa artinya menunggu giliran memimpin selama setengah abad?"});
s({n:26,id:"mustafa-3",name:"Mustafa III",y1:1757,y2:1774,asc:"Putra Ahmed III (sepupu Osman III)",end:"Wafat di tengah perang melawan Rusia",et:"wafat",cap:"Istanbul",
 place:"Çeşme",lat:38.32,lon:26.30,kicker:"Kekalahan",title:"Mustafa III: Çeşme dan perang dengan Rusia",
 sum:"Mustafa III sadar negaranya tertinggal dan berusaha memperbarui keuangan dan militer. Namun perang melawan Rusia (1768–1774) berakhir buruk, termasuk hancurnya armada di Çeşme (1770).",
 what:"Armada Rusia dari Laut Baltik berlayar mengelilingi Eropa dan membakar armada Utsmani di Teluk Çeşme. Mustafa III wafat sebelum perang berakhir.",
 why:"Rusia menjadi ancaman terbesar Utsmani selama satu setengah abad berikutnya.",
 src:[["Wikipedia · Mustafa III",W("Mustafa_III")],["Wikipedia · Battle of Chesma",W("Battle_of_Chesma")]],ask:"Mengapa kesadaran akan ketertinggalan tidak selalu cukup untuk mengejarnya?"});
s({n:27,id:"abdulhamid-1",name:"Abdul Hamid I",y1:1774,y2:1789,asc:"Saudara Mustafa III",end:"Wafat",et:"wafat",cap:"Istanbul",
 place:"Bakhchisaray, Krimea",lat:44.75,lon:33.86,kicker:"Kehilangan",title:"Abdul Hamid I: Küçük Kaynarca dan lepasnya Krimea",
 sum:"Perjanjian Küçük Kaynarca (1774) memerdekakan Kekhanan Krimea dari Utsmani. Pada 1783 Rusia mencaploknya: untuk pertama kalinya negeri berpenduduk mayoritas Muslim lepas ke tangan Rusia.",
 what:"Perjanjian yang sama memberi Rusia peran sebagai pelindung umat Ortodoks di wilayah Utsmani. Sebagai gantinya, sultan diakui sebagai khalifah, pemimpin agama kaum Muslimin Krimea: salah satu penggunaan gelar khalifah pertama dalam perjanjian internasional.",
 why:"Di sinilah gelar khalifah mulai dipakai secara politis untuk menjangkau kaum Muslimin di luar batas negara.",
 src:[["Wikipedia · Abdul Hamid I",W("Abdul_Hamid_I")],["Wikipedia · Treaty of Küçük Kaynarca",W("Treaty_of_K%C3%BC%C3%A7%C3%BCk_Kaynarca")]],ask:"Mengapa gelar khalifah justru semakin ditekankan ketika kekuasaan politik melemah?",
 note:"Krimea sebagai negara bawahan tidak selalu tergambar sebagai bagian wilayah Utsmani di data."});
s({n:28,id:"selim-3",name:"Selim III",y1:1789,y2:1807,asc:"Putra Mustafa III (keponakan Abdul Hamid I)",end:"Digulingkan oleh Yeniçeri; dibunuh setahun kemudian",et:"dibunuh",cap:"Istanbul",
 place:"Istanbul (Selimiye)",lat:41.0,lon:29.02,kicker:"Reformasi",title:"Selim III: Nizam-ı Cedid, tatanan baru",
 sum:"Selim III membentuk pasukan baru bergaya Eropa, Nizam-ı Cedid, dan membuka kedutaan tetap di ibu kota-ibu kota Eropa. Napoleon menyerbu Mesir pada 1798 di masa pemerintahannya.",
 what:"Para Yeniçeri dan sebagian ulama menentang pembaruan ini. Pada 1807 mereka memberontak dan menggulingkannya. Ketika pendukungnya datang untuk mengembalikannya ke takhta pada 1808, ia dibunuh atas perintah penggantinya.",
 why:"Selim III menunjukkan bahwa reformasi tanpa dukungan politik yang kuat bisa berakhir tragis.",
 src:[["Wikipedia · Selim III",W("Selim_III")],["Wikipedia · Nizam-i Cedid",W("Nizam-i_Cedid")]],ask:"Bagaimana seharusnya sebuah pembaruan dijalankan agar tidak memicu perlawanan yang menghancurkannya?"});
s({n:29,id:"mustafa-4",name:"Mustafa IV",y1:1807,y2:1808,asc:"Putra Abdul Hamid I (sepupu Selim III); diangkat Yeniçeri",end:"Digulingkan lalu dihukum mati",et:"dibunuh",cap:"Istanbul",
 place:"Istanbul (Topkapı)",lat:41.0118,lon:28.9838,kicker:"Krisis",title:"Mustafa IV: setahun yang berdarah",
 sum:"Mustafa IV diangkat oleh para pemberontak. Ketika pasukan Alemdar Mustafa Pasya datang untuk mengembalikan Selim III, ia memerintahkan agar Selim dan adiknya, Mahmud, dibunuh.",
 what:"Selim terbunuh, tetapi Mahmud berhasil disembunyikan dan selamat. Mahmud naik takhta, dan Mustafa IV dihukum mati tak lama kemudian.",
 why:"Ketika Mahmud II naik takhta, ia adalah satu-satunya laki-laki dinasti yang tersisa. Garis keturunan Utsmani kembali nyaris punah.",
 src:[["Wikipedia · Mustafa IV",W("Mustafa_IV")]],ask:"Apa yang terjadi ketika ambisi mempertahankan takhta mengalahkan segalanya?"});
s({n:30,id:"mahmud-2",name:"Mahmud II",y1:1808,y2:1839,asc:"Saudara Mustafa IV; satu-satunya laki-laki dinasti yang selamat",end:"Wafat",et:"wafat",cap:"Istanbul",
 place:"Atmeydanı, Istanbul",lat:41.006,lon:28.975,kicker:"Reformasi",title:"Mahmud II: Yeniçeri dibubarkan",
 sum:"Pada 1826 Mahmud II membubarkan korps Yeniçeri setelah mereka memberontak, peristiwa yang disebut \"Peristiwa Penuh Berkah\". Ia membangun tentara dan birokrasi modern.",
 what:"Di masanya Serbia mulai otonom, Yunani merdeka (diakui 1830–1832), dan Muhammad Ali, gubernur Mesir, menantang Istanbul dan merebut Syam (1831–1833). Mahmud mengganti sorban dengan fez, mendirikan sekolah kedokteran dan militer, dan mengirim pelajar ke Eropa.",
 why:"Mahmud II adalah peletak dasar negara Utsmani modern. Tanpa pembubaran Yeniçeri, reformasi Tanzimat tidak mungkin dijalankan.",
 src:[["Wikipedia · Mahmud II",W("Mahmud_II")],["Wikipedia · Auspicious Incident",W("Auspicious_Incident")]],ask:"Apakah membubarkan sebuah lembaga lama dengan kekerasan bisa dibenarkan demi pembaruan?"});
s({n:31,id:"abdulmajid-1",name:"Abdul Majid I",y1:1839,y2:1861,asc:"Putra Mahmud II; naik pada usia 16",end:"Wafat",et:"wafat",cap:"Istanbul",
 place:"Taman Gülhane, Istanbul",lat:41.013,lon:28.981,kicker:"Tanzimat",title:"Abdul Majid I: Tanzimat dan Perang Krimea",
 sum:"Pada 1839, Dekrit Gülhane mengumumkan Tanzimat, \"penataan ulang\": jaminan atas nyawa, kehormatan, dan harta semua rakyat, Muslim maupun non-Muslim.",
 what:"Utsmani berperang di pihak Inggris dan Prancis melawan Rusia dalam Perang Krimea (1853–1856). Dekrit Reformasi 1856 menyamakan kedudukan hukum semua rakyat. Istana Dolmabahçe bergaya Eropa selesai dibangun, sementara utang luar negeri mulai menumpuk.",
 why:"Tanzimat mengubah hubungan antara negara dan rakyat, dan menjadi model reformasi bagi banyak negeri Muslim lainnya.",
 src:[["Wikipedia · Abdulmejid I",W("Abdulmejid_I")],["Wikipedia · Tanzimat",W("Tanzimat")]],ask:"Bagaimana menyamakan hak semua warga mengubah wajah sebuah negara Muslim?"});
s({n:32,id:"abdulaziz",name:"Abdul Aziz",y1:1861,y2:1876,asc:"Saudara Abdul Majid I",end:"Digulingkan; wafat beberapa hari kemudian (penyebabnya diperdebatkan)",et:"digulingkan",cap:"Istanbul",
 place:"Istana Dolmabahçe, Istanbul",lat:41.039,lon:29.0,kicker:"Krisis",title:"Abdul Aziz: kapal besi dan utang",
 sum:"Abdul Aziz adalah sultan pertama yang mengunjungi Eropa barat (1867). Ia membangun angkatan laut kapal besi yang besar, tetapi negara bangkrut pada 1875.",
 what:"Para menteri reformis menggulingkannya pada Mei 1876. Beberapa hari kemudian ia ditemukan wafat; secara resmi disebut bunuh diri, tetapi banyak yang meyakini ia dibunuh, dan perdebatan itu belum selesai.",
 why:"Kebangkrutan 1875 membuka jalan bagi kontrol asing atas keuangan Utsmani melalui Administrasi Utang Publik (1881).",
 src:[["Wikipedia · Abdulaziz",W("Abdulaziz")]],ask:"Bagaimana utang bisa melemahkan kedaulatan sebuah negara?"});
s({n:33,id:"murad-5",name:"Murad V",y1:1876,y2:1876,dnote:"93 hari",asc:"Putra Abdul Majid I (keponakan Abdul Aziz); diangkat para reformis",end:"Digulingkan karena kondisi kesehatannya",et:"digulingkan",cap:"Istanbul",
 place:"Istana Çırağan, Istanbul",lat:41.043,lon:29.016,kicker:"Takhta",title:"Murad V: 93 hari",
 sum:"Murad V diharapkan para reformis menjadi sultan konstitusional, tetapi kesehatan jiwanya memburuk setelah kematian pamannya. Ia digulingkan setelah 93 hari.",
 what:"Ia menghabiskan sisa hidupnya, hampir tiga dekade, sebagai tahanan rumah di Istana Çırağan hingga wafat pada 1904.",
 why:"Takhta jatuh kepada adiknya, Abdul Hamid II, yang akan memerintah lebih dari tiga puluh tahun.",
 src:[["Wikipedia · Murad V",W("Murad_V")]],ask:"Apa yang terjadi ketika harapan besar diletakkan pada satu orang saja?"});
s({n:34,id:"abdulhamid-2",name:"Abdul Hamid II",y1:1876,y2:1909,asc:"Saudara Murad V",end:"Digulingkan setelah Peristiwa 31 Maret; diasingkan ke Thessaloniki",et:"digulingkan",cap:"Istanbul",
 place:"Istana Yıldız, Istanbul",lat:41.049,lon:29.012,kicker:"Pan-Islamisme",title:"Abdul Hamid II: konstitusi, Rel Hijaz, dan khilafah",
 sum:"Abdul Hamid II mengumumkan konstitusi dan parlemen pertama (1876), lalu membekukannya pada 1878 dan memerintah secara terpusat selama tiga dekade, sambil menekankan perannya sebagai khalifah seluruh umat Islam.",
 what:"Perang dengan Rusia (1877–1878) dan Kongres Berlin melepaskan sebagian besar Balkan. Ia membangun sekolah, telegraf, dan Rel Kereta Hijaz dari Damaskus ke Madinah (1900–1908), yang dibiayai antara lain oleh sumbangan kaum Muslimin dari berbagai negeri. Menurut catatan harian Theodor Herzl sendiri, sultan menolak tawaran untuk menyerahkan Palestina kepada gerakan Zionis. Pada masanya pula terjadi pembantaian orang Armenia pada 1894–1896. Revolusi Turki Muda 1908 memaksanya memberlakukan kembali konstitusi, dan pada 1909 ia digulingkan.",
 why:"Pan-Islamisme Abdul Hamid II menggugah kaum Muslimin di seluruh dunia, termasuk di Nusantara, dan masih dikenang dengan perasaan yang beragam hingga kini.",
 src:[["Wikipedia · Abdul Hamid II",W("Abdul_Hamid_II")],["Wikipedia · Hejaz railway",W("Hejaz_railway")]],ask:"Mengapa Rel Kereta Hijaz menjadi lambang persatuan umat Islam di masanya?"});
s({n:35,id:"mehmed-5",name:"Mehmed V Reşad",y1:1909,y2:1918,asc:"Saudara Abdul Hamid II",end:"Wafat beberapa bulan sebelum Perang Dunia I berakhir",et:"wafat",cap:"Istanbul",
 place:"Çanakkale (Gallipoli)",lat:40.15,lon:26.40,kicker:"Perang Dunia I",title:"Mehmed V: Perang Dunia I",
 sum:"Mehmed V menjadi sultan konstitusional, sementara kekuasaan nyata dipegang Komite Persatuan dan Kemajuan (Enver, Talat, dan Cemal Pasya). Utsmani masuk Perang Dunia I di pihak Jerman pada 1914.",
 what:"Libya hilang ke tangan Italia (1911–1912) dan hampir seluruh Balkan lepas dalam Perang Balkan (1912–1913). Seruan jihad dikumandangkan atas nama khalifah pada 1914. Utsmani menang di Gallipoli (1915) dan Kut (1916), tetapi pada 1915 terjadi deportasi dan pembunuhan massal orang Armenia, yang diakui banyak sejarawan sebagai genosida. Revolusi Arab pecah pada 1916, dan Inggris merebut Baghdad (1917) serta Baitul Maqdis (Desember 1917).",
 why:"Perang Dunia I menghancurkan imperium yang sudah melemah. Perjanjian rahasia Sykes–Picot (1916) telah membagi-bagi wilayah Arabnya.",
 src:[["Wikipedia · Mehmed V",W("Mehmed_V")],["Wikipedia · Ottoman Empire in World War I",W("Ottoman_Empire_in_World_War_I")]],ask:"Mengapa seruan jihad atas nama khalifah tidak mampu menyatukan umat Islam dalam Perang Dunia I?"});
s({n:36,id:"mehmed-6",name:"Mehmed VI Vahdeddin",y1:1918,y2:1922,asc:"Saudara Mehmed V",end:"Kesultanan dihapus oleh Majelis Nasional Agung; sultan meninggalkan Istanbul",et:"dihapus",cap:"Istanbul (diduduki Sekutu)",
 place:"Ankara",lat:39.94,lon:32.85,kicker:"Akhir kesultanan",title:"Mehmed VI: sultan terakhir",
 sum:"Gencatan senjata Mudros (Oktober 1918) mengakhiri perang. Istanbul diduduki Sekutu, dan Perjanjian Sèvres (1920) akan membagi-bagi Anatolia. Gerakan nasional di Ankara di bawah Mustafa Kemal melawan, dan pada 1 November 1922 Majelis Nasional Agung menghapus kesultanan.",
 what:"Pemerintah sultan di Istanbul dan pemerintah Ankara saling berhadapan. Setelah Ankara memenangkan Perang Kemerdekaan Turki, kesultanan dihapus. Pada 17 November 1922, Mehmed VI meninggalkan Istanbul dengan kapal perang Inggris dan wafat di pengasingan di San Remo, Italia, pada 1926.",
 why:"Kesultanan Utsmani berakhir setelah lebih dari enam abad. Jabatan khalifah dipisahkan dari kekuasaan politik.",
 src:[["Wikipedia · Mehmed VI",W("Mehmed_VI")],["Wikipedia · Abolition of the Ottoman sultanate",W("Abolition_of_the_Ottoman_sultanate")]],ask:"Bisakah jabatan khalifah dipisahkan dari kekuasaan politik?",
 note:"Data peta mencatat wilayah Utsmani hingga 1923, lalu Republik Turki mulai 1924."});
s({n:null,id:"abdulmajid-2",name:"Abdul Majid II",y1:1922,y2:1924,asc:"Putra Abdul Aziz (sepupu Mehmed VI); dipilih Majelis Nasional Agung sebagai khalifah saja",end:"Khilafah dihapus 3 Maret 1924; diasingkan bersama seluruh keluarga dinasti",et:"dihapus",cap:"Istanbul (tanpa kekuasaan politik)",
 place:"Istana Dolmabahçe, Istanbul",lat:41.0395,lon:29.001,kicker:"Akhir khilafah",title:"Abdul Majid II: khalifah terakhir",
 sum:"Pada 19 November 1922, Majelis Nasional Agung memilih Abdul Majid II sebagai khalifah tanpa kekuasaan politik. Republik Turki diproklamasikan pada 29 Oktober 1923, dan pada 3 Maret 1924 khilafah dihapus.",
 what:"Perjanjian Lausanne (1923) mengakui Turki yang baru. Abdul Majid II, seorang pelukis dan penyair, diusir ke luar negeri bersama seluruh anggota dinasti Utsmani pada hari-hari berikutnya. Di India, Gerakan Khilafat yang besar kehilangan tujuannya. Di Hindia Belanda, para ulama dan tokoh pergerakan membentuk komite dan berdebat soal kongres khilafah. Ia wafat di Paris pada 1944 dan dimakamkan di Madinah.",
 why:"Untuk pertama kalinya sejak 632, dunia Islam tidak memiliki seorang khalifah. Pertanyaan tentang kepemimpinan umat menjadi salah satu perdebatan besar abad ke-20.",
 src:[["Wikipedia · Abdulmejid II",W("Abdulmejid_II")],["Wikipedia · Abolition of the Ottoman Caliphate",Q("Abolition of the Caliphate 1924")]],ask:"Bagaimana umat Islam di berbagai negeri, termasuk Indonesia, menanggapi berakhirnya khilafah?",
 note:"Pada 1922–1924, peta masih mencatat wilayah Utsmani, padahal kekuasaan nyata sudah dipegang pemerintah Ankara."});

window.ODYSSEYS.push({ id:"utsmani", title:"Utsmani: Dari Sultan ke Sultan", color:"#b03a3a",
  subtitle:"Enam abad satu dinasti: dari beylik kecil di perbatasan Bizantium, menjadi imperium tiga benua, hingga kesultanan dihapus dan khilafah berakhir setelah Perang Dunia I.",
  dynasty:{ focus:"Ottoman Empire", from:1299, to:1924 },
  eras:[[1326,"Beylik di perbatasan"],[1453,"Kesultanan yang tumbuh"],[1566,"Masa kejayaan"],[1703,"Masa transformasi"],[1839,"Kemunduran & reformasi"],[1876,"Tanzimat"],[1909,"Masa Abdul Hamid II"],[1922,"Turki Muda & Perang Dunia"],[1925,"Khalifah tanpa kesultanan"],[9999,"Republik Turki"]],
  stories:L });
})();
