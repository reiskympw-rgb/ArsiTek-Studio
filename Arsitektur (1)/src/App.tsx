import React, { useState } from 'react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { Button } from './components/ui/button';
import { Card, CardContent } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './components/ui/dialog';
import { Menu, X, MapPin, Phone, Mail, Clock, Users, Award, Building, Calendar, Ruler, Home } from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const services = [
    {
      title: 'Desain Arsitektur',
      description: 'Merancang bangunan dengan konsep modern dan fungsional sesuai kebutuhan klien',
      icon: Building,
      image: 'https://images.unsplash.com/photo-1599110906632-28d25094470f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3QlMjBkZXNpZ24lMjBibHVlcHJpbnRzfGVufDF8fHx8MTc1Njk4MjExNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Desain Interior',
      description: 'Menciptakan ruang interior yang estetis, nyaman, dan sesuai dengan gaya hidup Anda',
      icon: Users,
      image: 'https://images.unsplash.com/photo-1600210491369-e753d80a41f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbiUyMG1vZGVybnxlbnwxfHx8fDE3NTY5NzkwMTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      title: 'Konsultasi Konstruksi',
      description: 'Memberikan panduan teknis dan pengawasan selama proses pembangunan berlangsung',
      icon: Award,
      image: 'https://images.unsplash.com/photo-1684916091047-c933e5ad0cb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VzZSUyMGNvbnN0cnVjdGlvbiUyMHBsYW5uaW5nfGVufDF8fHx8MTc1Njk4MjExNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  const projects = [
    {
      id: 1,
      title: 'Rumah Minimalis Modern',
      type: 'Residential',
      location: 'Jakarta Selatan',
      image: 'https://images.unsplash.com/photo-1695067440629-b5e513976100?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTY4OTc2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      year: '2024',
      area: '280 m²',
      duration: '8 bulan',
      client: 'Keluarga Santoso',
      description: 'Rumah tinggal dengan konsep minimalis modern yang mengutamakan kenyamanan dan efisiensi ruang. Desain ini menggabungkan garis-garis bersih dengan material alami untuk menciptakan atmosfer yang hangat namun tetap contemporary.',
      features: [
        'Open plan living area',
        'Rooftop garden',
        'Smart home system',
        'Energy efficient design',
        'Natural lighting optimization'
      ],
      gallery: [
        'https://images.unsplash.com/photo-1695067440629-b5e513976100?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTY4OTc2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1648147870253-c45f6f430528?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGludGVyaW9yJTIwbGl2aW5nJTIwcm9vbXxlbnwxfHx8fDE3NTY5ODIzMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      ]
    },
    {
      id: 2,
      title: 'Kantor Corporate',
      type: 'Commercial',
      location: 'Jakarta Pusat',
      image: 'https://images.unsplash.com/photo-1713981910533-49bd42cafd60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBidWlsZGluZyUyMGRlc2lnbnxlbnwxfHx8fDE3NTY5ODIxMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      year: '2023',
      area: '1,200 m²',
      duration: '12 bulan',
      client: 'PT. Teknologi Maju',
      description: 'Gedung kantor modern dengan pendekatan sustainable design dan teknologi terkini. Desain mengutamakan produktivitas karyawan dengan ruang kerja yang fleksibel dan area kolaborasi yang inspiratif.',
      features: [
        'Green building certification',
        'Flexible workspace layout',
        'Advanced HVAC system',
        'Biophilic design elements',
        'High-tech meeting facilities'
      ],
      gallery: [
        'https://images.unsplash.com/photo-1713981910533-49bd42cafd60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBidWlsZGluZyUyMGRlc2lnbnxlbnwxfHx8fDE3NTY5ODIxMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1684831652538-262dd8b73777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBidWlsZGluZyUyMGxvYmJ5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU2OTgyMzM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      ]
    },
    {
      id: 3,
      title: 'Villa Kontemporer',
      type: 'Residential',
      location: 'Bandung',
      image: 'https://images.unsplash.com/photo-1749464251742-107093fc5650?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwdmlzdWFsaXphdGlvbnxlbnwxfHx8fDE3NTY5ODIxMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      year: '2024',
      area: '450 m²',
      duration: '10 bulan',
      client: 'Keluarga Wijaya',
      description: 'Villa mewah dengan arsitektur kontemporer yang memadukan kemewahan dengan kenyamanan. Terletak di area perbukitan Bandung dengan pemandangan alam yang menakjubkan.',
      features: [
        'Infinity pool',
        'Home theater',
        'Wine cellar',
        'Panoramic windows',
        'Landscape integration'
      ],
      gallery: [
        'https://images.unsplash.com/photo-1749464251742-107093fc5650?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwdmlzdWFsaXphdGlvbnxlbnwxfHx8fDE3NTY5ODIxMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1750271336580-f11df678e840?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWxsYSUyMGJlZHJvb20lMjBtb2Rlcm4lMjBkZXNpZ258ZW58MXx8fHwxNzU2OTgyMzQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
      ]
    }
  ];

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setIsMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div 
      className="min-h-screen relative"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1637241836936-e2b6b21553fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTY4OTc2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed'
      }}
    >
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-amber-50/95 backdrop-blur-sm z-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Building className="h-8 w-8 text-amber-800 mr-2" />
              <span className="font-bold text-xl text-amber-800">ArsiTek Studio</span>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('beranda')}
                className={`hover:text-amber-800 transition-colors ${activeSection === 'beranda' ? 'text-amber-800' : 'text-amber-700'}`}
              >
                Beranda
              </button>
              <button 
                onClick={() => scrollToSection('layanan')}
                className={`hover:text-amber-800 transition-colors ${activeSection === 'layanan' ? 'text-amber-800' : 'text-amber-700'}`}
              >
                Layanan
              </button>
              <button 
                onClick={() => scrollToSection('proyek')}
                className={`hover:text-amber-800 transition-colors ${activeSection === 'proyek' ? 'text-amber-800' : 'text-amber-700'}`}
              >
                Proyek
              </button>
              <button 
                onClick={() => scrollToSection('tentang')}
                className={`hover:text-amber-800 transition-colors ${activeSection === 'tentang' ? 'text-amber-800' : 'text-amber-700'}`}
              >
                Tentang
              </button>
              <button 
                onClick={() => scrollToSection('kontak')}
                className={`hover:text-amber-800 transition-colors ${activeSection === 'kontak' ? 'text-amber-800' : 'text-amber-700'}`}
              >
                Kontak
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden border-t bg-amber-50 border-amber-200">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <button 
                  onClick={() => scrollToSection('beranda')}
                  className="block px-3 py-2 text-base hover:text-amber-800 text-amber-700"
                >
                  Beranda
                </button>
                <button 
                  onClick={() => scrollToSection('layanan')}
                  className="block px-3 py-2 text-base hover:text-amber-800 text-amber-700"
                >
                  Layanan
                </button>
                <button 
                  onClick={() => scrollToSection('proyek')}
                  className="block px-3 py-2 text-base hover:text-amber-800 text-amber-700"
                >
                  Proyek
                </button>
                <button 
                  onClick={() => scrollToSection('tentang')}
                  className="block px-3 py-2 text-base hover:text-amber-800 text-amber-700"
                >
                  Tentang
                </button>
                <button 
                  onClick={() => scrollToSection('kontak')}
                  className="block px-3 py-2 text-base hover:text-amber-800 text-amber-700"
                >
                  Kontak
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section 
        id="beranda" 
        className="pt-16 min-h-screen flex items-center relative"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kJTIwdGV4dHVyZSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzU2OTgzMjIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Overlay for better text readability */}
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl mb-6 text-white">
                Wujudkan Impian 
                <span className="text-amber-300 block">Arsitektur Anda</span>
              </h1>
              <p className="text-xl text-gray-100 mb-8 leading-relaxed">
                Kami adalah studio arsitektur yang berpengalaman dalam merancang dan membangun 
                ruang-ruang inspiratif yang menggabungkan estetika modern dengan fungsionalitas optimal.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  onClick={() => scrollToSection('kontak')}
                  className="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white"
                >
                  Konsultasi Gratis
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => scrollToSection('proyek')}
                  className="px-8 py-3 border-amber-300 text-amber-100 hover:bg-amber-600 hover:text-white"
                >
                  Lihat Portfolio
                </Button>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1695067440629-b5e513976100?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTY4OTc2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Modern Architecture"
                className="w-full h-96 lg:h-[500px] object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section 
        id="layanan" 
        className="py-20 relative"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1637241836936-e2b6b21553fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhsaWdodCUyMHdvb2QlMjB0ZXh0dXJlJTIwcGF0dGVybnxlbnwxfHx8fDE3NTY5ODMzMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-amber-100/60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4 text-amber-900">Layanan Kami</h2>
            <p className="text-xl text-amber-800 max-w-3xl mx-auto">
              Kami menawarkan layanan arsitektur komprehensif untuk mewujudkan visi Anda menjadi kenyataan
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <Card key={index} className="group hover:shadow-lg transition-shadow duration-300 bg-amber-50/90 backdrop-blur-sm border-amber-200">
                  <CardContent className="p-0">
                    <ImageWithFallback
                      src={service.image}
                      alt={service.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="p-6">
                      <div className="flex items-center mb-4">
                        <IconComponent className="h-8 w-8 text-amber-800 mr-3" />
                        <h3 className="text-xl text-amber-900">{service.title}</h3>
                      </div>
                      <p className="text-amber-700 leading-relaxed">{service.description}</p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section 
        id="proyek" 
        className="py-20 relative"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1691198362314-edec91ce11e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXJrJTIwd29vZCUyMGdyYWluJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTY5ODMzMTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-amber-900/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4 text-amber-50">Proyek Terbaru</h2>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto">
              Jelajahi beberapa proyek arsitektur terbaru yang telah kami selesaikan
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index} 
                className="group hover:shadow-lg transition-shadow duration-300 overflow-hidden cursor-pointer bg-amber-50/95 backdrop-blur-sm border-amber-200"
                onClick={() => setSelectedProject(project)}
              >
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-amber-100/90 text-amber-800 border-amber-300">
                        {project.type}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl mb-2 text-amber-900">{project.title}</h3>
                    <div className="flex items-center text-amber-700">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{project.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section 
        id="tentang" 
        className="py-20 relative"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1637241836936-e2b6b21553fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNsaWdodCUyMHdvb2QlMjB0ZXh0dXJlJTIwcGF0dGVybnxlbnwxfHx8fDE3NTY5ODMzMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-amber-100/60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl mb-6 text-amber-900">Tentang ArsiTek Studio</h2>
              <p className="text-lg text-amber-800 mb-6 leading-relaxed">
                Didirikan pada tahun 2010, ArsiTek Studio telah menjadi pilihan utama untuk desain arsitektur 
                inovatif di Indonesia. Tim kami terdiri dari arsitek berpengalaman yang berkomitmen untuk 
                menciptakan ruang yang tidak hanya indah secara visual, tetapi juga fungsional dan berkelanjutan.
              </p>
              <p className="text-lg text-amber-800 mb-8 leading-relaxed">
                Dengan pendekatan yang berpusat pada klien, kami mendengarkan visi Anda dan mentransformasikannya 
                menjadi realitas yang melampaui ekspektasi. Setiap proyek adalah kesempatan bagi kami untuk 
                menciptakan sesuatu yang unik dan bermakna.
              </p>
              
              <div className="grid grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="text-2xl mb-2 text-amber-900">150+</div>
                  <div className="text-amber-700">Proyek Selesai</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2 text-amber-900">15+</div>
                  <div className="text-amber-700">Tahun Pengalaman</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2 text-amber-900">100%</div>
                  <div className="text-amber-700">Kepuasan Klien</div>
                </div>
              </div>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1749464251742-107093fc5650?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwdmlzdWFsaXphdGlvbnxlbnwxfHx8fDE3NTY5ODIxMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Architecture Visualization"
                className="w-full h-96 lg:h-[500px] object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        id="kontak" 
        className="py-20 relative"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1691198362314-edec91ce11e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhkYXJrJTIwd29vZCUyMGdyYWluJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTY5ODMzMTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-amber-900/30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4 text-amber-50">Hubungi Kami</h2>
            <p className="text-xl text-amber-100 max-w-3xl mx-auto">
              Siap untuk memulai proyek arsitektur Anda? Mari diskusikan visi Anda dengan tim ahli kami
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="space-y-8">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 text-amber-300 mr-4 mt-1" />
                  <div>
                    <h3 className="mb-2 text-amber-100">Alamat</h3>
                    <p className="text-amber-200">
                      Jl. Sudirman No. 123<br />
                      Jakarta Pusat 10270<br />
                      Indonesia
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="h-6 w-6 text-amber-300 mr-4 mt-1" />
                  <div>
                    <h3 className="mb-2 text-amber-100">Telepon</h3>
                    <p className="text-amber-200">+62 21 1234 5678</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-amber-300 mr-4 mt-1" />
                  <div>
                    <h3 className="mb-2 text-amber-100">Email</h3>
                    <p className="text-amber-200">info@arsitekstudio.com</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="h-6 w-6 text-amber-300 mr-4 mt-1" />
                  <div>
                    <h3 className="mb-2 text-amber-100">Jam Operasional</h3>
                    <p className="text-amber-200">
                      Senin - Jumat: 09:00 - 18:00<br />
                      Sabtu: 09:00 - 15:00<br />
                      Minggu: Tutup
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Card className="bg-amber-50/95 backdrop-blur-sm border-amber-200">
              <CardContent className="p-8">
                <h3 className="text-xl mb-6 text-amber-900">Formulir Konsultasi</h3>
                <form className="space-y-6">
                  <div>
                    <label className="block mb-2 text-amber-800">Nama Lengkap</label>
                    <input 
                      type="text" 
                      className="w-full p-3 border border-amber-300 rounded-md bg-amber-50"
                      placeholder="Masukkan nama lengkap Anda"
                    />
                  </div>
                  
                  <div>
                    <label className="block mb-2 text-amber-800">Email</label>
                    <input 
                      type="email" 
                      className="w-full p-3 border border-amber-300 rounded-md bg-amber-50"
                      placeholder="Masukkan email Anda"
                    />
                  </div>
                  
                  <div>
                    <label className="block mb-2 text-amber-800">Nomor Telepon</label>
                    <input 
                      type="tel" 
                      className="w-full p-3 border border-amber-300 rounded-md bg-amber-50"
                      placeholder="Masukkan nomor telepon Anda"
                    />
                  </div>
                  
                  <div>
                    <label className="block mb-2 text-amber-800">Jenis Proyek</label>
                    <select className="w-full p-3 border border-amber-300 rounded-md bg-amber-50 text-amber-800">
                      <option>Pilih jenis proyek</option>
                      <option>Rumah Tinggal</option>
                      <option>Bangunan Komersial</option>
                      <option>Desain Interior</option>
                      <option>Renovasi</option>
                      <option>Konsultasi</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block mb-2 text-amber-800">Pesan</label>
                    <textarea 
                      rows={4}
                      className="w-full p-3 border border-amber-300 rounded-md bg-amber-50"
                      placeholder="Ceritakan detail proyek Anda..."
                    />
                  </div>
                  
                  <Button className="w-full py-3 bg-amber-800 hover:bg-amber-900 text-amber-50">
                    Kirim Pesan
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer 
        className="py-12 relative"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1691198362314-edec91ce11e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhkYXJrJTIwd29vZCUyMGdyYWluJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTY5ODMzMTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-amber-900/80"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Building className="h-8 w-8 text-amber-200 mr-2" />
                <span className="font-bold text-xl text-amber-100">ArsiTek Studio</span>
              </div>
              <p className="text-amber-300 leading-relaxed">
                Mewujudkan impian arsitektur Anda dengan desain inovatif dan berkelanjutan. 
                Pengalaman lebih dari 15 tahun dalam industri arsitektur Indonesia.
              </p>
            </div>
            
            <div>
              <h4 className="mb-4 text-amber-100">Layanan</h4>
              <ul className="space-y-2 text-amber-300">
                <li>Desain Arsitektur</li>
                <li>Desain Interior</li>
                <li>Konsultasi Konstruksi</li>
                <li>Perencanaan Landscape</li>
                <li>Manajemen Proyek</li>
              </ul>
            </div>
            
            <div>
              <h4 className="mb-4 text-amber-100">Kontak</h4>
              <div className="space-y-2 text-amber-300">
                <p>Jl. Sudirman No. 123</p>
                <p>Jakarta Pusat 10270</p>
                <p>+62 21 1234 5678</p>
                <p>info@arsitekstudio.com</p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-amber-700 mt-8 pt-8 text-center text-amber-300">
            <p>&copy; 2024 ArsiTek Studio. Hak cipta dilindungi undang-undang.</p>
          </div>
        </div>
      </footer>

      {/* Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedProject && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl mb-4">{selectedProject.title}</DialogTitle>
              </DialogHeader>
              
              <div className="space-y-6">
                {/* Hero Image */}
                <div className="relative">
                  <ImageWithFallback
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-64 lg:h-80 object-cover rounded-lg"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-white/90">
                      {selectedProject.type}
                    </Badge>
                  </div>
                </div>

                {/* Project Info Grid */}
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-gray-600">Lokasi</p>
                      <p className="text-sm">{selectedProject.location}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-gray-600">Tahun</p>
                      <p className="text-sm">{selectedProject.year}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Ruler className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-gray-600">Luas</p>
                      <p className="text-sm">{selectedProject.area}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-gray-600">Durasi</p>
                      <p className="text-sm">{selectedProject.duration}</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="text-lg mb-3">Deskripsi Proyek</h3>
                  <p className="text-gray-600 leading-relaxed">{selectedProject.description}</p>
                </div>

                {/* Client */}
                <div>
                  <h3 className="text-lg mb-2">Klien</h3>
                  <p className="text-gray-600">{selectedProject.client}</p>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-lg mb-3">Fitur Utama</h3>
                  <div className="grid md:grid-cols-2 gap-2">
                    {selectedProject.features.map((feature: string, index: number) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Gallery */}
                <div>
                  <h3 className="text-lg mb-3">Galeri</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {selectedProject.gallery.map((image: string, index: number) => (
                      <ImageWithFallback
                        key={index}
                        src={image}
                        alt={`${selectedProject.title} - Galeri ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </div>

                {/* Contact CTA */}
                <div className="bg-gray-50 p-6 rounded-lg text-center">
                  <h3 className="text-lg mb-2">Tertarik dengan Proyek Serupa?</h3>
                  <p className="text-gray-600 mb-4">
                    Konsultasikan kebutuhan arsitektur Anda dengan tim ahli kami
                  </p>
                  <Button 
                    onClick={() => {
                      setSelectedProject(null);
                      scrollToSection('kontak');
                    }}
                    className="bg-amber-800 hover:bg-amber-900 text-amber-50"
                  >
                    Hubungi Kami
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}