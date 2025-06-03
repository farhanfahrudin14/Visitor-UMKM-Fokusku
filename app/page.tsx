"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUp,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import UMKMCard from "@/components/umkm-card";
import SearchFilter from "@/components/search-filter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface UMKM {
  id: string;
  name: string;
  type: string;
  description: string;
  image: string;
  location: string;
  location_url?: string;
  address: string;
  category: string;
  openingTime: string;
  closingTime: string;
}

const stats = [
  {
    icon: <Users className="w-6 h-6" />,
    value: 30,
    label: "Spot UMKM",
  },
  {
    icon: <UtensilsCrossed className="w-6 h-6" />,
    value: 100,
    label: "Kuliner",
  },
];

function CountUpNumber({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const startTime = performance.now();

    const step = (timestamp: number) => {
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3); // easeOutCubic
      const current = Math.round(easedProgress * target);
      setCount(current);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [target, duration]);

  return <span>{count}+</span>;
}

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 300);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return visible ? (
    <button
      onClick={scrollToTop}
      className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-white/90 text-primary hover:bg-primary hover:text-white active:bg-blue-600 border-2 border-blue-600 shadow-[0_4px_20px_rgba(0,0,0,0.3)] hover:shadow-[0_6px_24px_rgba(0,0,0,0.4)] transition duration-300 backdrop-blur-sm"
    >
      <ArrowUp className="w-5 h-5" />
    </button>
  ) : null;
}

export default function Home() {
  const [umkms, setUmkms] = useState<UMKM[]>([]);
  const [filteredUMKMs, setFilteredUMKMs] = useState<UMKM[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const cleanImageUrl = (url: string) => {
    if (!url) return "/placeholder.svg";
    let cleanUrl = url
      .replace(/\\/g, "")
      .replace(/\/?storage\/+storage\//g, "/storage/")
      .replace("localhost:8000storage", "localhost:8000/storage");

    if (!cleanUrl.includes("/storage/")) {
      cleanUrl = cleanUrl.replace("/umkm_images/", "/storage/umkm_images/");
    }

    if (!cleanUrl.startsWith("http")) {
      cleanUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/${cleanUrl.replace(/^\/?/, "")}`;
    }

    return cleanUrl;
  };

  useEffect(() => {
    const fetchUmkms = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/umkms`);
        const data = await response.json();

        const processedData = data
          .filter((umkm: any) => umkm.status === "Active")
          .map((umkm: any) => {
            let selectedImage = "/placeholder.png";

            if (umkm.images) {
              try {
                const parsedImages = JSON.parse(umkm.images.replace(/\\/g, ""));
                if (Array.isArray(parsedImages) && parsedImages.length > 0) {
                  selectedImage = cleanImageUrl(parsedImages[0]);
                }
              } catch (error) {
                console.error("Error parsing images:", error);
              }
            }

            const formatTime = (time: string | null) => (time ? time.slice(0, 5) : "Unknown");

            return {
              ...umkm,
              image: selectedImage,
              openingTime: formatTime(umkm.open_time),
              closingTime: formatTime(umkm.close_time),
            };
          });

        setUmkms(processedData);
        setFilteredUMKMs(processedData);
      } catch (error) {
        console.error("Failed to fetch UMKMs:", error);
      }
    };

    fetchUmkms();
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const filtered = umkms.filter((umkm) => {
      const name = umkm.name?.toLowerCase() || "";
      const description = umkm.description?.toLowerCase() || "";
      const address = umkm.address?.toLowerCase() || "";
      const type = umkm.type?.toLowerCase() || "";
      return (
        name.includes(query.toLowerCase()) ||
        description.includes(query.toLowerCase()) ||
        address.includes(query.toLowerCase()) ||
        type.includes(query.toLowerCase())
      );
    });
    setFilteredUMKMs(filtered);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setFilteredUMKMs(category === "all" ? umkms : umkms.filter((umkm) => umkm.type === category));
  };

  const controls = useAnimation();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const animateCarousel = async () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.offsetWidth;
        await controls.start({
          x: [-containerWidth, 0],
          transition: {
            x: {
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            },
          },
        });
      }
    };

    animateCarousel();
  }, [controls]);

  return (
    <div>
      <section className="relative bg-background overflow-hidden">
        <div className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold mb-4">
              Temukan Puluhan Kuliner di UMKM Fokusku UMP
            </h1>
            <p className="text-xl mb-8">
              Jelajahi beragam cita rasa khas dari para pedagang kaki lima di
              Universitas Muhammadiyah Purwokerto. Nikmati produk dan layanan
              kuliner unik hasil karya pelaku usaha lokal yang penuh semangat!
            </p>
            <Link href="/umkms">
              <Button size="lg" className="group">
                Mulai Jelajahi Spot Kuliner
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
          <div className="overflow-hidden" ref={containerRef}>
            <motion.div
              className="flex gap-4"
              animate={controls}
              style={{ width: `${filteredUMKMs.length * 320 * 2}px` }}
            >
              {filteredUMKMs.map((umkm, index) => (
                <Card key={`${umkm.id}-${index}`} className="w-[300px] flex-shrink-0">
                  <CardContent className="p-4">
                    <Image
                      src={cleanImageUrl(umkm.image) || "/placeholder.svg"}
                      alt={umkm.name}
                      width={280}
                      height={200}
                      className="rounded-lg mb-4 object-cover max-h-40"
                      unoptimized
                      loading="eager"
                    />
                    <h3 className="text-lg font-semibold mb-2">{umkm.name}</h3>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                      {umkm.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">{umkm.address}</span>
                      <span className="text-sm">{umkm.type}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="bg-primary rounded-full p-4 mb-4 text-primary-foreground">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold mb-2">
                  <CountUpNumber target={stat.value} />
                </h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative bg-background overflow-hidden">
        <div className="container mx-auto px-4 py-20">
          <SearchFilter
            onSearch={handleSearch}
            onCategoryChange={handleCategoryChange}
            categories={Array.from(new Set(umkms.map((umkm) => umkm.type)))}
          />
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {filteredUMKMs.map((umkm, index) => (
              <motion.div
                key={umkm.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <UMKMCard {...umkm} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <ScrollToTopButton />
    </div>
  );
}
