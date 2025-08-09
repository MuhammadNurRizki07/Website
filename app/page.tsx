"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Menu,
  X,
  Users,
  HomeIcon,
  MapPin,
  Phone,
  Mail,
  Instagram,
  MessageCircle,
  Mountain,
  Sprout,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Play,
  ExternalLink,
} from "lucide-react"

const agricultureProducts = [
  {
    name: "Cabe",
    icon: "🌶️",
    area: "25 Ha",
    description: "Cabe merah dan cabe rawit berkualitas tinggi",
  },
  {
    name: "Singkong",
    icon: "🍠",
    area: "45 Ha",
    description: "Singkong varietas unggul untuk konsumsi dan industri",
  },
  {
    name: "Melon",
    icon: "🍈",
    area: "15 Ha",
    description: "Melon manis dengan kualitas ekspor",
  },
  {
    name: "Bayam",
    icon: "🥬",
    area: "8 Ha",
    description: "Bayam hijau segar untuk kebutuhan sehari-hari",
  },
  {
    name: "Pakcoy",
    icon: "🥬",
    area: "12 Ha",
    description: "Pakcoy organik berkualitas premium",
  },
]

const umkmProducts = [
  {
    id: 1,
    name: "Keripik Singkong Ciawijapura",
    price: "Rp 15.000/pack",
    image: "/placeholder.svg?height=300&width=300",
    description:
      "Keripik singkong renyah dibuat dari singkong pilihan hasil panen lokal. Tersedia dalam berbagai varian rasa: original, pedas, dan manis. Dikemas higienis dan tahan lama.",
    whatsapp: "62821204294",
    variants: ["Original", "Pedas", "Manis"],
    weight: "250 gram",
  },
  {
    id: 2,
    name: "Peyek Bayam",
    price: "Rp 12.000/pack",
    image: "/placeholder.svg?height=300&width=300",
    description:
      "Peyek bayam renyah dengan bayam segar dari kebun lokal. Camilan sehat yang kaya akan zat besi dan vitamin. Cocok untuk segala usia.",
    whatsapp: "62821204294",
    variants: ["Original", "Pedas Ringan"],
    weight: "200 gram",
  },
  {
    id: 3,
    name: "Stick Singkong Pedas",
    price: "Rp 10.000/pack",
    image: "/placeholder.svg?height=300&width=300",
    description:
      "Stick singkong dengan bumbu pedas yang menggugah selera. Dibuat dari singkong pilihan dengan resep rahasia keluarga. Tekstur renyah dan rasa pedas yang pas.",
    whatsapp: "62821204294",
    variants: ["Pedas Level 1", "Pedas Level 2", "Extra Pedas"],
    weight: "150 gram",
  },
  {
    id: 4,
    name: "Sayur Bayam Organik Kemasan",
    price: "Rp 8.000/pack",
    image: "/placeholder.svg?height=300&width=300",
    description:
      "Bayam organik segar dalam kemasan higienis. Ditanam tanpa pestisik kimia, dipetik langsung dari kebun untuk menjaga kesegaran dan kualitas nutrisi.",
    whatsapp: "62821204294",
    variants: ["Bayam Hijau", "Bayam Merah"],
    weight: "500 gram",
  },
]

