<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ArsiTek Studio - Jasa Arsitektur Profesional</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --font-size: 14px;
            --background: #ffffff;
            --foreground: oklch(0.145 0 0);
            --card: #ffffff;
            --card-foreground: oklch(0.145 0 0);
            --popover: oklch(1 0 0);
            --popover-foreground: oklch(0.145 0 0);
            --primary: #030213;
            --primary-foreground: oklch(1 0 0);
            --secondary: oklch(0.95 0.0058 264.53);
            --secondary-foreground: #030213;
            --muted: #ececf0;
            --muted-foreground: #717182;
            --accent: #e9ebef;
            --accent-foreground: #030213;
            --destructive: #d4183d;
            --destructive-foreground: #ffffff;
            --border: rgba(0, 0, 0, 0.1);
            --input: transparent;
            --input-background: #f3f3f5;
            --switch-background: #cbced4;
            --font-weight-medium: 500;
            --font-weight-normal: 400;
            --ring: oklch(0.708 0 0);
            --chart-1: oklch(0.646 0.222 41.116);
            --chart-2: oklch(0.6 0.118 184.704);
            --chart-3: oklch(0.398 0.07 227.392);
            --chart-4: oklch(0.828 0.189 84.429);
            --chart-5: oklch(0.769 0.188 70.08);
            --radius: 0.625rem;
            --sidebar: oklch(0.985 0 0);
            --sidebar-foreground: oklch(0.145 0 0);
            --sidebar-primary: #030213;
            --sidebar-primary-foreground: oklch(0.985 0 0);
            --sidebar-accent: oklch(0.97 0 0);
            --sidebar-accent-foreground: oklch(0.205 0 0);
            --sidebar-border: oklch(0.922 0 0);
            --sidebar-ring: oklch(0.708 0 0);
        }

        html {
            font-size: var(--font-size);
        }

        .modal {
            display: none;
            position: fixed;
            z-index: 1000;
            left: 0;
            top: 0;
            width: 100%;
            height: 100%;
            background-color: rgba(0, 0, 0, 0.5);
        }

        .modal.show {
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .modal-content {
            background-color: white;
            padding: 20px;
            border-radius: 8px;
            max-width: 800px;
            max-height: 90vh;
            overflow-y: auto;
            margin: 20px;
            width: 100%;
        }

        .mobile-menu {
            display: none;
        }

        .mobile-menu.show {
            display: block;
        }

        h1 {
            font-size: 2.5rem;
            font-weight: var(--font-weight-medium);
            line-height: 1.5;
        }

        h2 {
            font-size: 1.875rem;
            font-weight: var(--font-weight-medium);
            line-height: 1.5;
        }

        h3 {
            font-size: 1.5rem;
            font-weight: var(--font-weight-medium);
            line-height: 1.5;
        }

        h4 {
            font-size: 1.125rem;
            font-weight: var(--font-weight-medium);
            line-height: 1.5;
        }

        p {
            font-size: 1rem;
            font-weight: var(--font-weight-normal);
            line-height: 1.5;
        }

        label {
            font-size: 1rem;
            font-weight: var(--font-weight-medium);
            line-height: 1.5;
        }

        button {
            font-size: 1rem;
            font-weight: var(--font-weight-medium);
            line-height: 1.5;
        }

        input {
            font-size: 1rem;
            font-weight: var(--font-weight-normal);
            line-height: 1.5;
        }

        @media (min-width: 1024px) {
            h1 {
                font-size: 3.75rem;
            }
            h2 {
                font-size: 2.25rem;
            }
        }
    </style>
</head>
<body class="min-h-screen relative" style="background-image: url('https://images.unsplash.com/photo-1637241836936-e2b6b21553fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTY4OTc2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'); background-size: cover; background-position: center; background-repeat: no-repeat; background-attachment: fixed;">

    <!-- Header -->
    <header class="fixed top-0 left-0 right-0 bg-amber-50/95 backdrop-blur-sm z-50 border-b border-amber-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex justify-between items-center h-16">
                <div class="flex items-center">
                    <i class="fas fa-building h-8 w-8 text-amber-800 mr-2 text-2xl"></i>
                    <span class="font-bold text-xl text-amber-800">ArsiTek Studio</span>
                </div>
                
                <!-- Desktop Navigation -->
                <nav class="hidden md:flex items-center space-x-8">
                    <button onclick="scrollToSection('beranda')" class="hover:text-amber-800 transition-colors text-amber-700">
                        Beranda
                    </button>
                    <button onclick="scrollToSection('layanan')" class="hover:text-amber-800 transition-colors text-amber-700">
                        Layanan
                    </button>
                    <button onclick="scrollToSection('proyek')" class="hover:text-amber-800 transition-colors text-amber-700">
                        Proyek
                    </button>
                    <button onclick="scrollToSection('tentang')" class="hover:text-amber-800 transition-colors text-amber-700">
                        Tentang
                    </button>
                    <button onclick="scrollToSection('kontak')" class="hover:text-amber-800 transition-colors text-amber-700">
                        Kontak
                    </button>
                </nav>

                <!-- Mobile Menu Button -->
                <button onclick="toggleMobileMenu()" class="md:hidden p-2">
                    <i id="menu-icon" class="fas fa-bars h-6 w-6 text-xl"></i>
                </button>
            </div>

            <!-- Mobile Navigation -->
            <div id="mobile-menu" class="mobile-menu md:hidden border-t bg-amber-50 border-amber-200">
                <div class="px-2 pt-2 pb-3 space-y-1">
                    <button onclick="scrollToSection('beranda')" class="block px-3 py-2 text-base hover:text-amber-800 text-amber-700">
                        Beranda
                    </button>
                    <button onclick="scrollToSection('layanan')" class="block px-3 py-2 text-base hover:text-amber-800 text-amber-700">
                        Layanan
                    </button>
                    <button onclick="scrollToSection('proyek')" class="block px-3 py-2 text-base hover:text-amber-800 text-amber-700">
                        Proyek
                    </button>
                    <button onclick="scrollToSection('tentang')" class="block px-3 py-2 text-base hover:text-amber-800 text-amber-700">
                        Tentang
                    </button>
                    <button onclick="scrollToSection('kontak')" class="block px-3 py-2 text-base hover:text-amber-800 text-amber-700">
                        Kontak
                    </button>
                </div>
            </div>
        </div>
    </header>

    <!-- Hero Section -->
    <section id="beranda" class="pt-16 min-h-screen flex items-center relative" style="background-image: url('https://images.unsplash.com/photo-1546484396-fb3fc6f95f98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kJTIwdGV4dHVyZSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzU2OTgzMjIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'); background-size: cover; background-position: center; background-repeat: no-repeat;">
        <!-- Overlay for better text readability -->
        <div class="absolute inset-0 bg-black/40"></div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                    <h1 class="text-4xl lg:text-6xl mb-6 text-white">
                        Wujudkan Impian 
                        <span class="text-amber-300 block">Arsitektur Anda</span>
                    </h1>
                    <p class="text-xl text-gray-100 mb-8 leading-relaxed">
                        Kami adalah studio arsitektur yang berpengalaman dalam merancang dan membangun 
                        ruang-ruang inspiratif yang menggabungkan estetika modern dengan fungsionalitas optimal.
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4">
                        <button onclick="scrollToSection('kontak')" class="px-8 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-lg transition-colors">
                            Konsultasi Gratis
                        </button>
                        <button onclick="scrollToSection('proyek')" class="px-8 py-3 border border-amber-300 text-amber-100 hover:bg-amber-600 hover:text-white rounded-lg transition-colors">
                            Lihat Portfolio
                        </button>
                    </div>
                </div>
                <div class="relative">
                    <img src="https://images.unsplash.com/photo-1695067440629-b5e513976100?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTY4OTc2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                         alt="Modern Architecture" 
                         class="w-full h-96 lg:h-[500px] object-cover rounded-lg shadow-2xl">
                </div>
            </div>
        </div>
    </section>

    <!-- Services Section -->
    <section id="layanan" class="py-20 relative" style="background-image: url('https://images.unsplash.com/photo-1637241836936-e2b6b21553fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhsaWdodCUyMHdvb2QlMjB0ZXh0dXJlJTIwcGF0dGVybnxlbnwxfHx8fDE3NTY5ODMzMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'); background-size: cover; background-position: center; background-repeat: no-repeat;">
        <div class="absolute inset-0 bg-amber-100/60"></div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="text-center mb-16">
                <h2 class="text-3xl lg:text-4xl mb-4 text-amber-900">Layanan Kami</h2>
                <p class="text-xl text-amber-800 max-w-3xl mx-auto">
                    Kami menawarkan layanan arsitektur komprehensif untuk mewujudkan visi Anda menjadi kenyataan
                </p>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Service 1 -->
                <div class="group hover:shadow-lg transition-shadow duration-300 bg-amber-50/90 backdrop-blur-sm border border-amber-200 rounded-lg overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1599110906632-28d25094470f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3QlMjBkZXNpZ24lMjBibHVlcHJpbnRzfGVufDF8fHx8MTc1Njk4MjExNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                         alt="Desain Arsitektur" 
                         class="w-full h-48 object-cover">
                    <div class="p-6">
                        <div class="flex items-center mb-4">
                            <i class="fas fa-building h-8 w-8 text-amber-800 mr-3 text-2xl"></i>
                            <h3 class="text-xl text-amber-900">Desain Arsitektur</h3>
                        </div>
                        <p class="text-amber-700 leading-relaxed">Merancang bangunan dengan konsep modern dan fungsional sesuai kebutuhan klien</p>
                    </div>
                </div>

                <!-- Service 2 -->
                <div class="group hover:shadow-lg transition-shadow duration-300 bg-amber-50/90 backdrop-blur-sm border border-amber-200 rounded-lg overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmlvciUyMGRlc2lnbiUyMG1vZGVybnxlbnwxfHx8fDE3NTY5NzkwMTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                         alt="Desain Interior" 
                         class="w-full h-48 object-cover">
                    <div class="p-6">
                        <div class="flex items-center mb-4">
                            <i class="fas fa-users h-8 w-8 text-amber-800 mr-3 text-2xl"></i>
                            <h3 class="text-xl text-amber-900">Desain Interior</h3>
                        </div>
                        <p class="text-amber-700 leading-relaxed">Menciptakan ruang interior yang estetis, nyaman, dan sesuai dengan gaya hidup Anda</p>
                    </div>
                </div>

                <!-- Service 3 -->
                <div class="group hover:shadow-lg transition-shadow duration-300 bg-amber-50/90 backdrop-blur-sm border border-amber-200 rounded-lg overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1684916091047-c933e5ad0cb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3VzZSUyMGNvbnN0cnVjdGlvbiUyMHBsYW5uaW5nfGVufDF8fHx8MTc1Njk4MjExNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                         alt="Konsultasi Konstruksi" 
                         class="w-full h-48 object-cover">
                    <div class="p-6">
                        <div class="flex items-center mb-4">
                            <i class="fas fa-award h-8 w-8 text-amber-800 mr-3 text-2xl"></i>
                            <h3 class="text-xl text-amber-900">Konsultasi Konstruksi</h3>
                        </div>
                        <p class="text-amber-700 leading-relaxed">Memberikan panduan teknis dan pengawasan selama proses pembangunan berlangsung</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Portfolio Section -->
    <section id="proyek" class="py-20 relative" style="background-image: url('https://images.unsplash.com/photo-1691198362314-edec91ce11e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhkYXJrJTIwd29vZCUyMGdyYWluJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTY5ODMzMTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'); background-size: cover; background-position: center; background-repeat: no-repeat;">
        <div class="absolute inset-0 bg-amber-900/20"></div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="text-center mb-16">
                <h2 class="text-3xl lg:text-4xl mb-4 text-amber-50">Proyek Terbaru</h2>
                <p class="text-xl text-amber-100 max-w-3xl mx-auto">
                    Jelajahi beberapa proyek arsitektur terbaru yang telah kami selesaikan
                </p>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Project 1 -->
                <div class="group hover:shadow-lg transition-shadow duration-300 overflow-hidden cursor-pointer bg-amber-50/95 backdrop-blur-sm border border-amber-200 rounded-lg" onclick="openModal('modal1')">
                    <div class="relative overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1695067440629-b5e513976100?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTY4OTc2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                             alt="Rumah Minimalis Modern" 
                             class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300">
                        <div class="absolute top-4 left-4">
                            <span class="bg-amber-100/90 text-amber-800 border border-amber-300 px-2 py-1 rounded text-sm">Residential</span>
                        </div>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl mb-2 text-amber-900">Rumah Minimalis Modern</h3>
                        <div class="flex items-center text-amber-700">
                            <i class="fas fa-map-marker-alt h-4 w-4 mr-1"></i>
                            <span>Jakarta Selatan</span>
                        </div>
                    </div>
                </div>

                <!-- Project 2 -->
                <div class="group hover:shadow-lg transition-shadow duration-300 overflow-hidden cursor-pointer bg-amber-50/95 backdrop-blur-sm border border-amber-200 rounded-lg" onclick="openModal('modal2')">
                    <div class="relative overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1713981910533-49bd42cafd60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBidWlsZGluZyUyMGRlc2lnbnxlbnwxfHx8fDE3NTY5ODIxMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                             alt="Kantor Corporate" 
                             class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300">
                        <div class="absolute top-4 left-4">
                            <span class="bg-amber-100/90 text-amber-800 border border-amber-300 px-2 py-1 rounded text-sm">Commercial</span>
                        </div>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl mb-2 text-amber-900">Kantor Corporate</h3>
                        <div class="flex items-center text-amber-700">
                            <i class="fas fa-map-marker-alt h-4 w-4 mr-1"></i>
                            <span>Jakarta Pusat</span>
                        </div>
                    </div>
                </div>

                <!-- Project 3 -->
                <div class="group hover:shadow-lg transition-shadow duration-300 overflow-hidden cursor-pointer bg-amber-50/95 backdrop-blur-sm border border-amber-200 rounded-lg" onclick="openModal('modal3')">
                    <div class="relative overflow-hidden">
                        <img src="https://images.unsplash.com/photo-1749464251742-107093fc5650?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwdmlzdWFsaXphdGlvbnxlbnwxfHx8fDE3NTY5ODIxMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                             alt="Villa Kontemporer" 
                             class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300">
                        <div class="absolute top-4 left-4">
                            <span class="bg-amber-100/90 text-amber-800 border border-amber-300 px-2 py-1 rounded text-sm">Residential</span>
                        </div>
                    </div>
                    <div class="p-6">
                        <h3 class="text-xl mb-2 text-amber-900">Villa Kontemporer</h3>
                        <div class="flex items-center text-amber-700">
                            <i class="fas fa-map-marker-alt h-4 w-4 mr-1"></i>
                            <span>Bandung</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="tentang" class="py-20 relative" style="background-image: url('https://images.unsplash.com/photo-1637241836936-e2b6b21553fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNsaWdodCUyMHdvb2QlMjB0ZXh0dXJlJTIwcGF0dGVybnxlbnwxfHx8fDE3NTY5ODMzMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'); background-size: cover; background-position: center; background-repeat: no-repeat;">
        <div class="absolute inset-0 bg-amber-100/60"></div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="grid lg:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 class="text-3xl lg:text-4xl mb-6 text-amber-900">Tentang ArsiTek Studio</h2>
                    <p class="text-lg text-amber-800 mb-6 leading-relaxed">
                        Didirikan pada tahun 2010, ArsiTek Studio telah menjadi pilihan utama untuk desain arsitektur 
                        inovatif di Indonesia. Tim kami terdiri dari arsitek berpengalaman yang berkomitmen untuk 
                        menciptakan ruang yang tidak hanya indah secara visual, tetapi juga fungsional dan berkelanjutan.
                    </p>
                    <p class="text-lg text-amber-800 mb-8 leading-relaxed">
                        Dengan pendekatan yang berpusat pada klien, kami mendengarkan visi Anda dan mentransformasikannya 
                        menjadi realitas yang melampaui ekspektasi. Setiap proyek adalah kesempatan bagi kami untuk 
                        menciptakan sesuatu yang unik dan bermakna.
                    </p>
                    
                    <div class="grid grid-cols-3 gap-8">
                        <div class="text-center">
                            <div class="text-2xl mb-2 text-amber-900">150+</div>
                            <div class="text-amber-700">Proyek Selesai</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl mb-2 text-amber-900">15+</div>
                            <div class="text-amber-700">Tahun Pengalaman</div>
                        </div>
                        <div class="text-center">
                            <div class="text-2xl mb-2 text-amber-900">100%</div>
                            <div class="text-amber-700">Kepuasan Klien</div>
                        </div>
                    </div>
                </div>
                <div>
                    <img src="https://images.unsplash.com/photo-1749464251742-107093fc5650?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwdmlzdWFsaXphdGlvbnxlbnwxfHx8fDE3NTY5ODIxMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                         alt="Architecture Visualization" 
                         class="w-full h-96 lg:h-[500px] object-cover rounded-lg shadow-lg">
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="kontak" class="py-20 relative" style="background-image: url('https://images.unsplash.com/photo-1691198362314-edec91ce11e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhkYXJrJTIwd29vZCUyMGdyYWluJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTY5ODMzMTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'); background-size: cover; background-position: center; background-repeat: no-repeat;">
        <div class="absolute inset-0 bg-amber-900/30"></div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="text-center mb-16">
                <h2 class="text-3xl lg:text-4xl mb-4 text-amber-50">Hubungi Kami</h2>
                <p class="text-xl text-amber-100 max-w-3xl mx-auto">
                    Siap untuk memulai proyek arsitektur Anda? Mari diskusikan visi Anda dengan tim ahli kami
                </p>
            </div>

            <div class="grid lg:grid-cols-2 gap-12">
                <div>
                    <div class="space-y-8">
                        <div class="flex items-start">
                            <i class="fas fa-map-marker-alt h-6 w-6 text-amber-300 mr-4 mt-1 text-xl"></i>
                            <div>
                                <h3 class="mb-2 text-amber-100">Alamat</h3>
                                <p class="text-amber-200">
                                    Jl. Sudirman No. 123<br>
                                    Jakarta Pusat 10270<br>
                                    Indonesia
                                </p>
                            </div>
                        </div>

                        <div class="flex items-start">
                            <i class="fas fa-phone h-6 w-6 text-amber-300 mr-4 mt-1 text-xl"></i>
                            <div>
                                <h3 class="mb-2 text-amber-100">Telepon</h3>
                                <p class="text-amber-200">+62 21 1234 5678</p>
                            </div>
                        </div>

                        <div class="flex items-start">
                            <i class="fas fa-envelope h-6 w-6 text-amber-300 mr-4 mt-1 text-xl"></i>
                            <div>
                                <h3 class="mb-2 text-amber-100">Email</h3>
                                <p class="text-amber-200">info@arsitekstudio.com</p>
                            </div>
                        </div>

                        <div class="flex items-start">
                            <i class="fas fa-clock h-6 w-6 text-amber-300 mr-4 mt-1 text-xl"></i>
                            <div>
                                <h3 class="mb-2 text-amber-100">Jam Operasional</h3>
                                <p class="text-amber-200">
                                    Senin - Jumat: 09:00 - 18:00<br>
                                    Sabtu: 09:00 - 15:00<br>
                                    Minggu: Tutup
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="bg-amber-50/95 backdrop-blur-sm border border-amber-200 rounded-lg p-8">
                    <h3 class="text-xl mb-6 text-amber-900">Formulir Konsultasi</h3>
                    <form class="space-y-6">
                        <div>
                            <label class="block mb-2 text-amber-800">Nama Lengkap</label>
                            <input type="text" class="w-full p-3 border border-amber-300 rounded-md bg-amber-50" placeholder="Masukkan nama lengkap Anda">
                        </div>
                        
                        <div>
                            <label class="block mb-2 text-amber-800">Email</label>
                            <input type="email" class="w-full p-3 border border-amber-300 rounded-md bg-amber-50" placeholder="Masukkan email Anda">
                        </div>
                        
                        <div>
                            <label class="block mb-2 text-amber-800">Nomor Telepon</label>
                            <input type="tel" class="w-full p-3 border border-amber-300 rounded-md bg-amber-50" placeholder="Masukkan nomor telepon Anda">
                        </div>
                        
                        <div>
                            <label class="block mb-2 text-amber-800">Jenis Proyek</label>
                            <select class="w-full p-3 border border-amber-300 rounded-md bg-amber-50 text-amber-800">
                                <option>Pilih jenis proyek</option>
                                <option>Rumah Tinggal</option>
                                <option>Bangunan Komersial</option>
                                <option>Desain Interior</option>
                                <option>Renovasi</option>
                                <option>Konsultasi</option>
                            </select>
                        </div>
                        
                        <div>
                            <label class="block mb-2 text-amber-800">Pesan</label>
                            <textarea rows="4" class="w-full p-3 border border-amber-300 rounded-md bg-amber-50" placeholder="Ceritakan detail proyek Anda..."></textarea>
                        </div>
                        
                        <button type="submit" class="w-full py-3 bg-amber-800 hover:bg-amber-900 text-amber-50 rounded-lg transition-colors">
                            Kirim Pesan
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="py-12 relative" style="background-image: url('https://images.unsplash.com/photo-1691198362314-edec91ce11e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHhkYXJrJTIwd29vZCUyMGdyYWluJTIwdGV4dHVyZXxlbnwxfHx8fDE3NTY5ODMzMTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'); background-size: cover; background-position: center; background-repeat: no-repeat;">
        <div class="absolute inset-0 bg-amber-900/80"></div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="grid md:grid-cols-3 gap-8">
                <div>
                    <div class="flex items-center mb-4">
                        <i class="fas fa-building h-8 w-8 text-amber-200 mr-2 text-2xl"></i>
                        <span class="font-bold text-xl text-amber-100">ArsiTek Studio</span>
                    </div>
                    <p class="text-amber-300 leading-relaxed">
                        Mewujudkan impian arsitektur Anda dengan desain inovatif dan berkelanjutan. 
                        Pengalaman lebih dari 15 tahun dalam industri arsitektur Indonesia.
                    </p>
                </div>
                
                <div>
                    <h4 class="mb-4 text-amber-100">Layanan</h4>
                    <ul class="space-y-2 text-amber-300">
                        <li>Desain Arsitektur</li>
                        <li>Desain Interior</li>
                        <li>Konsultasi Konstruksi</li>
                        <li>Perencanaan Landscape</li>
                        <li>Manajemen Proyek</li>
                    </ul>
                </div>
                
                <div>
                    <h4 class="mb-4 text-amber-100">Kontak</h4>
                    <div class="space-y-2 text-amber-300">
                        <p>Jl. Sudirman No. 123</p>
                        <p>Jakarta Pusat 10270</p>
                        <p>+62 21 1234 5678</p>
                        <p>info@arsitekstudio.com</p>
                    </div>
                </div>
            </div>
            
            <div class="border-t border-amber-700 mt-8 pt-8 text-center text-amber-300">
                <p>&copy; 2024 ArsiTek Studio. Hak cipta dilindungi undang-undang.</p>
            </div>
        </div>
    </footer>

    <!-- Project Detail Modals -->
    <!-- Modal 1 -->
    <div id="modal1" class="modal">
        <div class="modal-content">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-2xl font-bold">Rumah Minimalis Modern</h2>
                <button onclick="closeModal('modal1')" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-times text-xl"></i>
                </button>
            </div>
            
            <div class="space-y-6">
                <!-- Hero Image -->
                <div class="relative">
                    <img src="https://images.unsplash.com/photo-1695067440629-b5e513976100?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTY4OTc2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                         alt="Rumah Minimalis Modern" 
                         class="w-full h-64 lg:h-80 object-cover rounded-lg">
                    <div class="absolute top-4 left-4">
                        <span class="bg-white/90 px-2 py-1 rounded text-sm">Residential</span>
                    </div>
                </div>

                <!-- Project Info Grid -->
                <div class="grid md:grid-cols-4 gap-4">
                    <div class="flex items-center space-x-2">
                        <i class="fas fa-map-marker-alt h-5 w-5 text-amber-800"></i>
                        <div>
                            <p class="text-sm text-gray-600">Lokasi</p>
                            <p class="text-sm">Jakarta Selatan</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <i class="fas fa-calendar h-5 w-5 text-amber-800"></i>
                        <div>
                            <p class="text-sm text-gray-600">Tahun</p>
                            <p class="text-sm">2024</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <i class="fas fa-ruler h-5 w-5 text-amber-800"></i>
                        <div>
                            <p class="text-sm text-gray-600">Luas</p>
                            <p class="text-sm">280 m²</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <i class="fas fa-clock h-5 w-5 text-amber-800"></i>
                        <div>
                            <p class="text-sm text-gray-600">Durasi</p>
                            <p class="text-sm">8 bulan</p>
                        </div>
                    </div>
                </div>

                <!-- Description -->
                <div>
                    <h3 class="text-lg mb-3">Deskripsi Proyek</h3>
                    <p class="text-gray-600 leading-relaxed">Rumah tinggal dengan konsep minimalis modern yang mengutamakan kenyamanan dan efisiensi ruang. Desain ini menggabungkan garis-garis bersih dengan material alami untuk menciptakan atmosfer yang hangat namun tetap contemporary.</p>
                </div>

                <!-- Client -->
                <div>
                    <h3 class="text-lg mb-2">Klien</h3>
                    <p class="text-gray-600">Keluarga Santoso</p>
                </div>

                <!-- Features -->
                <div>
                    <h3 class="text-lg mb-3">Fitur Utama</h3>
                    <div class="grid md:grid-cols-2 gap-2">
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">Open plan living area</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">Rooftop garden</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">Smart home system</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">Energy efficient design</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">Natural lighting optimization</span>
                        </div>
                    </div>
                </div>

                <!-- Gallery -->
                <div>
                    <h3 class="text-lg mb-3">Galeri</h3>
                    <div class="grid md:grid-cols-2 gap-4">
                        <img src="https://images.unsplash.com/photo-1695067440629-b5e513976100?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBhcmNoaXRlY3R1cmUlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTY4OTc2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                             alt="Rumah Minimalis Modern - Galeri 1" 
                             class="w-full h-48 object-cover rounded-lg">
                        <img src="https://images.unsplash.com/photo-1648147870253-c45f6f430528?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3VzZSUyMGludGVyaW9yJTIwbGl2aW5nJTIwcm9vbXxlbnwxfHx8fDE3NTY5ODIzMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                             alt="Rumah Minimalis Modern - Galeri 2" 
                             class="w-full h-48 object-cover rounded-lg">
                    </div>
                </div>

                <!-- Contact CTA -->
                <div class="bg-gray-50 p-6 rounded-lg text-center">
                    <h3 class="text-lg mb-2">Tertarik dengan Proyek Serupa?</h3>
                    <p class="text-gray-600 mb-4">
                        Konsultasikan kebutuhan arsitektur Anda dengan tim ahli kami
                    </p>
                    <button onclick="closeModal('modal1'); scrollToSection('kontak')" class="bg-amber-800 hover:bg-amber-900 text-amber-50 px-6 py-2 rounded-lg transition-colors">
                        Hubungi Kami
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal 2 -->
    <div id="modal2" class="modal">
        <div class="modal-content">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-2xl font-bold">Kantor Corporate</h2>
                <button onclick="closeModal('modal2')" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-times text-xl"></i>
                </button>
            </div>
            
            <div class="space-y-6">
                <!-- Hero Image -->
                <div class="relative">
                    <img src="https://images.unsplash.com/photo-1713981910533-49bd42cafd60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBidWlsZGluZyUyMGRlc2lnbnxlbnwxfHx8fDE3NTY5ODIxMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                         alt="Kantor Corporate" 
                         class="w-full h-64 lg:h-80 object-cover rounded-lg">
                    <div class="absolute top-4 left-4">
                        <span class="bg-white/90 px-2 py-1 rounded text-sm">Commercial</span>
                    </div>
                </div>

                <!-- Project Info Grid -->
                <div class="grid md:grid-cols-4 gap-4">
                    <div class="flex items-center space-x-2">
                        <i class="fas fa-map-marker-alt h-5 w-5 text-amber-800"></i>
                        <div>
                            <p class="text-sm text-gray-600">Lokasi</p>
                            <p class="text-sm">Jakarta Pusat</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <i class="fas fa-calendar h-5 w-5 text-amber-800"></i>
                        <div>
                            <p class="text-sm text-gray-600">Tahun</p>
                            <p class="text-sm">2023</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <i class="fas fa-ruler h-5 w-5 text-amber-800"></i>
                        <div>
                            <p class="text-sm text-gray-600">Luas</p>
                            <p class="text-sm">1,200 m²</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <i class="fas fa-clock h-5 w-5 text-amber-800"></i>
                        <div>
                            <p class="text-sm text-gray-600">Durasi</p>
                            <p class="text-sm">12 bulan</p>
                        </div>
                    </div>
                </div>

                <!-- Description -->
                <div>
                    <h3 class="text-lg mb-3">Deskripsi Proyek</h3>
                    <p class="text-gray-600 leading-relaxed">Gedung kantor modern dengan pendekatan sustainable design dan teknologi terkini. Desain mengutamakan produktivitas karyawan dengan ruang kerja yang fleksibel dan area kolaborasi yang inspiratif.</p>
                </div>

                <!-- Client -->
                <div>
                    <h3 class="text-lg mb-2">Klien</h3>
                    <p class="text-gray-600">PT. Teknologi Maju</p>
                </div>

                <!-- Features -->
                <div>
                    <h3 class="text-lg mb-3">Fitur Utama</h3>
                    <div class="grid md:grid-cols-2 gap-2">
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">Green building certification</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">Flexible workspace layout</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">Advanced HVAC system</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">Biophilic design elements</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">High-tech meeting facilities</span>
                        </div>
                    </div>
                </div>

                <!-- Gallery -->
                <div>
                    <h3 class="text-lg mb-3">Galeri</h3>
                    <div class="grid md:grid-cols-2 gap-4">
                        <img src="https://images.unsplash.com/photo-1713981910533-49bd42cafd60?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBidWlsZGluZyUyMGRlc2lnbnxlbnwxfHx8fDE3NTY5ODIxMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                             alt="Kantor Corporate - Galeri 1" 
                             class="w-full h-48 object-cover rounded-lg">
                        <img src="https://images.unsplash.com/photo-1684831652538-262dd8b73777?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjBidWlsZGluZyUyMGxvYmJ5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzU2OTgyMzM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                             alt="Kantor Corporate - Galeri 2" 
                             class="w-full h-48 object-cover rounded-lg">
                    </div>
                </div>

                <!-- Contact CTA -->
                <div class="bg-gray-50 p-6 rounded-lg text-center">
                    <h3 class="text-lg mb-2">Tertarik dengan Proyek Serupa?</h3>
                    <p class="text-gray-600 mb-4">
                        Konsultasikan kebutuhan arsitektur Anda dengan tim ahli kami
                    </p>
                    <button onclick="closeModal('modal2'); scrollToSection('kontak')" class="bg-amber-800 hover:bg-amber-900 text-amber-50 px-6 py-2 rounded-lg transition-colors">
                        Hubungi Kami
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal 3 -->
    <div id="modal3" class="modal">
        <div class="modal-content">
            <div class="flex justify-between items-center mb-4">
                <h2 class="text-2xl font-bold">Villa Kontemporer</h2>
                <button onclick="closeModal('modal3')" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-times text-xl"></i>
                </button>
            </div>
            
            <div class="space-y-6">
                <!-- Hero Image -->
                <div class="relative">
                    <img src="https://images.unsplash.com/photo-1749464251742-107093fc5650?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwdmlzdWFsaXphdGlvbnxlbnwxfHx8fDE3NTY5ODIxMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                         alt="Villa Kontemporer" 
                         class="w-full h-64 lg:h-80 object-cover rounded-lg">
                    <div class="absolute top-4 left-4">
                        <span class="bg-white/90 px-2 py-1 rounded text-sm">Residential</span>
                    </div>
                </div>

                <!-- Project Info Grid -->
                <div class="grid md:grid-cols-4 gap-4">
                    <div class="flex items-center space-x-2">
                        <i class="fas fa-map-marker-alt h-5 w-5 text-amber-800"></i>
                        <div>
                            <p class="text-sm text-gray-600">Lokasi</p>
                            <p class="text-sm">Bandung</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <i class="fas fa-calendar h-5 w-5 text-amber-800"></i>
                        <div>
                            <p class="text-sm text-gray-600">Tahun</p>
                            <p class="text-sm">2024</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <i class="fas fa-ruler h-5 w-5 text-amber-800"></i>
                        <div>
                            <p class="text-sm text-gray-600">Luas</p>
                            <p class="text-sm">450 m²</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-2">
                        <i class="fas fa-clock h-5 w-5 text-amber-800"></i>
                        <div>
                            <p class="text-sm text-gray-600">Durasi</p>
                            <p class="text-sm">10 bulan</p>
                        </div>
                    </div>
                </div>

                <!-- Description -->
                <div>
                    <h3 class="text-lg mb-3">Deskripsi Proyek</h3>
                    <p class="text-gray-600 leading-relaxed">Villa mewah dengan arsitektur kontemporer yang memadukan kemewahan dengan kenyamanan. Terletak di area perbukitan Bandung dengan pemandangan alam yang menakjubkan.</p>
                </div>

                <!-- Client -->
                <div>
                    <h3 class="text-lg mb-2">Klien</h3>
                    <p class="text-gray-600">Keluarga Wijaya</p>
                </div>

                <!-- Features -->
                <div>
                    <h3 class="text-lg mb-3">Fitur Utama</h3>
                    <div class="grid md:grid-cols-2 gap-2">
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">Infinity pool</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">Home theater</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">Wine cellar</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">Panoramic windows</span>
                        </div>
                        <div class="flex items-center space-x-2">
                            <div class="w-2 h-2 bg-amber-800 rounded-full"></div>
                            <span class="text-gray-600">Landscape integration</span>
                        </div>
                    </div>
                </div>

                <!-- Gallery -->
                <div>
                    <h3 class="text-lg mb-3">Galeri</h3>
                    <div class="grid md:grid-cols-2 gap-4">
                        <img src="https://images.unsplash.com/photo-1749464251742-107093fc5650?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmNoaXRlY3R1cmFsJTIwdmlzdWFsaXphdGlvbnxlbnwxfHx8fDE3NTY5ODIxMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                             alt="Villa Kontemporer - Galeri 1" 
                             class="w-full h-48 object-cover rounded-lg">
                        <img src="https://images.unsplash.com/photo-1750271336580-f11df678e840?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWxsYSUyMGJlZHJvb20lMjBtb2Rlcm4lMjBkZXNpZ258ZW58MXx8fHwxNzU2OTgyMzQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" 
                             alt="Villa Kontemporer - Galeri 2" 
                             class="w-full h-48 object-cover rounded-lg">
                    </div>
                </div>

                <!-- Contact CTA -->
                <div class="bg-gray-50 p-6 rounded-lg text-center">
                    <h3 class="text-lg mb-2">Tertarik dengan Proyek Serupa?</h3>
                    <p class="text-gray-600 mb-4">
                        Konsultasikan kebutuhan arsitektur Anda dengan tim ahli kami
                    </p>
                    <button onclick="closeModal('modal3'); scrollToSection('kontak')" class="bg-amber-800 hover:bg-amber-900 text-amber-50 px-6 py-2 rounded-lg transition-colors">
                        Hubungi Kami
                    </button>
                </div>
            </div>
        </div>
    </div>

    <script>
        // Mobile menu toggle
        function toggleMobileMenu() {
            const mobileMenu = document.getElementById('mobile-menu');
            const menuIcon = document.getElementById('menu-icon');
            
            mobileMenu.classList.toggle('show');
            
            if (mobileMenu.classList.contains('show')) {
                menuIcon.className = 'fas fa-times h-6 w-6 text-xl';
            } else {
                menuIcon.className = 'fas fa-bars h-6 w-6 text-xl';
            }
        }

        // Smooth scroll to sections
        function scrollToSection(sectionId) {
            const mobileMenu = document.getElementById('mobile-menu');
            const menuIcon = document.getElementById('menu-icon');
            
            // Close mobile menu if open
            mobileMenu.classList.remove('show');
            menuIcon.className = 'fas fa-bars h-6 w-6 text-xl';
            
            const element = document.getElementById(sectionId);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }

        // Modal functions
        function openModal(modalId) {
            const modal = document.getElementById(modalId);
            modal.classList.add('show');
            document.body.style.overflow = 'hidden';
        }

        function closeModal(modalId) {
            const modal = document.getElementById(modalId);
            modal.classList.remove('show');
            document.body.style.overflow = 'auto';
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        }

        // Form submission
        document.querySelector('form').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Terima kasih! Pesan Anda telah dikirim. Tim kami akan menghubungi Anda segera.');
            this.reset();
        });
    </script>
</body>
</html>