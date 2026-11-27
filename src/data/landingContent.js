import { Leaf, Utensils, Sparkles } from "lucide-react";

const menuPackages = [
  {
    name: "Paket Nasi Box",
    subtitle: "Praktis untuk acara apa saja",
    description:
      "Nasi hangat, lauk pilihan, sayur rumahan, sambal, dan buah dalam satu kotak.",
    price: "Rp 28.000",
    unit: "/ box",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=85",
    alt: "Hidangan nasi dan lauk segar yang tersaji dalam mangkuk",
    tag: "Favorit",
    items: ["Nasi putih", "Ayam bumbu pilihan", "Sayur & sambal"],
  },
  {
    name: "Paket Keluarga",
    subtitle: "Hangatnya makan bersama",
    description:
      "Hidangan lengkap untuk dinikmati bersama keluarga di rumah atau acara kecil.",
    price: "Rp 350.000",
    unit: "/ 5 orang",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85",
    alt: "Sajian rumahan berwarna-warni untuk makan bersama keluarga",
    tag: null,
    items: ["3 lauk utama", "2 sayur pilihan", "Sambal & lalapan"],
  },
  {
    name: "Paket Prasmanan",
    subtitle: "Untuk momen yang lebih besar",
    description:
      "Pilihan menu yang leluasa untuk syukuran, pernikahan, dan acara kantor.",
    price: "Rp 65.000",
    unit: "/ orang",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85",
    alt: "Aneka hidangan panggang dan lauk untuk jamuan",
    tag: null,
    items: ["Pilihan 2 menu utama", "Sayur & pelengkap", "Bisa request menu"],
  },
];

const aboutReasons = [
  {
    number: "01",
    title: "Selalu segar",
    text: "Dimasak dekat dengan waktu penyajian, dari bahan pilihan yang kami percaya.",
    Icon: Leaf
  },
  {
    number: "02",
    title: "Menu beragam",
    text: "Dari masakan rumahan favorit sampai sajian spesial, pilih sesuai selera.",
    Icon: Utensils
  },
  {
    number: "03",
    title: "Siap temani acara",
    text: "Porsi dan sajian kami sesuaikan untuk kumpul keluarga hingga acara kantor.",
    Icon: Sparkles
  },
];

const orderSteps = [
  {
    number: "01",
    title: "Pilih menu",
    text: "Temukan paket yang pas, atau ceritakan kebutuhan acara Anda."
  },
  {
    number: "02",
    title: "Konsultasi",
    text: "Hubungi kami di WhatsApp untuk atur menu, porsi, dan jadwal."
  },
  {
    number: "03",
    title: "Kami siapkan",
    text: "Pesanan dimasak segar dan diantar sesuai kesepakatan."
  }
];

export { menuPackages, aboutReasons, orderSteps };