const newsData = [
  {
    id: 1,
    title: "KKM Universitas Muhammadiyah Cirebon Periode 2024",
    date: "15 November 2024",
    thumbnail: "/placeholder.svg?height=200&width=300",
    type: "video",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    content:
      "Dokumentasi kegiatan Kuliah Kerja Mahasiswa (KKM) Universitas Muhammadiyah Cirebon di Desa Ciawijapura. Mahasiswa melakukan berbagai program pemberdayaan masyarakat dan pengembangan potensi desa.",
  },
  {
    id: 2,
    title: "Promosi Potensi Wisata Gunung Singkil",
    date: "10 November 2024",
    thumbnail: "/placeholder.svg?height=200&width=300",
    type: "video",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    content:
      "Video promosi destinasi wisata alam Gunung Singkil yang menjadi kebanggaan Desa Ciawijapura. Menampilkan keindahan alam dan jalur trekking yang menarik untuk dikunjungi.",
  },
  {
    id: 3,
    title: "Panen Raya Melon Musim 2024",
    date: "5 November 2024",
    thumbnail: "/placeholder.svg?height=200&width=300",
    type: "article",
    content:
      "Petani Desa Ciawijapura merayakan panen raya melon dengan hasil yang memuaskan. Kualitas melon tahun ini sangat baik dengan rasa yang manis dan ukuran yang optimal untuk pasar ekspor.",
  },
  {
    id: 4,
    title: "Podcast Bersama Kepala Desa: Visi Pembangunan 2025",
    date: "1 November 2024",
    thumbnail: "/placeholder.svg?height=200&width=300",
    type: "video",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    content:
      "Podcast eksklusif dengan Kepala Desa Ciawijapura membahas rencana pembangunan dan program-program unggulan untuk tahun 2025. Diskusi mendalam tentang pengembangan sektor pertanian dan pariwisata.",
  },
  {
    id: 5,
    title: "Festival Produk UMKM Desa Ciawijapura",
    date: "28 Oktober 2024",
    thumbnail: "/placeholder.svg?height=200&width=300",
    type: "article",
    content:
      "Gelaran festival produk UMKM lokal yang menampilkan berbagai produk unggulan seperti keripik singkong, peyek bayam, dan sayuran organik. Event ini berhasil menarik perhatian pengunjung dari berbagai daerah.",
  },
]

