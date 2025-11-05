import React from "react";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

interface Brand {
  name: string;
  category: string;
  badgeColor: string;
  link: string;
  image: string;
  equipmentImage?: string;
}

const BrandGrid = () => {
  const { t } = useLanguage();

  const brands: Brand[] = [
    {
      name: "Schaffer",
      category: t('brands.schaffer'),
      badgeColor: "bg-[#c62828] hover:bg-[#b71c1c]",
      link: "https://www.schaeffer.de/",
      image: "https://di9mr54a05a64.cloudfront.net/api-dlgservice.expoplatform.com/image/MTcxNTYxODI0MjY2NDI0MWMyZWUyOTI=.png",
      equipmentImage: "https://farmtech.ro/promotion/offerta/Schaeffer.webp",
    },
    {
      name: "Strautmann",
      category: t('brands.strautmann'),
      badgeColor: "bg-[#2e7d32] hover:bg-[#1b5e20]",
      link: "https://strautmann.com/",
      image: "https://www.strautmann.com/sites/default/files/styles/16_9/public/2021-12/logo_strautmann_-_strautmann_gelb_-_gruen_8_5_2.jpg?itok=kkb70yXK",
      equipmentImage: "https://farmtech.ro/promotion/offerta/Strautmann.webp"
    },
    {
      name: "Teagle",
      category: t('brands.teagle'),
      badgeColor: "bg-[#c62828] hover:bg-[#b71c1c]",
      link: "https://www.teagle.co.uk/en-us",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXQ9tcB-OQuOtbjIx9WbWXpEqmSgcRAOvJrQ&s",
      equipmentImage: "https://farmtech.ro/promotion/offerta/Teagle.webp"
    },
    {
      name: "Kotte Garant",
      category: t('brands.kotte'),
      badgeColor: "bg-[#1565c0] hover:bg-[#0d47a1]",
      link: "https://www.garant-kotte.de/",
      image: "https://www.continentalsoiltechnology.com/wp-content/uploads/2015/03/Logo_garant_CMYK.gif",
      equipmentImage: "https://farmtech.ro/promotion/offerta/Garant.webp"
    },
    {
      name: "Chiodi",
      category: t('brands.chiodi'),
      badgeColor: "bg-[#212121] hover:bg-[#000000]",
      link: "https://chioda-italy.com/",
      image: "https://chioda-italy.com/wp-content/uploads/2023/10/chioda-italy-logo-new.png",
      equipmentImage: "https://farmtech.ro/promotion/offerta/Chioda.webp"
    },
    {
      name: "Goweil",
      category: t('brands.goweil'),
      badgeColor: "bg-[#1565c0] hover:bg-[#0d47a1]",
      link: "https://www.goeweil.com/en/product-world/",
      image: "https://www.goeweil.com/fileadmin/user_upload/Bilder/Downloads/Logo/logo_BG-Blue_RGB_goeweil-bnl.jpg",
      equipmentImage: "https://farmtech.ro/promotion/offerta/Goweil.webp"
    },
    {
      name: "STP",
      category: t('brands.stp'),
      badgeColor: "bg-[#c62828] hover:bg-[#b71c1c]",
      link: "https://www.sip.si/",
      image: "https://www.zonna.nl/wp-content/uploads/2017/03/SIP-logo-e1489741482827.png",
      equipmentImage: "https://farmtech.ro/promotion/offerta/SIP.webp"
    },
    {
      name: "Tehnos",
      category: t('brands.tehnos'),
      badgeColor: "bg-[#212121] hover:bg-[#000000]",
      link: "https://www.tehnos.si/en",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWL-JL3VMtKuIx7oyUyZRznvzZ-TCcxbhQUQ&s",
      equipmentImage: "https://farmtech.ro/promotion/offerta/Tehnos.webp"
    },
    {
      name: "Tuchel",
      category: t('brands.tuchel'),
      badgeColor: "bg-[#1565c0] hover:bg-[#0d47a1]",
      link: "https://www.tuchel.com/en/company/philosophie",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRuOXtF0yhALfQxeXN9rlv2qQ6PaxcxrUaVUw&s",
      equipmentImage: "https://farmtech.ro/promotion/offerta/tuchel.webp"
    },
    {
      name: "McConnel",
      category: t('brands.mcconnel'),
      badgeColor: "bg-[#212121] hover:bg-[#000000]",
      link: "https://www.mcconnel.com/",
      image: "https://cdn.prod.website-files.com/675027751293b80b8adb9f0d/6760528d7623048bcd55099a_McConnel_logo_large.jpg",
      equipmentImage: "https://farmtech.ro/promotion/offerta/McConnel.webp"
    },
    {
      name: "Murska",
      category: t('brands.murska'),
      badgeColor: "bg-[#f9a825] hover:bg-[#f57f17]",
      link: "https://murska.fi/en/",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzJJ5_qqJX_2ppWvElm0qHWvyN2roZqkqltg&s",
      equipmentImage: "https://farmtech.ro/promotion/offerta/Murska.webp"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">{t('brands.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t('brands.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {brands.map((brand, index) => (
            <a
              key={index}
              href={brand.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
            <Card 
                className="relative p-0 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-64 flex flex-col items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${brand.equipmentImage})` }}
              >
                {/* Brand Logo in top-right corner */}
                <div className="absolute top-4 right-4 z-10 w-20 h-20 bg-white/90 backdrop-blur-sm rounded-lg p-2 shadow-lg flex items-center justify-center">
                  <img 
                    src={brand.image} 
                    alt={brand.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                
                {/* Brand name button at bottom-left */}
                <div className="absolute bottom-4 left-4 z-10">
                  <button className={`${brand.badgeColor} text-white px-6 py-2 rounded font-bold text-sm uppercase shadow-lg transition-colors`}>
                    {brand.name}
                  </button>
                </div>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandGrid;