export default function DesaCiawijapuraCirebon() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({})
  const [currentNewsIndex, setCurrentNewsIndex] = useState(0)
  const [selectedNews, setSelectedNews] = useState<(typeof newsData)[0] | null>(null)
  const [selectedProduct, setSelectedProduct] = useState<(typeof umkmProducts)[0] | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }))
          }
        })
      },
      { threshold: 0.1 },
    )

    const sections = document.querySelectorAll("section[id]")
    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  // Auto-slide news
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentNewsIndex((prev) => (prev + 1) % newsData.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const handleWhatsAppOrder = (product: (typeof umkmProducts)[0]) => {
    const message = `Halo, saya tertarik dengan ${product.name}. Bisa info lebih lanjut?`
    const whatsappUrl = `https://wa.me/${product.whatsapp}?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  const nextNews = () => {
    setCurrentNewsIndex((prev) => (prev + 1) % newsData.length)
  }

  const prevNews = () => {
    setCurrentNewsIndex((prev) => (prev - 1 + newsData.length) % newsData.length)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50 border-b border-blue-100">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <HomeIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-blue-900">Desa Ciawijapura</h1>
                <p className="text-xs text-blue-600">Kec. Susukan Lebak, Kab. Cirebon</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-6">
              {[
                { id: "beranda", label: "Beranda" },
                { id: "latar-belakang", label: "Latar Belakang" },
                { id: "berita", label: "Berita" },
                { id: "pertanian", label: "Pertanian" },
                { id: "produk-unggulan", label: "Produk Unggulan" },
                { id: "wisata", label: "Wisata" },
                { id: "peta", label: "Peta" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-blue-700 hover:text-blue-900 font-medium transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 pb-4 border-t border-blue-100">
              <div className="flex flex-col space-y-3 pt-4">
                {[
                  { id: "beranda", label: "Beranda" },
                  { id: "latar-belakang", label: "Latar Belakang" },
                  { id: "berita", label: "Berita" },
                  { id: "pertanian", label: "Pertanian" },
                  { id: "produk-unggulan", label: "Produk Unggulan" },
                  { id: "wisata", label: "Wisata" },
                  { id: "peta", label: "Peta" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="text-left text-blue-700 hover:text-blue-900 font-medium transition-colors"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="beranda"
        className="pt-20 pb-16 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 relative overflow-hidden"
      >
        {/* Mega Mendung Batik Pattern Background */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.4'%3E%3Cpath d='M60 60c16.569 0 30-13.431 30-30S76.569 0 60 0 30 13.431 30 30s13.431 30 30 30zm0-10c11.046 0 20-8.954 20-20s-8.954-20-20-20-20 8.954-20 20 8.954 20 20 20zm0-10c5.523 0 10-4.477 10-10s-4.477-10-10-10-10 4.477-10 10 4.477 10 10 10z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div
              className={`text-white transition-all duration-1000 ${isVisible.beranda ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            >
              <h1 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                Desa Ciawijapura
                <span className="block text-blue-200 text-2xl md:text-3xl mt-2">
                  Kecamatan Susukan Lebak, Kabupaten Cirebon
                </span>
              </h1>
              <p className="text-xl mb-6 text-blue-100 leading-relaxed">
                Desa dengan potensi pertanian yang subur dan beragam, menghasilkan komoditas unggulan seperti singkong,
                cabe, melon, bayam, dan pakcoy. Terletak di wilayah yang strategis dengan akses yang baik menuju
                destinasi wisata alam Gunung Singkil.
              </p>
              <Button
                onClick={() => scrollToSection("latar-belakang")}
                className="bg-white text-blue-600 hover:bg-blue-50 text-lg px-8 py-3"
              >
                Jelajahi Desa
                <ChevronDown className="ml-2 w-5 h-5" />
              </Button>
            </div>
            <div
              className={`relative transition-all duration-1000 delay-300 ${isVisible.beranda ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
            >
              <Image
                src="/image/desa.jpg"
                alt="Pemandangan Desa Ciawijapura"
                width={600}
                height={400}
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Latar Belakang Desa */}
      <section id="latar-belakang" className="py-16 relative overflow-hidden">
        {/* Subtle Mega Mendung Pattern */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23003d82' fillOpacity='0.3'%3E%3Cpath d='M40 40c11.046 0 20-8.954 20-20S51.046 0 40 0 20 8.954 20 20s8.954 20 20 20zm0-8c6.627 0 12-5.373 12-12S46.627 8 40 8s-12 5.373-12 12 5.373 12 12 12z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div
            className={`transition-all duration-1000 ${isVisible["latar-belakang"] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Latar Belakang Desa</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Profil lengkap Desa Ciawijapura berdasarkan data terbaru
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-blue-800 mb-4">Profil Desa</h3>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Desa Ciawijapura merupakan salah satu desa di Kecamatan Susukan Lebak, Kabupaten Cirebon, Provinsi
                    Jawa Barat. Desa ini memiliki karakteristik wilayah pertanian yang produktif dengan berbagai
                    komoditas unggulan.
                  </p>
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    Dengan kondisi geografis yang mendukung, desa ini menjadi sentra produksi berbagai hasil pertanian
                    berkualitas tinggi. Selain itu, desa ini juga memiliki potensi wisata alam yang menarik dengan
                    keberadaan Gunung Singkil.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Card className="text-center bg-blue-50">
                    <CardContent className="p-6">
                      <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-blue-800">2,847</div>
                      <div className="text-sm text-blue-600">Total Penduduk</div>
                    </CardContent>
                  </Card>
                  <Card className="text-center bg-blue-50">
                    <CardContent className="p-6">
                      <HomeIcon className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                      <div className="text-2xl font-bold text-blue-800">798</div>
                      <div className="text-sm text-blue-600">Rumah Tangga</div>
                    </CardContent>
                  </Card>
                </div>

                <Card className="bg-gradient-to-r from-green-50 to-blue-50">
                  <CardContent className="p-6">
                    <h4 className="font-bold text-blue-800 mb-3">Potensi Unggulan</h4>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-center">
                        <Sprout className="w-4 h-4 text-green-600 mr-2" />
                        Wilayah pertanian produktif dengan lahan subur
                      </li>
                      <li className="flex items-center">
                        <Mountain className="w-4 h-4 text-blue-600 mr-2" />
                        Potensi wisata alam Gunung Singkil
                      </li>
                      <li className="flex items-center">
                        <Users className="w-4 h-4 text-orange-600 mr-2" />
                        UMKM berbasis pertanian yang berkembang
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Image
                  src="/placeholder.svg?height=250&width=300"
                  alt="Sawah Desa Ciawijapura"
                  width={300}
                  height={250}
                  className="rounded-lg shadow-lg"
                />
                <Image
                  src="/placeholder.svg?height=250&width=300"
                  alt="Pemukiman Desa"
                  width={300}
                  height={250}
                  className="rounded-lg shadow-lg"
                />
                <Image
                  src="/placeholder.svg?height=250&width=300"
                  alt="Aktivitas Pertanian"
                  width={300}
                  height={250}
                  className="rounded-lg shadow-lg col-span-2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Berita & Informasi Desa */}
      <section id="berita" className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div
            className={`transition-all duration-1000 ${isVisible.berita ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Berita & Informasi Desa</h2>
              <p className="text-lg text-gray-600">Informasi terkini dan kegiatan terbaru dari Desa Ciawijapura</p>
            </div>

            {/* News Carousel */}
            <div className="relative max-w-4xl mx-auto">
              <Card className="overflow-hidden">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-64 md:h-auto">
                    <Image
                      src={newsData[currentNewsIndex].thumbnail || "/placeholder.svg"}
                      alt={newsData[currentNewsIndex].title}
                      width={500}
                      height={400}
                      className="w-full h-full object-cover"
                    />
                    {newsData[currentNewsIndex].type === "video" && (
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <Play className="w-16 h-16 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="p-8">
                    <div className="flex items-center mb-3">
                      <Calendar className="w-4 h-4 text-blue-600 mr-2" />
                      <span className="text-sm text-blue-600">{newsData[currentNewsIndex].date}</span>
                      <Badge
                        className="ml-auto"
                        variant={newsData[currentNewsIndex].type === "video" ? "default" : "outline"}
                      >
                        {newsData[currentNewsIndex].type === "video" ? "Video" : "Artikel"}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-bold text-blue-800 mb-4">{newsData[currentNewsIndex].title}</h3>
                    <p className="text-gray-700 mb-6 leading-relaxed line-clamp-4">
                      {newsData[currentNewsIndex].content}
                    </p>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          onClick={() => setSelectedNews(newsData[currentNewsIndex])}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          Baca Selengkapnya
                          <ExternalLink className="ml-2 w-4 h-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="text-xl">{selectedNews?.title}</DialogTitle>
                          <DialogDescription className="flex items-center">
                            <Calendar className="w-4 h-4 mr-2" />
                            {selectedNews?.date}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          {selectedNews?.type === "video" && selectedNews.videoUrl ? (
                            <div className="aspect-video">
                              <iframe
                                src={selectedNews.videoUrl}
                                className="w-full h-full rounded-lg"
                                allowFullScreen
                                title={selectedNews.title}
                              />
                            </div>
                          ) : (
                            <Image
                              src={selectedNews?.thumbnail || "/placeholder.svg"}
                              alt={selectedNews?.title || ""}
                              width={600}
                              height={300}
                              className="w-full h-64 object-cover rounded-lg"
                            />
                          )}
                          <p className="text-gray-700 leading-relaxed">{selectedNews?.content}</p>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </Card>

              {/* Navigation Buttons */}
              <button
                onClick={prevNews}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
              >
                <ChevronLeft className="w-6 h-6 text-blue-600" />
              </button>
              <button
                onClick={nextNews}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
              >
                <ChevronRight className="w-6 h-6 text-blue-600" />
              </button>

              {/* Dots Indicator */}
              <div className="flex justify-center mt-6 space-x-2">
                {newsData.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentNewsIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentNewsIndex ? "bg-blue-600" : "bg-blue-200"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Komoditas Pertanian */}
      <section id="pertanian" className="py-16">
        <div className="container mx-auto px-4">
          <div
            className={`transition-all duration-1000 ${isVisible.pertanian ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Komoditas Pertanian</h2>
              <p className="text-lg text-gray-600">Hasil pertanian unggulan Desa Ciawijapura yang berkualitas tinggi</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
              {agricultureProducts.map((product, index) => (
                <Card
                  key={index}
                  className={`text-center hover:shadow-lg transition-all duration-500 hover:-translate-y-2 ${
                    isVisible.pertanian ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <CardContent className="p-6">
                    <div className="text-5xl mb-4">{product.icon}</div>
                    <h3 className="font-bold text-blue-800 mb-2 text-lg">{product.name}</h3>
                    <Badge variant="outline" className="mb-3 text-blue-600 border-blue-600">
                      {product.area}
                    </Badge>
                    <p className="text-sm text-gray-600">{product.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Card className="max-w-2xl mx-auto bg-gradient-to-r from-green-50 to-blue-50">
                <CardContent className="p-8">
                  <Sprout className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-blue-900 mb-4">Pertanian Berkualitas</h3>
                  <p className="text-gray-700">
                    Desa Ciawijapura menghasilkan berbagai komoditas pertanian berkualitas tinggi dengan memanfaatkan
                    kondisi tanah yang subur dan iklim yang mendukung.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Produk Unggulan */}
      <section id="produk-unggulan" className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div
            className={`transition-all duration-1000 ${isVisible["produk-unggulan"] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Produk Unggulan Desa</h2>
              <p className="text-lg text-gray-600">Produk olahan berkualitas dari hasil pertanian lokal</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {umkmProducts.map((product, index) => (
                <Card
                  key={product.id}
                  className={`hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${
                    isVisible["produk-unggulan"] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="relative">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      width={300}
                      height={200}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <Badge className="absolute top-2 right-2 bg-blue-600 text-white">{product.price}</Badge>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-blue-800 mb-2 text-lg">{product.name}</h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                    <div className="flex flex-wrap gap-1 mb-3">
                      {product.variants.slice(0, 2).map((variant, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {variant}
                        </Badge>
                      ))}
                    </div>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          onClick={() => setSelectedProduct(product)}
                          className="w-full bg-blue-600 hover:bg-blue-700"
                        >
                          Lihat Detail
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle className="text-xl">{selectedProduct?.name}</DialogTitle>
                          <DialogDescription>Produk unggulan Desa Ciawijapura</DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <Image
                            src={selectedProduct?.image || "/placeholder.svg"}
                            alt={selectedProduct?.name || ""}
                            width={300}
                            height={200}
                            className="w-full h-48 object-cover rounded-lg"
                          />
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <span className="text-lg font-bold text-blue-600">{selectedProduct?.price}</span>
                              <Badge className="bg-green-100 text-green-800">Berat: {selectedProduct?.weight}</Badge>
                            </div>
                            <p className="text-gray-700 text-sm">{selectedProduct?.description}</p>
                            <div>
                              <h4 className="font-semibold text-blue-800 mb-2">Varian Tersedia:</h4>
                              <div className="flex flex-wrap gap-2">
                                {selectedProduct?.variants.map((variant, index) => (
                                  <Badge key={index} variant="outline">
                                    {variant}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>
                          <Button
                            onClick={() => selectedProduct && handleWhatsAppOrder(selectedProduct)}
                            className="w-full bg-green-600 hover:bg-green-700 text-lg py-3"
                          >
                            <MessageCircle className="mr-2 w-5 h-5" />
                            Pesan via WhatsApp
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Wisata Desa */}
      <section id="wisata" className="py-16">
        <div className="container mx-auto px-4">
          <div
            className={`transition-all duration-1000 ${isVisible.wisata ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Wisata Desa</h2>
              <p className="text-lg text-gray-600">Destinasi wisata alam yang menarik di sekitar Desa Ciawijapura</p>
            </div>

            <div className="max-w-4xl mx-auto">
              <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="grid md:grid-cols-2 gap-0">
                  <div className="relative h-64 md:h-auto">
                    <Image
                      src="/placeholder.svg?height=400&width=500"
                      alt="Wisata Gunung Singkil"
                      width={500}
                      height={400}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <div className="flex items-center mb-4">
                      <Mountain className="w-8 h-8 text-blue-600 mr-3" />
                      <h3 className="text-2xl font-bold text-blue-800">Wisata Gunung Singkil</h3>
                    </div>
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      Gunung Singkil merupakan destinasi wisata alam yang menawarkan pemandangan indah dan udara segar.
                      Lokasi ini cocok untuk aktivitas hiking ringan dan menikmati keindahan alam pedesaan. Sangat cocok
                      untuk kunjungan keluarga dan pelajar.
                    </p>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center text-gray-600">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span className="text-sm">Akses mudah dari Desa Ciawijapura</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Mountain className="w-4 h-4 mr-2" />
                        <span className="text-sm">Jalur hiking ringan untuk semua usia</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Users className="w-4 h-4 mr-2" />
                        <span className="text-sm">Cocok untuk keluarga dan pelajar</span>
                      </div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-blue-800 mb-2">Daya Tarik:</h4>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• Pemandangan alam yang indah</li>
                        <li>• Udara segar dan sejuk</li>
                        <li>• Jalur trekking yang aman</li>
                        <li>• Spot foto yang menarik</li>
                        <li>• Pengalaman alam yang edukatif</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Peta */}
      <section id="peta" className="py-16 bg-blue-50">
        <div className="container mx-auto px-4">
          <div
            className={`transition-all duration-1000 ${isVisible.peta ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Peta Desa Ciawijapura</h2>
              <p className="text-lg text-gray-600">Lokasi Desa Ciawijapura di Kecamatan Susukan Lebak</p>
            </div>

            <div className="max-w-4xl mx-auto">
              <Card>
                <CardContent className="p-0">
                  <div className="w-full h-96 bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-blue-800 mb-2">Desa Ciawijapura</h3>
                      <p className="text-gray-600 mb-2">Kecamatan Susukan Lebak, Kabupaten Cirebon</p>
                      <p className="text-sm text-gray-500">Peta Google Maps akan ditampilkan di sini</p>
                      <div className="mt-4 space-y-1 text-sm text-gray-600">
                        <p>📍 Koordinat: -6.7xxx, 108.5xxx</p>
                        <p>🗺️ Provinsi Jawa Barat</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-12 relative overflow-hidden">
        {/* Mega Mendung Batik Pattern Background */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23ffffff' fillOpacity='0.4'%3E%3Cpath d='M50 50c13.807 0 25-11.193 25-25S63.807 0 50 0 25 11.193 25 25s11.193 25 25 25zm0-8c9.389 0 17-7.611 17-17S59.389 8 50 8s-17 7.611-17 17 7.611 17 17 17zm0-8c5.523 0 10-4.477 10-10s-4.477-10-10-10-10 4.477-10 10 4.477 10 10 10z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                  <HomeIcon className="w-7 h-7 text-blue-900" />
                </div>
                <div>
                  <h3 className="font-bold text-xl">Desa Ciawijapura</h3>
                  <p className="text-blue-200 text-sm">Kec. Susukan Lebak, Kab. Cirebon</p>
                </div>
              </div>
              <p className="text-blue-200 text-sm leading-relaxed">
                Desa dengan potensi pertanian yang subur dan destinasi wisata alam yang menarik di Kabupaten Cirebon.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-lg">Kontak</h4>
              <div className="space-y-3 text-sm text-blue-200">
                <div className="flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>(0231) 123-4567</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>info@ciawijapura.desa.id</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>Desa Ciawijapura, Kec. Susukan Lebak</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-lg">Sosial Media</h4>
              <div className="flex space-x-4">
                <Button
                  size="sm"
                  className="bg-pink-600 hover:bg-pink-700"
                  onClick={() => window.open("https://www.instagram.com/kkmumcciawijapura49_/", "_blank")}
                >
                  <Instagram className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  className="bg-black hover:bg-gray-800"
                  onClick={() => window.open("https://www.tiktok.com/@kkmciawijapura49_", "_blank")}
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </Button>
                <Button
                  size="sm"
                  className="bg-green-600 hover:bg-green-700"
                  onClick={() => window.open("https://wa.me/62821204294", "_blank")}
                >
                  <MessageCircle className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-blue-300 mt-3">
                Follow media sosial kami untuk update terbaru tentang kegiatan desa
              </p>
            </div>
          </div>

          <div className="border-t border-blue-800 mt-8 pt-8 text-center">
            <p className="text-blue-200 text-sm">© 2024 Desa Ciawijapura. Semua hak cipta dilindungi.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
